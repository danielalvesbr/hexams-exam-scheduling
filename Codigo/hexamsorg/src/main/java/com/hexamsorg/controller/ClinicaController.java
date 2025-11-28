package com.hexamsorg.controller;

import static spark.Spark.*;

import com.hexamsorg.services.ClinicaService;

public class ClinicaController {

    public static void main(String[] args) {
        startRoutes();
    }

    public static void startRoutes() {

        ClinicaService service = new ClinicaService();

        get("/getClinica", (req, res) -> "Retorna Clínicas");

        post("/createClinica", (req, res) -> service.createClinica(req, res));

        put("/updateClinica", (req, res) -> "Update Clínica");

        delete("/deleteClinica", (req, res) -> "Delete Clínica");
    }
}
