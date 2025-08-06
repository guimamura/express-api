const express = require("express");
const mongoose = require("mongoose");

require("dotenv").config();

const app = express();

// 1️⃣  IMPORTA as rotas
const userRoutes = require("./routes/userRoutes");

app.use(express.json());

// 2️⃣  MONTA as rotas em /users
app.use("/users", userRoutes);

// conexão MongoDB (já existente)
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB conectado!"))
  .catch((err) => console.error("Erro ao conectar no MongoDB:", err));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
