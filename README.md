# Waseem Sajjad — Portfolio (Fullstack)
**React · Tailwind · Vite · Node.js · Express · MongoDB · Docker · Back4App**

---

## 📁 Project Structure

```
/                          ← Root (unified server)
  server.js                ← Single entry — serves API + React on port 3000
  package.json
  Dockerfile               ← Ready for Back4App

waseem-portfolio/          ← React frontend
  src/context/AuthContext.jsx  ← Connects to API (same-origin in prod)
  dist/                    ← Built output served as static files

backend/                   ← Express API (exports app, no own listen)
  server.js                ← Exports app (port controlled by root)
  .env                     ← MONGODB_URI, JWT_SECRET
```

---

## 🔗 How It Connects

```
Browser → port 3000
  /api/*  → Express backend (MongoDB)
  /*      → React SPA (index.html)
```

---

## ▶️ Run Locally

### Unified (production-like)
```bash
cd waseem-portfolio && npm install && npm run build && cd ..
cd backend && npm install && cd ..
npm install
# Edit backend/.env (add MONGODB_URI + JWT_SECRET)
node server.js
# → http://localhost:3000
```

### Dev mode (hot reload)
```bash
# Terminal 1
node server.js          # API on :3000

# Terminal 2
cd waseem-portfolio && npm run dev   # Vite on :5173, proxies /api → :3000
```

---

## 🚀 Deploy to Back4App

Set these env vars in Back4App dashboard:
```
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your_secret_here
PORT=3000
NODE_ENV=production
```
Back4App reads Dockerfile automatically and runs `node server.js`.

---

## 🔐 API Routes

| Method | Route                | Description      | Auth         |
|--------|----------------------|------------------|--------------|
| POST   | /api/user/register   | Create account   | Public       |
| POST   | /api/user/login      | Sign in, get JWT | Public       |
| GET    | /api/user/me         | Current user     | Bearer token |
| GET    | /api/user/all        | All users (dev)  | Public       |
