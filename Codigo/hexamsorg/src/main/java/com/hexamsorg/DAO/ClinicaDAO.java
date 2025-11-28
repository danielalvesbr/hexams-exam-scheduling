package com.hexamsorg.DAO;

import java.sql.Connection;
import java.sql.PreparedStatement;

import com.hexamsorg.models.Clinica;

public class ClinicaDAO extends DAO {

    public ClinicaDAO() {
        super();
    }

    public void saveClinica(Clinica c) throws Exception {

        String sql = "INSERT INTO clinica "
                   + "(nome, cnpj, endereco, telefone, email) "
                   + "VALUES (?, ?, ?, ?, ?)";

        try (Connection conn = super.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {

            pstmt.setString(1, c.getNome());
            pstmt.setString(2, c.getCnpj());
            pstmt.setString(3, c.getEndereco());
            pstmt.setString(4, c.getTelefone());
            pstmt.setString(5, c.getEmail());

            pstmt.executeUpdate();
            System.out.println("Clínica \"" + c.getNome() + "\" salva com sucesso!");
        }
    }
}
