package com.hexamsorg.services;

import com.google.gson.Gson;
import com.hexamsorg.DAO.FuncionarioDAO;
import com.hexamsorg.models.Funcionario;

import spark.Request;
import spark.Response;

public class FuncionarioService {
    private FuncionarioDAO DAO;

    public FuncionarioService() {
        this.DAO = new FuncionarioDAO();
    }

    public Object createFuncionario(Request req, Response res) {

        Gson gson = new Gson();
        try {
            // Converte JSON do front para o objeto Funcionario
            Funcionario f = gson.fromJson(req.body(), Funcionario.class);

            // Criptografia de senha, caso exista
            f.hashPassword();

            System.out.println(f.toString());

            // Salva no banco via DAO
            DAO.saveFuncionario(f);

            res.status(201);
            res.type("application/json");

            return gson.toJson(f);
        } catch (Exception e) {
            res.status(500);
            res.type("application/json");

            System.out.println("Erro ao criar funcionário: " + e.getMessage());

            return gson.toJson(new ErrorResponse("Falha no servidor ao criar funcionário.", e.getMessage()));
        }

    }
}

// Classe simples para formatar a resposta de erro
class ErrorResponse {
    String message;
    String details;

    public ErrorResponse(String message, String details) {
        this.message = message;
        this.details = details;
    }
}
