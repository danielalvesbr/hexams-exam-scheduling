package com.hexamsorg.models;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class Agendamento {
    private long idAgendamento;
    private long idFuncionario;
    private long idClinica;
    private long idExame;
    private String dataAgendada; // yyyy-MM-dd
    private String horaAgendada; // HH:mm:ss
    private String status;
    private String resultado;
}
