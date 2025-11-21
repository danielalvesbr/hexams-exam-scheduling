package com.hexamsorg;

/**
 * Hello world!
 *
 */

import static spark.Spark.*;
import com.hexamsorg.controller.*;
public class App 
{
    public static void main( String[] args ) throws Exception
    {  
    
        try{
            port(8080);
            staticFiles.location("/public");
            enableCORS("*", "*", "*");
            
            EmpresaController.startRoutes();
            AgendamentoController.startRoutes();
            ClinicaController.startRoutes();
            ExameController.startRoutes();
            FuncionarioController.startRoutes();
            TipoExameController.startRoutes();

        }catch(Exception e) {
            System.out.println(e.getMessage());
        }
    
    }

    // Método para habilitar CORS
private static void enableCORS(final String origin, final String methods, final String headers) {

    options("/*", (request, response) -> {

        String accessControlRequestHeaders = request.headers("Access-Control-Request-Headers");
        if (accessControlRequestHeaders != null) {
            response.header("Access-Control-Allow-Headers", accessControlRequestHeaders);
        }

        String accessControlRequestMethod = request.headers("Access-Control-Request-Method");
        if (accessControlRequestMethod != null) {
            response.header("Access-Control-Allow-Methods", accessControlRequestMethod);
        }

        return "OK";
    });

    before((request, response) -> {
        response.header("Access-Control-Allow-Origin", origin);
        response.header("Access-Control-Request-Method", methods);
        response.header("Access-Control-Allow-Headers", headers);
        // Opcional: response.type("application/json"); se sua API for JSON
    });
}
}   
