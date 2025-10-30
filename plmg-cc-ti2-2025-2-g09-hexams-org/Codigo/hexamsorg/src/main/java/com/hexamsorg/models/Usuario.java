package com.hexamsorg.models;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import lombok.Data;
import at.favre.lib.crypto.bcrypt.BCrypt;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class Usuario {
    private long id;
    private String nome;
    private String email;
    private String senha;


    public void hashPassword() {
        this.senha = BCrypt.withDefaults().hashToString(12, this.senha.toCharArray());
    }
}
