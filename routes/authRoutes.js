import { Router } from "express";
import { postUser, loginUser } from "../controller/authController.js";

const router = Router();

router.post("/users", postUser);
router.post("/login", loginUser);

export { router };
