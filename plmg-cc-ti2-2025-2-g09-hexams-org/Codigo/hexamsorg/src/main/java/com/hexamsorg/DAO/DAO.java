package com.hexamsorg.DAO;

import java.io.InputStream;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.Properties;

public class DAO {
private static final Properties PROPS = new Properties();
    private static final String CONFIG_FILE = "application.properties";

    static {
        try (InputStream input = DAO.class.getClassLoader().getResourceAsStream(CONFIG_FILE)) {
            if (input == null) {
                System.out.println("Erro: Arquivo de configuração '" + CONFIG_FILE + "' não encontrado em resources.");
            } else {
                PROPS.load(input);
            }
        } catch (Exception ex) {
            ex.printStackTrace();
        }
    }

    public static Connection getConnection() throws SQLException {
        // Carrega as propriedades do arquivo
        String url = PROPS.getProperty("jdbc.url");
        String user = PROPS.getProperty("jdbc.username");
        String password = PROPS.getProperty("jdbc.password");
        
        // O driver é carregado automaticamente na maioria das versões modernas do Java (a partir do 6)
        // Mas se precisar, você pode usar: Class.forName(PROPS.getProperty("jdbc.driver"));

        // Retorna a conexão
        return DriverManager.getConnection(url, user, password);
    }
}
