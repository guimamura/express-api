const User = require("../models/User");

const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao buscar usuários" });
  }
};

const createUser = async (req, res) => {
  try {
    const { nome } = req.body;
    const user = new User({ nome });
    await user.save();
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ erro: "Erro ao criar usuário" });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    await User.findByIdAndDelete(id);
    res.json({ mensagem: `Usuário ${id} removido.` });
  } catch (err) {
    res.status(400).json({ erro: "Erro ao deletar usuário" });
  }
};

module.exports = { getUsers, createUser, deleteUser };
