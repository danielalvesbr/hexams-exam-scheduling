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
        get("/api/getEmpresa", (req, res) -> "Retorna Empresa");

        post("/api/createEmpresa", (req, res) -> service.createEmpresa(req, res));

        put("/api/updateEmpresa", (req, res) -> "Update de Empresa");

        delete("/api/deleteEmpresa", (req, res) -> "Deletar Empresa");
    }
}
