import express    from "express";
import cors       from "cors";
import dotenv     from "dotenv";
import connectDB  from "./config/mongodb.js";
import userRouter from "./routes/userRoute.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors({
  origin: "*",
  credentials: false,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ── API routes ── mounted at /user
   Root server.js mounts this app at /api
   Final paths: /api/user/register, /api/user/login, etc. */
app.use("/user", userRouter);

/* ── Health check ── */
app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "Portfolio API is running ✅",
    routes: {
      "POST /api/user/register": "Create account — stores user in MongoDB",
      "POST /api/user/login":    "Sign in — returns JWT token",
      "GET  /api/user/me":       "Get current user (Bearer token required)",
      "GET  /api/user/all":      "List all users (dev)",
      "GET  /api/user/:id":      "Get user by MongoDB _id (dev)",
    },
  });
});

/* ── Export app — port is controlled by root server.js ── */
export default app;
