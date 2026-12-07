import { spawn, type ChildProcess } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import {
  calculateCustomBowl,
  getBootstrapPayload,
  getBuilderOptions,
  getFilteredMenu,
  getKitchenStatus,
  SHOWCASE_ITEMS,
  STATION_STEPS,
  SUPER_INGREDIENTS,
} from './server/fallbackEngine.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const PYTHON_API_PORT = Number(process.env.PYTHON_API_PORT || 8100);
const PYTHON_BASE_URL = `http://127.0.0.1:${PYTHON_API_PORT}`;

let pythonProcess: ChildProcess | null = null;
let pythonAvailable = false;
let pythonUnavailable = false;
let pythonBootPromise: Promise<boolean> | null = null;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForPythonHealth(timeoutMs = 5000): Promise<boolean> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline && !pythonUnavailable) {
    try {
      const res = await fetch(`${PYTHON_BASE_URL}/api/health`);
      if (res.ok) {
        pythonAvailable = true;
        return true;
      }
    } catch {
      // Python backend is still starting up
    }
    await delay(100);
  }
  return false;
}

function startPythonBackend(): Promise<boolean> {
  if (pythonAvailable) return Promise.resolve(true);
  if (pythonUnavailable) return Promise.resolve(false);
  if (pythonBootPromise) return pythonBootPromise;

  const pythonBin =
    process.env.PYTHON_BIN ||
    (process.platform === 'win32' ? 'python' : 'python3');

  try {
    pythonProcess = spawn(pythonBin, ['-m', 'backend.app.main'], {
      cwd: __dirname,
      env: {
        ...process.env,
        PYTHON_API_PORT: String(PYTHON_API_PORT),
        PYTHONUNBUFFERED: '1',
      },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (err) {
    console.warn('Unable to spawn Python backend, using built-in API fallback:', err);
    pythonUnavailable = true;
    return Promise.resolve(false);
  }

  pythonProcess.on('error', (err) => {
    console.warn('Python backend process error, using built-in API fallback:', err.message);
    pythonUnavailable = true;
    pythonAvailable = false;
    pythonProcess = null;
  });

  pythonProcess.stdout?.on('data', (chunk: Buffer) => {
    process.stdout.write(`[python] ${chunk.toString()}`);
  });
  pythonProcess.stderr?.on('data', (chunk: Buffer) => {
    process.stderr.write(`[python] ${chunk.toString()}`);
  });

  pythonProcess.on('exit', (code) => {
    if (code !== null && code !== 0) {
      console.warn(`Python backend exited with code ${code}`);
    }
    pythonAvailable = false;
    pythonProcess = null;
    pythonBootPromise = null;
  });

  pythonBootPromise = waitForPythonHealth();
  return pythonBootPromise;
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

function handleFallbackApi(req: Request, res: Response): void {
  const pathName = req.path;

  if (pathName === '/health') {
    res.json({ status: 'ok', engine: 'node-fallback' });
    return;
  }
  if (pathName === '/bootstrap') {
    res.json(getBootstrapPayload());
    return;
  }
  if (pathName === '/showcase') {
    res.json({ items: SHOWCASE_ITEMS });
    return;
  }
  if (pathName === '/stations') {
    res.json({ steps: STATION_STEPS });
    return;
  }
  if (pathName === '/supers') {
    res.json({ items: SUPER_INGREDIENTS });
    return;
  }
  if (pathName === '/menu') {
    const category =
      typeof req.query.category === 'string' ? req.query.category : undefined;
    res.json(getFilteredMenu(category));
    return;
  }
  if (pathName === '/bowl/options') {
    res.json(getBuilderOptions());
    return;
  }
  if (pathName === '/reservations/live-status') {
    res.json({
      occupancy_pct: 68,
      seated_guests: 28,
      max_capacity: 42,
      state: 'yellow',
      status_label: 'MODERATE CROWD · FEW TABLES',
      wait_time: '10–15 min wait',
      queue_count: 3,
      time_slots: [
        { slot: '12:00 PM – 12:45 PM', status: 'green', label: 'Available', available_tables: 6 },
        { slot: '12:45 PM – 1:30 PM', status: 'yellow', label: 'Filling Fast', available_tables: 2 },
        { slot: '1:30 PM – 2:15 PM', status: 'red', label: 'Peak Rush / Waitlist', available_tables: 0 },
        { slot: '7:00 PM – 7:45 PM', status: 'green', label: 'Available', available_tables: 8 },
        { slot: '7:45 PM – 8:30 PM', status: 'red', label: 'Peak Rush / Waitlist', available_tables: 0 },
        { slot: '8:30 PM – 9:15 PM', status: 'yellow', label: 'Filling Fast', available_tables: 3 },
      ],
    });
    return;
  }
  if (pathName === '/reservations/book' && req.method.toUpperCase() === 'POST') {
    const body = req.body ?? {};
    const code = `GG-${Math.floor(1000 + Math.random() * 9000)}`;
    const isWaitlist = String(body.time_slot || '').includes('red') || Math.random() > 0.6;
    res.json({
      success: true,
      reservation_id: code,
      status: isWaitlist ? 'Waitlist' : 'Confirmed',
      message: isWaitlist
        ? 'Added to Punjab Law Gate waiting list.'
        : 'Table successfully booked at Punjab Law Gate.',
      record: {
        id: code,
        name: body.name || 'Guest',
        party_size: body.party_size || 2,
        time_slot: body.time_slot || '7:00 PM – 7:45 PM',
        status: isWaitlist ? 'Waitlist' : 'Confirmed',
      },
    });
    return;
  }
  if (pathName === '/status') {
    res.json(getKitchenStatus());
    return;
  }
  if (pathName === '/bowl/calculate' && req.method.toUpperCase() === 'POST') {
    try {
      const result = calculateCustomBowl(req.body ?? {});
      res.json(result);
    } catch (err) {
      res.status(400).json({
        detail: err instanceof Error ? err.message : 'Invalid bowl selection.',
      });
    }
    return;
  }

  res.status(404).json({ detail: 'Not found' });
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  // Lightweight immediate health probe endpoint for Cloud Run
  app.get('/healthz', (_req: Request, res: Response) => {
    res.status(200).json({ status: 'ok' });
  });

  // Explicit PPTX download route with proper MIME type & attachment header
  app.get('/Ghee_and_Greens_Presentation.pptx', (_req: Request, res: Response) => {
    const candidates = [
      path.resolve(__dirname, 'Ghee_and_Greens_Presentation.pptx'),
      path.resolve(__dirname, 'public', 'Ghee_and_Greens_Presentation.pptx'),
      path.resolve(__dirname, 'dist', 'Ghee_and_Greens_Presentation.pptx'),
    ];
    const filePath = candidates.find((p) => fs.existsSync(p));
    if (!filePath) {
      res.status(404).json({ detail: 'Presentation file not found.' });
      return;
    }
    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    );
    res.download(filePath, 'Ghee_and_Greens_Presentation.pptx');
  });

  app.use('/api', async (req: Request, res: Response) => {
    const isPythonReady = pythonAvailable || (await startPythonBackend());
    if (isPythonReady) {
      try {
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

        const contentType =
          upstream.headers.get('content-type') || 'application/json';
        const payload = await upstream.text();

        res.status(upstream.status);
        res.setHeader('Content-Type', contentType);
        res.send(payload);
        return;
      } catch (error) {
        console.warn('Python API unreachable, using built-in API fallback:', error);
      }
    }

    handleFallbackApi(req, res);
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
    app.use((_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  // Bind port immediately so Cloud Run startup health checks pass without waiting on child processes
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ghee & Greens server running on http://0.0.0.0:${PORT}`);
    // Boot Python backend in background after HTTP listener is ready
    void startPythonBackend();
  });
}

startServer().catch((err) => {
  console.error('Failed to start Ghee & Greens server:', err);
  shutdownPython();
  process.exit(1);
});
