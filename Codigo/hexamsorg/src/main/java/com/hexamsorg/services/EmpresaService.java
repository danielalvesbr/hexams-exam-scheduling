package com.hexamsorg.services;

import com.google.gson.Gson;
import com.hexamsorg.DAO.EmpresaDAO;
import com.hexamsorg.models.Empresa;

import spark.Request;
import spark.Response;

public class EmpresaService {
    private EmpresaDAO DAO;

    public EmpresaService() {
        this.DAO = new EmpresaDAO();
    }

    public Object createEmpresa(Request req, Response res) {

        Gson gson = new Gson();
        try {

            System.out.println(req.body());
            
            // Converte o JSON do front para objeto Empresa
            Empresa e = gson.fromJson(req.body(), Empresa.class);

            // Criptografa a senha
            e.hashPassword();

            // Debug
            System.out.println(e.toString());

            // Salva no banco via DAO
            DAO.saveEmpresa(e);

            // Retorno de sucesso
            res.status(201);
            res.type("application/json");

            return gson.toJson(e);

        } catch (Exception ex) {
            res.status(500);
            res.type("application/json");

            System.out.println("Erro ao criar empresa: " + ex.getMessage());

            return gson.toJson(new ErrorResponse("Falha no servidor ao criar empresa.", ex.getMessage()));
        }
    }

    public Object loginEmpresa(Request req, Response res) throws Exception {
        Gson gson = new Gson();
        Empresa e = new Empresa();
        try{
            String email = (req.params(":email"));
            String senha = (req.params(":senha"));

            System.out.println(email);
            System.out.println(senha);
            
            e = DAO.loginEmpresa(email, senha);
            if (e == null) {
                throw new Exception("Empresa não econtrada");
            }
        }
        catch(Exception d) {
            d.printStackTrace();
        }
        return gson.toJson(e);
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
