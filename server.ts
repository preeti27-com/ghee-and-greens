import { spawn, type ChildProcess } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const PYTHON_API_PORT = Number(process.env.PYTHON_API_PORT || 8100);
const PYTHON_BASE_URL = `http://127.0.0.1:${PYTHON_API_PORT}`;

let pythonProcess: ChildProcess | null = null;
let pythonReadyPromise: Promise<void> | null = null;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForPythonHealth(timeoutMs = 10000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(`${PYTHON_BASE_URL}/api/health`);
      if (res.ok) {
        return;
      }
    } catch {
      // Python backend is still starting up
    }
    await delay(120);
  }
  throw new Error('Python backend did not become healthy within timeout.');
}

function startPythonBackend(): Promise<void> {
  if (pythonReadyPromise) {
    return pythonReadyPromise;
  }

  const pythonBin =
    process.env.PYTHON_BIN ||
    (process.platform === 'win32' ? 'python' : 'python3');

  pythonProcess = spawn(pythonBin, ['-m', 'backend.app.main'], {
    cwd: __dirname,
    env: {
      ...process.env,
      PYTHON_API_PORT: String(PYTHON_API_PORT),
      PYTHONUNBUFFERED: '1',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  pythonProcess.stdout?.on('data', (chunk: Buffer) => {
    process.stdout.write(`[python] ${chunk.toString()}`);
  });
  pythonProcess.stderr?.on('data', (chunk: Buffer) => {
    process.stderr.write(`[python] ${chunk.toString()}`);
  });

  pythonProcess.on('exit', (code) => {
    if (code !== null && code !== 0) {
      console.error(`Python backend exited with code ${code}`);
    }
    pythonProcess = null;
    pythonReadyPromise = null;
  });

  pythonReadyPromise = waitForPythonHealth();
  return pythonReadyPromise;
}

function shutdownPython(): void {
  if (pythonProcess && !pythonProcess.killed) {
    pythonProcess.kill('SIGTERM');
    pythonProcess = null;
  }
}

process.on('SIGINT', () => {
  shutdownPython();
  process.exit(0);
});

process.on('SIGTERM', () => {
  shutdownPython();
  process.exit(0);
});

async function startServer(): Promise<void> {
  await startPythonBackend();

  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.use('/api', async (req: Request, res: Response) => {
    try {
      await startPythonBackend();
      const targetUrl = `${PYTHON_BASE_URL}${req.originalUrl}`;
      const method = req.method.toUpperCase();

      const headers: Record<string, string> = {
        Accept: 'application/json',
      };
      let body: string | undefined;

      if (method !== 'GET' && method !== 'HEAD') {
        headers['Content-Type'] = 'application/json';
        body = JSON.stringify(req.body ?? {});
      }

      const upstream = await fetch(targetUrl, {
        method,
        headers,
        body,
      });

      const contentType = upstream.headers.get('content-type') || 'application/json';
      const payload = await upstream.text();

      res.status(upstream.status);
      res.setHeader('Content-Type', contentType);
      res.send(payload);
    } catch (error) {
      console.error('Python API proxy error:', error);
      res.status(502).json({
        detail: 'Unable to reach the Python culinary service.',
      });
    }
  });

  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const distAssets = path.join(distDir, 'src', 'assets');
    if (fs.existsSync(distAssets)) {
      app.use('/src/assets', express.static(distAssets));
    }
    app.use(express.static(distDir));
    app.get('/{*path}', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ghee & Greens server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Ghee & Greens server:', err);
  shutdownPython();
  process.exit(1);
});
