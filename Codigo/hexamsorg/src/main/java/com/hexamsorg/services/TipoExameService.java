package com.hexamsorg.services;

import com.google.gson.Gson;
import com.hexamsorg.DAO.TipoExameDAO;
import com.hexamsorg.models.TipoExame;

import spark.Request;
import spark.Response;

public class TipoExameService {
    private TipoExameDAO DAO;

    public TipoExameService() {
        this.DAO = new TipoExameDAO();
    }

    public Object createTipoExame(Request req, Response res) {

        Gson gson = new Gson();

        try {
            // Converte JSON recebido para objeto
            TipoExame tipo = gson.fromJson(req.body(), TipoExame.class);

            // Salvar no banco
            DAO.saveTipoExame(tipo);

            res.status(201);
            res.type("application/json");
            return gson.toJson(tipo);

        } catch (Exception ex) {
            res.status(500);
            res.type("application/json");

            System.out.println("Erro ao criar Tipo de Exame: " + ex.getMessage());

            return gson.toJson(new ErrorResponse("Falha ao criar Tipo de Exame", ex.getMessage()));
        }
    }
}

// mesmo ErrorResponse usado nos outros services
class ErrorResponse {
    String message;
    String details;

    public ErrorResponse(String message, String details) {
        this.message = message;
        this.details = details;
    }
}
