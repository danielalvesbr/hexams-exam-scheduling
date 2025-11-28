package com.hexamsorg.controller;

import static spark.Spark.*;
import com.hexamsorg.services.EmpresaService;

public class EmpresaController {
    public static void main(String[] args) {
        startRoutes();
    }

    public static void startRoutes() {
        EmpresaService service = new EmpresaService();

        // Rotas de exemplo
        get("/getEmpresa/:email/:senha", (req, res) -> service.loginEmpresa(req, res));

        post("/createEmpresa", (req, res) -> service.createEmpresa(req, res));

        put("/updateEmpresa", (req, res) -> "Update de Empresa");

        delete("/deleteEmpresa", (req, res) -> "Deletar Empresa");
    }
}
