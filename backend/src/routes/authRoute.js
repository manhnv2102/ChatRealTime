import express from "express";
import {
  signUp,
  singIn,
  signOut,
  refreshToken,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/signup", signUp);

router.post("/signin", singIn);

router.post("/signout", signOut);

router.post("/refresh", refreshToken);

export default router;
