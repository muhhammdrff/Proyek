import bcrypt from "bcrypt";

async function postUser(req, res) {
  const { id, nama, password } = req.body;
  const hashPass = await bcrypt.hash(password, 10);

  const userBaru = {
    id: id,
    nama: nama,
    password: hashPass,
  };
  res.json({
    success: true,
    message: "Data berhasil di tambahkan",
    data: userBaru,
  });
}

async function loginUser(req, res) {
  const { nama, password, hashPass } = req.body;
  const sesuai = await bcrypt.compare(password, hashPass);

  if (!sesuai) {
    res.json({
      success: false,
      message: "Password tidak sesuai",
      data: {
        nama: nama,
        passwordSesuai: false,
      },
    });
    return;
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

export { postUser, loginUser };
