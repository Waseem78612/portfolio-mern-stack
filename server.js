// ── Root server.js
// Single entry point — serves API + React frontend on port 3000
// Ready for Back4App / Docker deployment

import path             from "path";
import { fileURLToPath } from "url";
import express           from "express";
import backendApp        from "./backend/server.js";   // Express app (no listen)

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

const PORT = process.env.PORT || 3000;

const app = express();

// ── 1. Mount backend at /api
//    backend routes are at /user  →  final: /api/user/register, /api/user/login …
app.use("/api", backendApp);

// ── 2. Serve built React frontend (waseem-portfolio/dist)
const frontendDist = path.join(__dirname, "waseem-portfolio", "dist");
app.use(express.static(frontendDist));

// ── 3. SPA fallback — every non-API GET returns index.html
app.get("*", (req, res) => {
  res.sendFile(path.join(frontendDist, "index.html"));
});

// ── Start
app.listen(PORT, "0.0.0.0", () => {
  console.log(`\n🚀 Server running on port ${PORT}`);
  console.log(`🌐 Open: http://localhost:${PORT}`);
  console.log(`📦 Env : ${process.env.NODE_ENV || "development"}\n`);
});
