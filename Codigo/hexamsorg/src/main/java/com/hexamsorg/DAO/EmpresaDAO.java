package com.hexamsorg.DAO;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import at.favre.lib.crypto.bcrypt.BCrypt;
import com.hexamsorg.models.Empresa;

public class EmpresaDAO extends DAO {

    public EmpresaDAO() {
        super();
    }

    public Empresa loginEmpresa(String email, String senha) {
        String sql = "SELECT id_empresa, nome_fantasia, numero_inscricao, razao_social, cnpj, inicio_atividade, email, celular, senha, quantidade_funcionarios " +
                    "FROM empresa WHERE email = ?";

        try (Connection conn = DAO.getConnection();
            PreparedStatement stmt = conn.prepareStatement(sql)) {

            stmt.setString(1, email);

            try (ResultSet rs = stmt.executeQuery()) {
                if (rs.next()) {
                    String hashArmazenado = rs.getString("senha");

                    // Verifica se a senha digitada confere com o hash
                    BCrypt.Result result = BCrypt.verifyer().verify(senha.toCharArray(), hashArmazenado);

                    if (result.verified) {
                        Empresa empresa = new Empresa();
                        empresa.setId(rs.getLong("id_empresa"));
                        empresa.setNomeFantasia(rs.getString("nome_fantasia"));
                        empresa.setNumeroInscricao(rs.getString("numero_inscricao"));
                        empresa.setRazaoSocial(rs.getString("razao_social"));
                        empresa.setCnpj(rs.getString("cnpj"));
                        empresa.setInicioAtividade(rs.getString("inicio_atividade"));
                        empresa.setEmail(rs.getString("email"));
                        empresa.setCelular(rs.getString("celular"));
                        empresa.setSenha(hashArmazenado); // mantém o hash
                        empresa.setQuantidadeFuncionarios(rs.getString("quantidade_funcionarios"));
                        return empresa;
                    } else {
                        // senha incorreta
                        return null;
                    }
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return null;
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
        } catch(Exception e){
            e.printStackTrace();
        }
    }
}
