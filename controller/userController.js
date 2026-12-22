import bcrypt from "bcrypt";
import { users } from "../data/users.js";

// 1. GET /users (Ambil semua user)
async function getAllUsers(req, res) {
  const safeUsers = users.map(({ password, ...user }) => user);
  res.json({
    success: true,
    message: "Berhasil mengambil semua data user",
    data: safeUsers,
  });
}

// 2. GET /users/:id (Ambil user berdasarkan ID)
async function getUserById(req, res) {
  const { id } = req.params;
  const user = users.find((u) => u.id == id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User tidak ditemukan",
    });
  }

  const { password, ...safeUser } = user;
  res.json({
    success: true,
    message: "Detail user ditemukan",
    data: safeUser,
  });
}

// 3. PUT /users/:id (Update user + hash ulang kalau ganti password)
async function updateUser(req, res) {
  const { id } = req.params;
  const { username, email, password } = req.body;

  const userIndex = users.findIndex((u) => u.id == id);
  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "User tidak ditemukan",
    });
  }

  // Update nama jika dikirim di req.body
  if (username) {
    users[userIndex].username = username;
  }
  
  if (email) {
    users[userIndex].email = email;
  }

  // Hash ulang HANYA JIKA ganti password
  if (password && password.trim() !== "") {
    const hashPass = await bcrypt.hash(password, 10);
    users[userIndex].password = hashPass;
  }

  const { password: _, ...updatedSafeUser } = users[userIndex];
  res.json({
    success: true,
    message: "Data berhasil diperbarui",
    data: updatedSafeUser,
  });
}

// 4. DELETE /users/:id (Hapus user berdasarkan ID)
async function deleteUser(req, res) {
  const { id } = req.params;
  const userIndex = users.findIndex((u) => u.id == id);

  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "User tidak ditemukan",
    });
  }

  users.splice(userIndex, 1);
  res.json({
    success: true,
    message: "Data berhasil dihapus",
    data: {
      id,
      deleted: true,
    },
  });
}

export { getAllUsers, getUserById, updateUser, deleteUser };
