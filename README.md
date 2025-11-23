# Scientific Calculator (Web) — PWA-ready

A responsive **Scientific Calculator** built with **HTML, CSS & JavaScript**.
Supports basic arithmetic, scientific functions, parentheses, power, sqrt, inverse, sin/cos/tan, log, π, e and a Light/Dark theme.

![App Screenshot](/mnt/data/Screenshot 2025-11-23 085229.png)
<img width="1917" height="1141" alt="Screenshot 2025-11-23 090357" src="https://github.com/user-attachments/assets/a88dd17f-c37a-4799-9b0c-962ee671430c" />

## Live Demo
(Deploy with GitHub Pages — URL will be: `https://<arbajhussain199>.github.io/<Calculator>/`)

## Features
- Basic operations: + − × ÷, %
- Advanced: parentheses, xʸ, x², √, 1/x
- Scientific: sin, cos, tan, log, ln, π, e
- Light/Dark theme with `localStorage` persistence
- PWA manifest & service worker (offline caching)
- Mobile-friendly layout

## Tech Stack
- HTML, CSS (modern layout), JavaScript (vanilla)
- PWA friendly (manifest.json + service-worker.js)

## How to Run Locally
1. Clone repo:
```bash
git clone https://arbajhussain9631/Calculator.git
cd your-Calculator
# Option A: Python 
python -m http.server 8080

# Option B: Node (http-server)
npx http-server . -p 8080

