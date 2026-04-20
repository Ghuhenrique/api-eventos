# API de Eventos

Projeto em Node.js com Express que implementa uma rota `POST /eventos` com validação condicional usando middleware.

## Objetivo

Cadastrar eventos com os campos:

* nome
* data
* online (booleano)
* endereco

## Regra de Validação

* Se `online` for `true`, o campo `endereco` não é obrigatório.
* Se `online` for `false`, o campo `endereco` torna-se obrigatório.

## Tecnologias Utilizadas

* Node.js
* Express
* Jest
* Supertest

## Estrutura do Projeto

```text
api-eventos/
├── middlewares/
│   └── validarEvento.mjs
├── routes/
│   └── eventos.mjs
├── tests/
│   └── eventos.test.mjs
├── server.mjs
├── package.json
└── README.md
```

## Instalação

Clone o projeto ou baixe os arquivos e execute:

```bash
npm install
```

## Executar o Projeto

```bash
npm start
```

Servidor disponível em:

```text
http://localhost:3000
```

## Executar Testes Automatizados

```bash
npm test
```

## Endpoint

## POST /eventos

### Exemplo 1 - Evento Online

### Requisição

```json
{
  "nome": "Workshop Node.js",
  "data": "2026-04-20",
  "online": true
}
```

### Resposta

```json
{
  "mensagem": "Evento criado com sucesso"
}
```

### Exemplo 2 - Evento Presencial sem Endereço

### Requisição

```json
{
  "nome": "Palestra Presencial",
  "data": "2026-04-20",
  "online": false
}
```

### Resposta

```json
{
  "erro": "O campo endereco é obrigatório quando online for false."
}
```

### Exemplo 3 - Evento Presencial com Endereço

### Requisição

```json
{
  "nome": "Palestra Presencial",
  "data": "2026-04-20",
  "online": false,
  "endereco": "Rua Central, 100"
}
```

### Resposta

```json
{
  "mensagem": "Evento criado com sucesso"
}
```

## Testes Implementados

Os testes automatizados verificam:

* Criação de evento online
* Erro ao criar evento presencial sem endereço
* Criação de evento presencial co
