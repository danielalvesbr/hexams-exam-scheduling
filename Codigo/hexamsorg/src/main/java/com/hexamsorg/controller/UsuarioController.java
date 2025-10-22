package com.hexamsorg.controller;

import static spark.Spark.*;
import com.hexamsorg.services.UsuarioService;
public class UsuarioController {
    public static void main(String[] args){
        startRoutes();
    }

    public static void startRoutes() {
        UsuarioService service = new UsuarioService();

        get("/getUser", (req, res) -> "Retorna Usuario");

        post("/createUser", (req, res) -> service.createUser(req, res));

        put("/updateUser", (req, res) -> "Update de Usuario");

        delete("/deleteUser", (req, res) -> "Deletar Usuario");
    }
}
