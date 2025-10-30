package com.hexamsorg.models;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import at.favre.lib.crypto.bcrypt.BCrypt;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class Empresa {
    private long id;
    private String nomeFantasia;       // Nome Fantasia
    private String numeroInscricao;    // N° de inscrição na Junta Comercial
    private String razaoSocial;        // Razão Social
    private String cnpj;               // CNPJ
    private String inicioAtividade;    // Data de início da atividade
    private String email;              // Email
    private String celular;            // Celular
    private String senha;              // Senha
    private String quantidadeFuncionarios; // Quantidade de funcionários (0-30, 31-100, 101+)

    public void hashPassword() {
        this.senha = BCrypt.withDefaults().hashToString(12, this.senha.toCharArray());
    }
}
