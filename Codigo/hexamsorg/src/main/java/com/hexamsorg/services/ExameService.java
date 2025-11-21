package com.hexamsorg.services;

import com.google.gson.Gson;
import com.hexamsorg.DAO.ExameDAO;
import com.hexamsorg.models.Exame;

import spark.Request;
import spark.Response;

public class ExameService {

    private ExameDAO DAO;

    public ExameService() {
        this.DAO = new ExameDAO();
    }

    public Object createExame(Request req, Response res) {

        Gson gson = new Gson();

        try {
            // JSON → objeto
            Exame exame = gson.fromJson(req.body(), Exame.class);

            // Debug
            System.out.println(exame.toString());

            // Salva no banco
            DAO.saveExame(exame);

            res.status(201);
            res.type("application/json");
            return gson.toJson(exame);

        } catch (Exception ex) {
            res.status(500);
            res.type("application/json");

            System.out.println("Erro ao criar exame: " + ex.getMessage());

            return gson.toJson(new ErrorResponse(
                "Falha no servidor ao criar exame.",
                ex.getMessage()
            ));
        }
    }
}

// Mesmo ErrorResponse padrão
class ErrorResponse {
    String message;
    String details;

    public ErrorResponse(String message, String details) {
        this.message = message;
        this.details = details;
    }
}
