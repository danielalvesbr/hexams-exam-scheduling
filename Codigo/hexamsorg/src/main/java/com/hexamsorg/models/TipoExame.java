package com.hexamsorg.models;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class TipoExame {
    private long idTipoExame;
    private String descricao;
}
