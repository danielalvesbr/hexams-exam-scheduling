package com.hexamsorg.DAO;

import java.sql.Connection;
import java.sql.PreparedStatement;

import com.hexamsorg.models.Usuario;
public class UsuarioDAO extends DAO {
    public UsuarioDAO() {
        super();
    }

    public void saveUser(Usuario usuario) throws Exception {
        
        String sql = "INSERT INTO usuario (nome, email, senha) VALUES (?, ?, ?)";

         try (Connection conn = super.getConnection();  PreparedStatement pstmt = conn.prepareStatement(sql)) {
           pstmt.setString(1, usuario.getNome());
           pstmt.setString(2, usuario.getEmail());
           pstmt.setString(3, usuario.getSenha());

           pstmt.executeUpdate();
           System.out.println("Usuario com nome " + usuario.getNome() + " foi salvo com sucesso!");
         }
    }
}
