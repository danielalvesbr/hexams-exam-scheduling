package com.hexamsorg.services;

import com.google.gson.Gson;
import com.hexamsorg.DAO.AgendamentoDAO;
import com.hexamsorg.models.Agendamento;
import spark.Request;
import spark.Response;

import java.util.List;

public class AgendamentoService {

    private AgendamentoDAO DAO;

    public AgendamentoService() {
        this.DAO = new AgendamentoDAO();
    }

    // Criar novo agendamento
    public Object createAgendamento(Request req, Response res) {
        Gson gson = new Gson();

        try {
            Agendamento ag = gson.fromJson(req.body(), Agendamento.class);
            System.out.println("Novo agendamento: " + ag.toString());

            DAO.saveAgendamento(ag);

            res.status(201);
            res.type("application/json");
            return gson.toJson(ag);

        } catch (Exception ex) {
            res.status(500);
            res.type("application/json");

            System.err.println("Erro ao criar agendamento: " + ex.getMessage());
            return gson.toJson(new ErrorResponse("Falha ao criar agendamento.", ex.getMessage()));
        }
    }

    // Listar todos os agendamentos
    public Object getAllAgendamentos(Request req, Response res) {
        Gson gson = new Gson();
        try {
            List<Agendamento> agendamentos = DAO.getAllAgendamentos();
            res.type("application/json");
            return gson.toJson(agendamentos);
        } catch (Exception e) {
            res.status(500);
            return gson.toJson(new ErrorResponse("Falha ao buscar agendamentos", e.getMessage()));
        }
    }
}

// Classe para erro
class ErrorResponse {
    String message;
    String details;

    public ErrorResponse(String message, String details) {
        this.message = message;
        this.details = details;
    }
}
