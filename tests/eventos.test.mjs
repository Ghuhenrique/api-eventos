import request from "supertest";
import app from "../server.mjs";

describe("POST /eventos", () => {

    test("Deve criar evento online", async () => {
        const res = await request(app)
            .post("/eventos")
            .send({
                nome: "Workshop",
                data: "2026-04-20",
                online: true
            });

        expect(res.statusCode).toBe(201);
    });

    test("Deve exigir endereço se online for false", async () => {
        const res = await request(app)
            .post("/eventos")
            .send({
                nome: "Evento Presencial",
                data: "2026-04-20",
                online: false
            });

        expect(res.statusCode).toBe(400);
        expect(res.body.erro).toBe(
            "O campo endereco é obrigatório quando online for false."
        );
    });

    test("Deve criar evento presencial com endereço", async () => {
        const res = await request(app)
            .post("/eventos")
            .send({
                nome: "Palestra",
                data: "2026-04-20",
                online: false,
                endereco: "Rua A, 100"
            });

        expect(res.statusCode).toBe(201);
    });

});