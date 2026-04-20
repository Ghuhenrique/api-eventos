import express from "express";
import validarEvento from "../middlewares/validarEvento.mjs";

const router = express.Router();

router.post("/", validarEvento, (req, res) => {
    res.status(201).json({
        mensagem: "Evento criado com sucesso",
        dados: req.body
    });
});

export default router;