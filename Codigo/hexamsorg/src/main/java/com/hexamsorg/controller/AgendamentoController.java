package com.hexamsorg.controller;

import static spark.Spark.*;
import com.hexamsorg.services.AgendamentoService;

public class AgendamentoController {

    public static void main(String[] args) {
        startRoutes();
    }

    public static void startRoutes() {

        AgendamentoService service = new AgendamentoService();

        // Rota para listar todos os agendamentos
        get("/getAgendamento", (req, res) -> {
            res.type("application/json");
            return "[]";
        });


        // Rota para criar novo agendamento
        post("/createAgendamento", (req, res) -> service.createAgendamento(req, res));

        // Placeholder para update e delete
        put("/updateAgendamento", (req, res) -> "Update Agendamento");
        delete("/deleteAgendamento", (req, res) -> "Delete Agendamento");
    }
}
