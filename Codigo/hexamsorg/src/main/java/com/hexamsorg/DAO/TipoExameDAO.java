package com.hexamsorg.DAO;

import java.sql.Connection;
import java.sql.PreparedStatement;

import com.hexamsorg.models.TipoExame;

public class TipoExameDAO extends DAO {

    public TipoExameDAO() {
        super();
    }

    public void saveTipoExame(TipoExame tipo) throws Exception {

        String sql = "INSERT INTO tipo_exame (descricao) VALUES (?)";

        try (Connection conn = super.getConnection(); 
             PreparedStatement pstmt = conn.prepareStatement(sql)) {

            pstmt.setString(1, tipo.getDescricao());

            pstmt.executeUpdate();
            System.out.println("Tipo de exame \"" + tipo.getDescricao() + "\" salvo com sucesso!");
        }
    }
}
