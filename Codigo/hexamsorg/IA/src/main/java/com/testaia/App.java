package com.testaia;

import static spark.Spark.*;

import com.testaia.service.AIService;
import com.testaia.utils.PDFCreator;
import com.testaia.utils.PDFUtil;

import java.io.InputStream;

public class App {

    public static void main(String[] args) {

        // Porta do servidor
        port(4567);

        // Arquivos estáticos dentro de src/main/resources/public
        staticFiles.location("public");

        // Rota pra testar se está rodando
        get("/", (req, res) -> "Servidor rodando! Acesse /testeIA.html");

        // LOG no console
        System.out.println("Servidor iniciado em http://localhost:4567");

        // Rota que recebe PDF e devolve outro PDF processado
        post("/ia/teste", (req, res) -> {

            req.attribute("org.eclipse.jetty.multipartConfig", new javax.servlet.MultipartConfigElement("/temp"));

            InputStream pdfFile = req.raw().getPart("arquivo").getInputStream();

            // extrai texto do PDF
            String textoDoPDF = PDFUtil.extrairTextoPDF(pdfFile);

            // envia para IA
            String respostaIA = AIService.gerarRecomendacao(textoDoPDF);

            // cria novo PDF
            byte[] novoPDF = PDFCreator.gerarPDF(respostaIA);

            res.raw().setContentType("application/pdf");
            res.raw().setHeader("Content-Disposition", "attachment; filename=recomendacao.pdf");
            res.raw().getOutputStream().write(novoPDF);

            return res.raw();
        });
    }
}
