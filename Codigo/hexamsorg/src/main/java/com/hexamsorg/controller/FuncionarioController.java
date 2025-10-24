package com.hexamsorg.controller;

import static spark.Spark.*;
import com.hexamsorg.services.FuncionarioService;

public class FuncionarioController {

    public static void main(String[] args) {
        startRoutes();
    }

    public static void startRoutes() {
        FuncionarioService service = new FuncionarioService();

        // Rotas de exemplo
        get("/getFuncionario", (req, res) -> "Retorna Funcionario"); // futuramente pode chamar service.getFuncionario(req, res)

        post("/createFuncionario", (req, res) -> service.createFuncionario(req, res));

        put("/updateFuncionario", (req, res) -> "Update de Funcionario"); // pode chamar método do service quando implementado

        delete("/deleteFuncionario", (req, res) -> "Deletar Funcionario"); // idem
    }
}
