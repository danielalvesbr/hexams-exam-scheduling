package com.hexamsorg.DAO;

import java.sql.Connection;
import java.sql.PreparedStatement;

import com.hexamsorg.models.Exame;

public class ExameDAO extends DAO {

    public ExameDAO() {
        super();
    }

    public void saveExame(Exame exame) throws Exception {

        String sql = "INSERT INTO exame "
                   + "(id_tipo_exame, descricao_detalhada, periodicidade_meses) "
                   + "VALUES (?, ?, ?)";

        try (Connection conn = super.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {

            pstmt.setLong(1, exame.getIdTipoExame());
            pstmt.setString(2, exame.getDescricaoDetalhada());
            pstmt.setObject(3, exame.getPeriodicidadeMeses());

            pstmt.executeUpdate();
            System.out.println("Exame salvo com sucesso! Tipo ID: " + exame.getIdTipoExame());
        }
    }
}
