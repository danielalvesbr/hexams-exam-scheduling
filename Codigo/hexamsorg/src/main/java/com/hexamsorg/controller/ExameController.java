package com.hexamsorg.controller;

import static spark.Spark.*;

import com.hexamsorg.services.ExameService;

public class ExameController {

    public static void main(String[] args) {
        startRoutes();
    }

    public static void startRoutes() {

        ExameService service = new ExameService();

        get("/getExame", (req, res) -> "Retorna Exames");

        post("/createExame", (req, res) -> service.createExame(req, res));

        put("/updateExame", (req, res) -> "Update Exame");

        delete("/deleteExame", (req, res) -> "Delete Exame");
    }
}
