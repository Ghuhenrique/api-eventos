export default function validarEvento(req, res, next) {
    const { nome, data, online, endereco } = req.body;

    if (!nome || !data || online === undefined) {
        return res.status(400).json({
            erro: "Os campos nome, data e online são obrigatórios."
        });
    }

    if (typeof online !== "boolean") {
        return res.status(400).json({
            erro: "O campo online deve ser booleano."
        });
    }

    if (online === false && !endereco) {
        return res.status(400).json({
            erro: "O campo endereco é obrigatório quando online for false."
        });
    }

    next();
}