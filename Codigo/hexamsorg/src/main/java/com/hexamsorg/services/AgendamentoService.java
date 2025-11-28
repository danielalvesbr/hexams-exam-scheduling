package com.hexamsorg.services;

import com.google.gson.Gson;
import com.hexamsorg.DAO.AgendamentoDAO;
import com.hexamsorg.models.Agendamento;

import spark.Request;
import spark.Response;

public class AgendamentoService {

    private AgendamentoDAO DAO;

    public AgendamentoService() {
        this.DAO = new AgendamentoDAO();
    }

    public Object createAgendamento(Request req, Response res) {

        Gson gson = new Gson();

        try {
            // JSON → objeto
            Agendamento ag = gson.fromJson(req.body(), Agendamento.class);

            // Debug
            System.out.println(ag.toString());

            // Salvar via DAO
            DAO.saveAgendamento(ag);

            res.status(201);
            res.type("application/json");
            return gson.toJson(ag);

        } catch (Exception ex) {
            res.status(500);
            res.type("application/json");

            System.out.println("Erro ao criar agendamento: " + ex.getMessage());

            return gson.toJson(new ErrorResponse(
                "Falha no servidor ao criar agendamento.",
                ex.getMessage()
            ));
        }
    }
}

// Mesmo ErrorResponse
class ErrorResponse {
    String message;
    String details;

    public ErrorResponse(String message, String details) {
        this.message = message;
        this.details = details;
    }
}
