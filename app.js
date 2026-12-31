import express from "express";
import conexao from "./config/conexao.js";
import pacienteRouter from "./routes/pacienteRoutes.js";
import medicoRouter from "./routes/medicoRoutes.js";
import consultaRouter from "./routes/consultaRoutes.js";

const app = express();

app.use(express.json());
app.use("/pacientes", pacienteRouter);
app.use("/medicos", medicoRouter);
app.use("/consultas", consultaRouter);

async function iniciarServidor() {
  try {
    await conexao.execute("SELECT 1");
    console.log("Banco de dados conectado.");

    const PORT = process.env.PORT || 3000

    app.listen( PORT, () => {
      console.log("API executando em http://localhost:" + PORT);
    });
  } catch (erro) {
    console.log("Não foi possivel conectar ao banco de dados...");
  }
}

iniciarServidor();
