# Código do Projeto
src-> 
    main->
        java->
            app.java -- O codigo app.java contém a aplicação na web.
            controller-> -- Pasta responsavel pelos codigos controladores das entidades que possuem CRUD
                EmpresaController.java
                FuncionarioController.java
                UsuarioController.java 
            DAO-> -- Pasta responsavel pelos CRUD das entidades
                DAO.java
                EmpresaDAO.java
                FuncionarioDAO.java
                UsuarioDAO.java 
            models-> -- Pasta responsavel pelos modelos do projeto
                DAO.java
                Empresa.java
                Funcionario.java
                Usuario.java 
            services-> -- Pasta responsavel pela conexão do Back-end com o Front-end
                EmpresaService.java
                FuncionarioService.java
                UsuarioService.java 
            utils-> -- Pasta responsavel pelo tratamento de erros
                ErroResponse.java
        resources-> 
            public->
                adm.html
                captcha.html
                cde.html
                cdf.html
                esqueceu.html
                graficos.html
                index.html
                login.html
                suporte.html
                css-> 
                    adm.css
                    captcha.css
                    cde.css
                    footer.css
                    form.css
                    grafico.css
                    grafico.css
                    header.css
                    index.css
                    styles.css
                    suporte.css
                    teste.css
                data->
                    acessibilidade.json
                    empresaData.json
                    pagamento.json
                images-> -- Banco de Imagens do projeto
                js->
                    administracao.js
                    captcha.js
                    cde.js
                    cdf.js
                    esqueceu.js
                    grafico.js
                    login.js
                    mapa.js
                    principal.js
                    suporte.js
