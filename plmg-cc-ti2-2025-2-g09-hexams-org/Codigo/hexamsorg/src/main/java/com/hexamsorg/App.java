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
            
            UsuarioController.startRoutes();
            EmpresaController.startRoutes();
            FuncionarioController.startRoutes();
            
        }catch(Exception e) {
            System.out.println(e.getMessage());
        }
    
    }
}   
