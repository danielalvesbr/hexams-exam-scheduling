package com.hexamsorg.models;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class Clinica {
    private long idClinica;
    private String nome;
    private String cnpj;
    private String endereco;
    private String telefone;
    private String email;
}
