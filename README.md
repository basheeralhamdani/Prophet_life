# Prophet Life

A serene, Islamic-inspired experience focused on the life and teachings of Prophet Muhammad (peace be upon him). Frontend built with Node.js (Vite + React + Tailwind) and backend powered by Python (FastAPI).

## Frontend (Node + Vite + Tailwind)

1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```
2. Run the dev server:
   ```bash
   npm run dev
   ```
   The site will be at http://localhost:5173.
3. Build for production:
   ```bash
   npm run build
   npm run preview
   ```
4. إعداد المتغيرات البيئية (اختياري للتوصيل بواجهة أخرى):
   - انسخ frontend/.env.example إلى frontend/.env.local
   - عدل VITE_API_BASE إذا نشرت الواجهة البرمجية في موقع آخر

## Backend (Python + FastAPI)

1. Create/activate a virtual environment (recommended) and install dependencies:
   ```bash
   cd backend
   pip install -r requirements.txt
   ```
2. Start the API (hot reload):
   ```bash
   uvicorn main:app --reload
   ```
   The API is served at http://127.0.0.1:8000. CORS is open to the Vite dev URL.
3. لا توجد مفاتيح مطلوبة لـ /api/ask؛ يتم استخدام DuckDuckGo Instant Answer أولًا ثم الردود المحلية المضمّنة في التطبيق.

## API Routes

## Frontend Notes

- Smooth scrolling and micro-animations via framer-motion.
- Tailwind theme with sand/gold/oasis palette and Cairo typeface.
- Frontend automatically consumes the FastAPI endpoints if reachable; otherwise falls back to bundled data.

## Suggested next steps
