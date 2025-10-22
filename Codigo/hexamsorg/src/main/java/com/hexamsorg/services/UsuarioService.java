package com.hexamsorg.services;

import com.google.gson.Gson;
import com.hexamsorg.DAO.UsuarioDAO;
import com.hexamsorg.models.Usuario;

import lombok.NoArgsConstructor;

import spark.Request;
import spark.Response;

public class UsuarioService {
    private UsuarioDAO DAO;

    public UsuarioService() {
        this.DAO = new UsuarioDAO();
    }

    
    public Object createUser(Request req, Response res) {

        Gson gson = new Gson();
        try{

            Usuario u = gson.fromJson(req.body(), Usuario.class);    

            u.hashPassword(); //criptografia de senha
            System.out.println(u.toString());

            DAO.saveUser(u);

            res.status(201);
            res.type("application/json");

            return gson.toJson(u);
        }catch (Exception e) {
            res.status(500);
            res.type("application/json");


            System.out.println("Fudeeeu " + e.getMessage());

            return gson.toJson(new ErrorResponse("Falha no servidor ao criar usuário.", e.getMessage()));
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
