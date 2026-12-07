# Ghee & Greens — Modern Desi Bowl Kitchen

A full-stack web application for **Ghee & Greens**, a modern Desi bowl kitchen, grain bar, and cold-pressed juice counter at **Punjab Law Gate**, powered by a **Python** backend engine and an editorial **React + TypeScript + GSAP ScrollTrigger + Lenis** frontend.

---

## Features

- **Python Backend (`backend/`)**
  - Single source of truth for **6 Signature Showcase Dishes** (`01 / 06`–`06 / 06`), **5 Assembly Stations**, **9 Heritage Super-Ingredients**, and **17 Menu Items** across 5 categories (*Bowls*, *Wraps*, *Smoothie Bowls*, *Cold-Pressed*, *Sweets*).
  - Real-time custom bowl pricing (`₹` INR) and macro calculator (`POST /api/bowl/calculate`) with strict ingredient validation.
  - Live `OPEN NOW / CLOSED` kitchen status endpoint (`GET /api/status`) based on daily hours (`7:00 AM – 9:30 PM`).
  - Automated unit tests (`backend/tests/test_ghee_and_greens.py`) compatible with both `pytest` and Python's built-in `unittest`.
- **Interactive Frontend (`src/`)**
  - Rolling hero bowl showcase with animated circular protein progress ring and count-up badge.
  - Opposing dual-row kinetic marquee strips and scroll-illuminated promise copy with spinning ingredient medallions.
  - Pinned horizontal 5-stations carousel (desktop) with responsive swipeable track on mobile.
  - Zooming `"FRESH"` cutout harvest interlude and sticky split-scroll **Nine Supers** botanical showcase.
  - Interactive **Build Your Bowl** customizer, category-filtered **Full Kitchen Menu**, and slide-out **Order Bag** drawer.

---

## Tech Stack

- **Backend:** Python 3.11+ (FastAPI + Pydantic, with built-in zero-dependency HTTP server fallback)
- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, GSAP + ScrollTrigger, Lenis, Lucide Icons
- **Server Bridge:** Node.js + Express (`server.ts`) managing the Python API process on port `8100` and serving the app on port `3000`

---

## Opening & Running in VS Code

### 1. Prerequisites
Install both of the following before running locally:
- **Node.js** (v20 or newer)
- **Python** (3.11 or newer)

### 2. Open the Project
- **From ZIP:** Right-click the downloaded `.zip` file and **Extract All...**, then in VS Code click **File → Open Folder...** and choose the extracted folder (or run `code .` inside it).
- **From GitHub:** In VS Code press `Ctrl + Shift + P` (Mac: `Cmd + Shift + P`) → **Git: Clone** → paste your repository URL → **Open**.

### 3. Install Dependencies & Start
Open the VS Code integrated terminal (`Ctrl + ~`) and run:

```bash
npm install
pip install -r backend/requirements.txt   # Optional (uses built-in Python server fallback if skipped)
npm run dev
```

*(Windows users: if PowerShell blocks `npm`, switch the terminal dropdown to **Command Prompt (`cmd`)**.)*

Open your browser at:
```
http://localhost:3000
```

---

## Running Tests & Checks

```bash
# Run Python backend tests (unittest or pytest)
npm run test:python
# or: pytest

# Type-check TypeScript
npm run lint

# Build production bundle
npm run build
```

---

## Project Structure

```text
├── backend/
│   ├── app/
│   │   ├── catalog.py      # Dishes, stations, supers, menu items & ₹ pricing
│   │   ├── main.py         # FastAPI + stdlib server entry point (port 8100)
│   │   ├── models.py       # Data schemas & validation models
│   │   └── services.py     # Bowl calculation & live open/closed logic
│   ├── tests/
│   │   └── test_ghee_and_greens.py
│   └── requirements.txt
├── src/
│   ├── assets/images/      # Culinary dish photography
│   ├── components/         # Hero, Marquee, Promise, Stations, Builder, Supers, Menu, Drawer
│   ├── services/api.ts     # Typed API client
│   └── App.tsx             # Lenis + GSAP ScrollTrigger orchestration
├── server.ts               # Express server + Python process supervisor (port 3000)
└── package.json
```

---

## Kitchen Details

- **Location:** Punjab Law Gate (`Law Gate, Punjab`)
- **Hours:** Daily `7:00 AM – 9:30 PM`
- **Phone:** `9687472796`
- **Email:** `prokumaripreeti@mail.com`
