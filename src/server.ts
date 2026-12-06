import express from "express";
import { Hospede } from "./domain/entities/Hospede.js";

const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
    res.json({ status: "ok"})
});

app.listen(3333, () => {
    console.log("API rodando na porta:3333")
});