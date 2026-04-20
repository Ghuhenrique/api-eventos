import express from "express";
import eventosRoutes from "./routes/eventos.mjs";

const app = express();

app.use(express.json());
app.use("/eventos", eventosRoutes);

export default app;

if (process.env.NODE_ENV !== "test") {
    app.listen(3000, () => {
        console.log("Servidor rodando em http://localhost:3000");
    });
}