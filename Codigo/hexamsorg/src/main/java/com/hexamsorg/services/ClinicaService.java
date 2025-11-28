package com.hexamsorg.services;

import com.google.gson.Gson;
import com.hexamsorg.DAO.ClinicaDAO;
import com.hexamsorg.models.Clinica;

import spark.Request;
import spark.Response;

public class ClinicaService {

    private ClinicaDAO DAO;

    public ClinicaService() {
        this.DAO = new ClinicaDAO();
    }

    public Object createClinica(Request req, Response res) {

        Gson gson = new Gson();

        try {
            // Converte JSON → objeto Clinica
            Clinica c = gson.fromJson(req.body(), Clinica.class);

            // Debug
            System.out.println(c.toString());

            // Salva via DAO
            DAO.saveClinica(c);

            res.status(201);
            res.type("application/json");
            return gson.toJson(c);

        } catch (Exception ex) {
            res.status(500);
            res.type("application/json");

            System.out.println("Erro ao criar clínica: " + ex.getMessage());

            return gson.toJson(new ErrorResponse(
                "Falha no servidor ao criar clínica.",
                ex.getMessage()
            ));
        }
    }
}

// Mesmo ErrorResponse usado nos outros Services
class ErrorResponse {
    String message;
    String details;

    public ErrorResponse(String message, String details) {
        this.message = message;
        this.details = details;
    }
}
