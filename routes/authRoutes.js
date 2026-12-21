import { Router } from "express";
import { postUser, loginUser } from "../controller/authController.js";

const router = Router();

// kalau mau melakukan post gunakan endpoin /users
router.post("/users", postUser);

// kalau mau melakukan pengecekan kata sandi(hash.compare) gunakan endpoin /login
router.post("/login", loginUser);

export default router;
