package com.hexamsorg.models;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class Agendamento {
    private String cpfFuncionario; // CPF do funcionário
    private String nomeClinica;
    private String tipoExame;
    private String dataAgendada; // yyyy-MM-dd
    private String horaAgendada; // HH:mm
}
