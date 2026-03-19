import express from "express";
import {
  registerUser,
  loginUser,
  getMe,
  getUserById,
  getAllUsers,
} from "../controllers/userController.js";
import authMiddleware from "../middleware/auth.js";

const userRouter = express.Router();

/* ── Public ── */
userRouter.post("/register", registerUser);          // POST  /api/user/register
userRouter.post("/login",    loginUser);             // POST  /api/user/login

/* ── Protected ── */
userRouter.get("/me",        authMiddleware, getMe); // GET   /api/user/me

/* ── Dev / Admin ── */
userRouter.get("/all",       getAllUsers);            // GET   /api/user/all
userRouter.get("/:id",       getUserById);            // GET   /api/user/:id

export default userRouter;
