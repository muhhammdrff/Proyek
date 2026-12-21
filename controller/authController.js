import bcrypt from "bcrypt";
import users from "../data/users.js";

// fungsi post
async function postUser(req, res) {
  const { id, nama, password } = req.body;
  const hashPass = await bcrypt.hash(password, 10);
  const userBaru = {
    id: id,
    nama: nama,
    password: hashPass,
  };
  users.push(userBaru);
  res.json({
    success: true,
    message: "Data berhasil ditambahkan",
    data: userBaru,
  });
}

// fungsi compare
async function loginUser(req, res) {
  const { nama, password } = req.body;
  const user = users.find((u) => u.nama === nama);
  if (!user) {
    return res.json({
      success: false,
      message: "User tidak ditemukan",
    });
  }
  const sesuai = await bcrypt.compare(password, user.password);
  if (!sesuai) {
    return res.json({
      success: false,
      message: "Password tidak sesuai",
      data: {
        nama: nama,
        passwordSesuai: false,
      },
    });
  }
  res.json({
    success: true,
    message: "Password sesuai",
    data: {
      nama: nama,
      passwordSesuai: true,
    },
  });
}

// fungsi delete
async function deleteUser(req, res) {
  const { id } = req.params;
  res.json({
    success: true,
    message: "Permintaan hapus data diproses",
    data: {
      id,
      deleted: true,
    },
  });
}
export { postUser, loginUser, deleteUser };
