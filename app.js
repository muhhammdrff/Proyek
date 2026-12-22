import express from "express";
import { router } from "./routes/authRoutes.js";
import { userRoutes } from "./routes/userRoutes.js";
import { loginUser, postUser } from "./controller/authController.js";

const app = express();
const PORT = 3000;

app.use(express.json());

// Cek apakah server berjalan
app.get("/", (req, res) => {
  res.json({ message: "API Akun Login berjalan!!!" });
});

app.use("/api/auth", router);
app.use("/api/users", userRoutes);
app.post("/api/login", loginUser);
app.post("/api/post", postUser);

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
