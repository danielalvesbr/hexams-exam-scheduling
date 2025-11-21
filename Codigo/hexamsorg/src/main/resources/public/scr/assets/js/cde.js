// --- Início do Bloco Principal ---

async function carregarAcessibilidade() {
    try {
        const response = await fetch('http://localhost:8080/cde.html');

        if (!response.ok) {
            throw new Error(`Erro ao carregar JSON (${response.status})`);
        }

        acessibilidadeData = await response.json();

        aplicarAcessibilidade(); // garante que só aplica depois de carregar
    } catch (error) {
        console.error("Erro no fetch de acessibilidade:", error);
    }
}

function aplicarAcessibilidade() {
    const body = document.body;

    if (acessibilidadeData.contrasteAlto) {
        body.style.backgroundColor = '#000';
        body.style.color = '#fff'; // Corrigido para branco no contraste alto para leitura
    } else {
        body.style.backgroundColor = '';
        body.style.color = '';
    }

    // Alterar tamanho da fonte
    if (acessibilidadeData.aumentoDeFonte) {
        body.style.fontSize = '1.5em';
    } else {
        body.style.fontSize = '';
    }
}

function toggleAccessibility() {
    acessibilidadeData.contrasteAlto = !acessibilidadeData.contrasteAlto;
    acessibilidadeData.aumentoDeFonte = !acessibilidadeData.aumentoDeFonte;
    aplicarAcessibilidade();
}

window.addEventListener("DOMContentLoaded", carregarAcessibilidade);

document.addEventListener('DOMContentLoaded', () => {
    // ===================================================================
    // 2. FORMULÁRIO (.formularioEmpresa)
    // ===================================================================
    const formEmpresa = document.querySelector('.formularioEmpresa');
    
    if (formEmpresa) {
        // --- Funções Auxiliares ---

        function applyMasks() {
            const inputs = {
                cnpj: document.getElementById('cnpj'),
                celular: document.getElementById('celular'),
                inscricao: document.getElementById('inscricao'),
                inicioAtividade: document.getElementById('inicio-atividade')
            };

            if (inputs.cnpj) inputs.cnpj.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1/$2').replace(/(\d{4})(\d)/, '$1-$2').substring(0, 18);
            });
            if (inputs.celular) inputs.celular.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '($1) $2').replace(/(\d{5})(\d)/, '$1-$2').substring(0, 15);
            });
            if (inputs.inscricao) inputs.inscricao.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/\D/g, '');
            });
            if (inputs.inicioAtividade) inputs.inicioAtividade.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2').substring(0, 5);
            });
        }

        function isValidDate(dateString) {
            if (!/^\d{2}\/\d{2}$/.test(dateString)) return false;
            const parts = dateString.split('/');
            const day = parseInt(parts[0], 10);
            const month = parseInt(parts[1], 10);
            if (month < 1 || month > 12 || day < 1 || day > 31) return false;
            return true;
        }

        function saveToLocalStorage() {
            const elementosFormulario = {
                nomeFantasia: document.getElementById('nome-fantasia'),
                inscricao: document.getElementById('inscricao'),
                razaoSocial: document.getElementById('razao-social'),
                cnpj: document.getElementById('cnpj'),
                inicioAtividade: document.getElementById('inicio-atividade'),
                email: document.getElementById('email'),
                celular: document.getElementById('celular'),
                senha: document.getElementById('senha'),
                qtdeFuncionarios: document.querySelector('input[name="qtde"]:checked')
            };

            console.log(elementosFormulario)

            const dadosPayload = {
                nomeFantasia: elementosFormulario.nomeFantasia.value,
                numeroInscricao: elementosFormulario.inscricao.value,
                razaoSocial: elementosFormulario.razaoSocial.value,
                cnpj: elementosFormulario.cnpj.value,
                inicioAtividade: elementosFormulario.inicioAtividade.value,
                email: elementosFormulario.email.value,
                celular: elementosFormulario.celular.value,
                senha: elementosFormulario.senha.value,
                qtdeFuncionarios: elementosFormulario.qtdeFuncionarios?.value || ""
            };

            console.log(dadosPayload)
            fetch("http://localhost:8080/createEmpresa", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(dadosPayload),
            })
            .then(response => {
                if (!response.ok) {
                    return response.text().then(text => { throw new Error(text) });
                }
                return response.json();
            })
            .then(resultado => {
                console.log("Sucesso:", resultado);
                alert("Empresa cadastrada com sucesso!");
                // REDIRECIONAMENTO MOVIDO PARA CÁ (SÓ ACONTECE SE O FETCH FUNCIONAR)
                window.location.href = 'index.html';
            })
            .catch(error => {
                console.error("Falha na requisição:", error);
                alert("Erro ao conectar com o sistema: " + error.message);
            });
        }

        function loadFromLocalStorage() {
            // Lógica mantida para carregar dados se necessário
        }

        // --- Validação no Envio ---
        formEmpresa.addEventListener('submit', function (event) {
            event.preventDefault();
            let errors = []; 

            formEmpresa.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));

            const cnpjInput = document.getElementById('cnpj');
            if (cnpjInput.value.length < 18) errors.push("CNPJ inválido.");

            const celularInput = document.getElementById('celular');
            if (celularInput.value.length < 15) errors.push("Número de celular inválido.");

            const emailInput = document.getElementById('email');
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) errors.push("E-mail inválido.");

            const inicioAtividadeInput = document.getElementById('inicio-atividade');
            if (!isValidDate(inicioAtividadeInput.value)) errors.push("Data de início inválida (use DD/MM).");

            const senhaInput = document.getElementById('senha');
            if (senhaInput) { 
                if (senhaInput.value.length < 8) errors.push("Senha deve ter no mínimo 8 caracteres.");
                if (!/\d/.test(senhaInput.value)) errors.push("Senha deve conter ao menos um número.");
                if (!/[!@#$%^&*(),.?":{}|<>]/.test(senhaInput.value)) errors.push("Senha deve conter ao menos um caractere especial.");
            }

            if (errors.length > 0) {
                alert("Foram encontrados os seguintes erros:\n\n- " + errors.join("\n- "));
            } else {
                // CHAMA O ENVIO E NÃO FAZ MAIS NADA AQUI (O REDIRECT ESTÁ DENTRO DO FETCH)
                saveToLocalStorage();
            }
        });

        // Inicialização do formulário
        applyMasks();
        loadFromLocalStorage();
    }

    // ===================================================================
    // 3. VALIDAÇÃO DE SENHA EM TEMPO REAL
    // ===================================================================
    const senhaInput = document.getElementById('senha');
    const mensagemValidacao = document.getElementById('mensagem-validacao');
    
    if (senhaInput && mensagemValidacao) {
        senhaInput.addEventListener('input', function () {
            const senha = senhaInput.value;
            if (senha.length === 0) {
                mensagemValidacao.textContent = 'Mínimo 8 caracteres, um número e um especial.';
                mensagemValidacao.style.color = 'inherit';
                return;
            }
            if (senha.length < 8) {
                mensagemValidacao.textContent = 'ERRO: Mínimo 8 caracteres.';
                mensagemValidacao.style.color = 'red';
            } else if (!/\d/.test(senha)) {
                mensagemValidacao.textContent = 'ERRO: Adicione ao menos um número.';
                mensagemValidacao.style.color = 'red';
            } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(senha)) {
                mensagemValidacao.textContent = 'ERRO: Adicione ao menos um caractere especial.';
                mensagemValidacao.style.color = 'red';
            } else {
                mensagemValidacao.textContent = 'Senha válida!';
                mensagemValidacao.style.color = 'green';
            }
        });
    }
});