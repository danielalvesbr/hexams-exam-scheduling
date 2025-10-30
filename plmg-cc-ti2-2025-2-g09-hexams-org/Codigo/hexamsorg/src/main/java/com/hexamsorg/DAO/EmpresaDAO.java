package com.hexamsorg.DAO;

import java.sql.Connection;
import java.sql.PreparedStatement;

import com.hexamsorg.models.Empresa;

public class EmpresaDAO extends DAO {

    public EmpresaDAO() {
        super();
    }

    public void saveEmpresa(Empresa empresa) throws Exception {

        String sql = "INSERT INTO empresa "
                   + "(nome_fantasia, numero_inscricao, razao_social, cnpj, inicio_atividade, email, celular, senha, quantidade_funcionarios) "
                   + "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";

        try (Connection conn = super.getConnection(); PreparedStatement pstmt = conn.prepareStatement(sql)) {

            pstmt.setString(1, empresa.getNomeFantasia());
            pstmt.setString(2, empresa.getNumeroInscricao());
            pstmt.setString(3, empresa.getRazaoSocial());
            pstmt.setString(4, empresa.getCnpj());
            pstmt.setString(5, empresa.getInicioAtividade());
            pstmt.setString(6, empresa.getEmail());
            pstmt.setString(7, empresa.getCelular());
            pstmt.setString(8, empresa.getSenha());
            pstmt.setString(9, empresa.getQuantidadeFuncionarios());

            pstmt.executeUpdate();
            System.out.println("Empresa com nome fantasia " + empresa.getNomeFantasia() + " foi salva com sucesso!");
        }
    }
}
