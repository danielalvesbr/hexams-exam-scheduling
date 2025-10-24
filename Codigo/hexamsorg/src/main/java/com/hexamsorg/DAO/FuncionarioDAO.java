package com.hexamsorg.DAO;

import java.sql.Connection;
import java.sql.PreparedStatement;
import com.hexamsorg.models.Funcionario;

public class FuncionarioDAO extends DAO {

    public FuncionarioDAO() {
        super();
    }

    public void saveFuncionario(Funcionario f) throws Exception {

        String sql = "INSERT INTO funcionario "
                   + "(id_empresa, nome, cpf, data_nascimento, cargo, telefone, email, cep, endereco, numero, bairro, cidade, uf, senha) "
                   + "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

        try (Connection conn = super.getConnection(); PreparedStatement pstmt = conn.prepareStatement(sql)) {

            pstmt.setLong(1, f.getIdEmpresa());
            pstmt.setString(2, f.getNome());
            pstmt.setString(3, f.getCpf());
            pstmt.setDate(4, java.sql.Date.valueOf(f.getDataNascimento()));
            pstmt.setString(5, f.getCargo());
            pstmt.setString(6, f.getTelefone());
            pstmt.setString(7, f.getEmail());
            pstmt.setString(8, f.getCep());
            pstmt.setString(9, f.getEndereco());
            pstmt.setString(10, f.getNumero());
            pstmt.setString(11, f.getBairro());
            pstmt.setString(12, f.getCidade());
            pstmt.setString(13, f.getUf());
            pstmt.setString(14, f.getSenha());

            pstmt.executeUpdate();
            System.out.println("Funcionário " + f.getNome() + " foi salvo com sucesso!");
        }
    }
}
