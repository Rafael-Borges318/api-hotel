import express from "express";
import { Hospede } from "./domain/entities/Hospede.js";

console.log(Hospede.criar({ nome: "Maria Silva", cpf: "529.982.247-26", idade: 30 }));

const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
    res.json({ status: "ok"})
});

app.listen(3333, () => {
    console.log("API rodando na porta:3333")
});