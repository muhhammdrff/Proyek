const bcrypt = require('bcrypt'); // Sesuaikan jika pakai 'bcryptjs'
const users = require('../data/users'); // Sesuaikan dengan nama file data di folder data/

// 1. GET /users (Ambil semua user)
const getAllUsers = (req, res) => {
  // Sembunyikan password saat mengirim data ke client
  const safeUsers = users.map(({ password, ...user }) => user);
  res.status(200).json({
    success: true,
    message: 'Berhasil mengambil data semua user',
    data: safeUsers,
  });
};

// 2. GET /users/:id (Ambil user berdasarkan ID)
const getUserById = (req, res) => {
  const { id } = req.params;
  const user = users.find((u) => u.id == id);

  if (!user) {
    return res.status(404).json({ 
        success: false,
        message: 'User tidak ditemukan',
        data: null,
     });
  }

  const { password, ...safeUser } = user;
  res.status(200).json({
    success: true,
    message: 'Berhasil mengambil detail user',
    data: safeUser,
  });
};

// 3. PUT /users/:id (Update user + hash ulang jika ganti password)
const updateUser = async (req, res) => {
  const { id } = req.params;
  const { name, email, password } = req.body; // Sesuaikan field dengan data Anda

  const userIndex = users.findIndex((u) => u.id == id);
  if (userIndex === -1) {
    return res.status(404).json({
        success: false, 
        message: 'User tidak ditemukan',
        data: null, 
    });
  }

  // Update data dasar jika dikirim di body
  if (name) users[userIndex].name = name;
  if (email) users[userIndex].email = email;

  // Hash ulang HANYA JIKA password baru dikirim dan tidak kosong
  if (password && password.trim() !== '') {
    const salt = await bcrypt.genSalt(10);
    users[userIndex].password = await bcrypt.hash(password, salt);
  }

  const { password: _, ...updatedSafeUser } = users[userIndex];
  res.status(200).json({
    success: true,
    message: 'User berhasil diperbarui',
    data: updatedSafeUser,
  });
};

// 4. DELETE /users/:id (Hapus user berdasarkan ID)
const deleteUser = (req, res) => {
  const { id } = req.params;
  const userIndex = users.findIndex((u) => u.id == id);

  if (userIndex === -1) {
    return res.status(404).json({ 
        success: false,
        message: 'User tidak ditemukan',
        data: null,
     });
  }

  users.splice(userIndex, 1);
  res.status(200).json({ 
    success: true,
    message: 'User berhasil dihapus',
    data: null,
 });
};

module.exports = {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};

