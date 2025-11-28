package com.hexamsorg.controller;

import static spark.Spark.*;

import com.hexamsorg.services.AgendamentoService;

public class AgendamentoController {

    public static void main(String[] args) {
        startRoutes();
    }

    public static void startRoutes() {

        AgendamentoService service = new AgendamentoService();

        get("/getAgendamento", (req, res) -> "Retorna Agendamento");

        post("/createAgendamento", (req, res) -> service.createAgendamento(req, res));

        put("/updateAgendamento", (req, res) -> "Update Agendamento");

        delete("/deleteAgendamento", (req, res) -> "Delete Agendamento");
    }
}
