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
                   + "(id_empresa, nome, cpf, data_nascimento, telefone, email, cep, endereco, numero, bairro, cidade, uf) "
                   + "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

        try (Connection conn = super.getConnection(); PreparedStatement pstmt = conn.prepareStatement(sql)) {

            pstmt.setLong(1, f.getIdEmpresa());
            pstmt.setString(2, f.getNome());
            pstmt.setString(3, f.getCpf());
            pstmt.setString(4, f.getDataNascimento());
            pstmt.setString(5, f.getTelefone());
            pstmt.setString(6, f.getEmail());
            pstmt.setString(7, f.getCep());
            pstmt.setString(8, f.getEndereco());
            pstmt.setString(9, f.getNumero());
            pstmt.setString(10, f.getBairro());
            pstmt.setString(11, f.getCidade());
            pstmt.setString(12, f.getUf());

            pstmt.executeUpdate();
            System.out.println("Funcionário " + f.getNome() + " foi salvo com sucesso!");
        }
    }

    public Funcionario getFuncionarioByCPF(String cpf) throws Exception {

        String sql = "SELECT * FROM funcionario " 
                   + "WHERE REPLACE(REPLACE(REPLACE(cpf, '.', ''), '-', ''), ' ', '') = ? " 
                   + "LIMIT 1";
    


        try (Connection conn = super.getConnection();
            PreparedStatement pstmt = conn.prepareStatement(sql)) {

            pstmt.setString(1, cpf);

            var rs = pstmt.executeQuery();

            if (rs.next()) {
                return new Funcionario(
                    rs.getLong("id_funcionario"),
                    rs.getLong("id_empresa"),
                    rs.getString("nome"),
                    rs.getString("cpf"),
                    rs.getString("data_nascimento"),
                    rs.getString("telefone"),
                    rs.getString("email"),
                    rs.getString("cep"),
                    rs.getString("endereco"),
                    rs.getString("numero"),
                    rs.getString("bairro"),
                    rs.getString("cidade"),
                    rs.getString("uf")
                );
            }

            return null;
        }
}

}
