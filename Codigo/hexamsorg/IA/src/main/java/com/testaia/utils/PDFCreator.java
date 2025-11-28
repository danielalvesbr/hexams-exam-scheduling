package com.testaia.utils;

import java.io.ByteArrayOutputStream;

import com.itextpdf.text.Document;
import com.itextpdf.text.Paragraph;
import com.itextpdf.text.pdf.PdfWriter;

public class PDFCreator {

    public static byte[] gerarPDF(String textoIA) throws Exception {

        ByteArrayOutputStream output = new ByteArrayOutputStream();

        Document doc = new Document();
        PdfWriter.getInstance(doc, output);

        doc.open();
        doc.add(new Paragraph("Relatório da IA\n\n"));
        doc.add(new Paragraph(textoIA));
        doc.close();

        return output.toByteArray();
    }
}
