package com.hexamsorg.models;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class Exame {
    private long idExame;
    private long idTipoExame;
    private String descricaoDetalhada;
    private Integer periodicidadeMeses;
}
