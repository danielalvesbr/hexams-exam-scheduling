package com.hexamsorg.DAO;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;
import com.hexamsorg.models.Agendamento;

public class AgendamentoDAO extends DAO {

    public AgendamentoDAO() {
        super();
    }

    // Salvar novo agendamento
    public void saveAgendamento(Agendamento ag) throws Exception {
        String sql = "INSERT INTO agendamento "
                   + "(CPF_Funcionario, nome_clinica, tipo_exame, data_agendada, hora_agendada) "
                   + "VALUES (?, ?, ?, ?, ?)";

        try (Connection conn = super.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {

            pstmt.setString(1, ag.getCpfFuncionario());
            pstmt.setString(2, ag.getNomeClinica());
            pstmt.setString(3, ag.getTipoExame());
            pstmt.setString(4, ag.getDataAgendada());
            pstmt.setString(5, ag.getHoraAgendada());

            pstmt.executeUpdate();
            System.out.println("Agendamento salvo para CPF " + ag.getCpfFuncionario());
        }
    }

    // Listar todos os agendamentos
    public List<Agendamento> getAllAgendamentos() throws Exception {
        List<Agendamento> lista = new ArrayList<>();
        String sql = "SELECT cpf_Funcionario, nome_clinica, tipo_exame, data_agendada, hora_agendada FROM agendamento";

        try (Connection conn = super.getConnection();
             Statement stmt = conn.createStatement();
             ResultSet rs = stmt.executeQuery(sql)) {

            while (rs.next()) {
                Agendamento ag = new Agendamento();
                ag.setCpfFuncionario(rs.getString("cpf_Funcionario"));
                ag.setNomeClinica(rs.getString("nome_clinica"));
                ag.setTipoExame(rs.getString("tipo_exame"));
                ag.setDataAgendada(rs.getString("data_agendada"));
                ag.setHoraAgendada(rs.getString("hora_agendada"));
                lista.add(ag);
            }
        }

        return lista;
    }
}
