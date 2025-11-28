package com.hexamsorg.controller;

import static spark.Spark.*;

import com.hexamsorg.services.TipoExameService;

public class TipoExameController {
    public static void main(String[] args) {
        startRoutes();
    }

    public static void startRoutes() {

        TipoExameService service = new TipoExameService();

        get("/getTipoExame", (req, res) -> "Retorna Tipo de Exame");

        post("/createTipoExame", (req, res) -> service.createTipoExame(req, res));

        put("/updateTipoExame", (req, res) -> "Update Tipo Exame");

        delete("/deleteTipoExame", (req, res) -> "Delete Tipo Exame");
    }
}
