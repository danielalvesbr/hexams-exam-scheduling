package com.hexamsorg.DAO;

import java.sql.Connection;
import java.sql.PreparedStatement;

import com.hexamsorg.models.Agendamento;

public class AgendamentoDAO extends DAO {

    public AgendamentoDAO() {
        super();
    }

    public void saveAgendamento(Agendamento ag) throws Exception {

        String sql = "INSERT INTO agendamento "
                + "(id_funcionario, id_clinica, id_exame, data_agendada, hora_agendada, status, resultado) "
                + "VALUES (?, ?, ?, ?, ?, ?, ?)";

        try (Connection conn = super.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {

            pstmt.setLong(1, ag.getIdFuncionario());
            pstmt.setLong(2, ag.getIdClinica());
            pstmt.setLong(3, ag.getIdExame());
            pstmt.setString(4, ag.getDataAgendada());
            pstmt.setString(5, ag.getHoraAgendada());
            pstmt.setString(6, ag.getStatus());
            pstmt.setString(7, ag.getResultado());

            pstmt.executeUpdate();
            System.out.println("Agendamento salvo para funcionário ID " + ag.getIdFuncionario());
        }
    } 
}
