package com.hexamsorg.models;

import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import lombok.Data;
import at.favre.lib.crypto.bcrypt.BCrypt;
import java.time.LocalDate;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class Funcionario {
    private long id;
    private long idEmpresa;
    private String nome;
    private String cpf;
    private LocalDate dataNascimento;
    private String cargo;
    private String telefone;
    private String email;
    private String cep;
    private String endereco;
    private String numero;
    private String bairro;
    private String cidade;
    private String uf;

    // Se você quiser guardar senha também
    private String senha;

    public void hashPassword() {
        if (this.senha != null && !this.senha.isEmpty()) {
            this.senha = BCrypt.withDefaults().hashToString(12, this.senha.toCharArray());
        }
    }
}
