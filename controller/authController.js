import bcrypt from "bcrypt";
import { users } from "../data/users.js";

// fungsi post
async function postUser(req, res) {
  const { id, username, email, password } = req.body;
  if (!id || !username || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "Id, Username, Password harus di isi",
    });
  }

  const sudahAda = users.find(
    (e) => e.username === username || e.id === id || e.email === email,
  );
  if (sudahAda) {
    return res.status(409).json({
      success: false,
      message: "Id, Email, atau Username sudah terdaftar",
    });
  }
  const hashPass = await bcrypt.hash(password, 10);
  const userBaru = {
    id: id,
    username: username,
    email : email,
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
  const { username, password } = req.body;
  const user = users.find((u) => u.username === username);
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
        username: username,
        passwordSesuai: false,
      },
    });
  }
  res.json({
    success: true,
    message: "Password sesuai",
    data: {
      username: username,
      passwordSesuai: true,
    },
  });
}
// export
export { postUser, loginUser };
