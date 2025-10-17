// --- Início do Bloco Principal ---

async function carregarAcessibilidade() {
    const response = await fetch('assets/data/acessibilidade.json');
    acessibilidadeData = await response.json();
}

function aplicarAcessibilidade() {
    const body = document.body;


    if (acessibilidadeData.contrasteAlto) {
        body.style.backgroundColor = '#000';
        body.style.color = '#000';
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

window.onload = () => {
    carregarAcessibilidade();
};


// --- Início do Bloco Principal ---

async function carregarAcessibilidade() {
    const response = await fetch('assets/data/acessibilidade.json');
    acessibilidadeData = await response.json();
}

function aplicarAcessibilidade() {
    const body = document.body;


    if (acessibilidadeData.contrasteAlto) {
        body.style.backgroundColor = '#000';
        body.style.color = '#000';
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

window.onload = () => {
    carregarAcessibilidade();
};


document.addEventListener('DOMContentLoaded', () => {
    // ===================================================================
    // 2. FORMULÁRIO (.formularioEmpresa)
    // ===================================================================
    const formEmpresa = document.querySelector('.formularioEmpresa');
    if (formEmpresa) {
      

       
        // LocalStorage (sem alteração)
        function saveToLocalStorage() {
            const empresaData = {
                email: document.getElementById('email').value
            };
            localStorage.setItem('empresaData', JSON.stringify(empresaData));
        }

        function loadFromLocalStorage() {
            const savedData = localStorage.getItem('empresaData');
            if (savedData) {
                const empresaData = JSON.parse(savedData);
                for (const key in empresaData) {
                    const field = document.getElementById(key.replace('-', '')); // Ajuste para 'inicio-atividade'
                    if (field) field.value = empresaData[key];
                }
            }
        }

        // --- Validação no Envio ---
        formEmpresa.addEventListener('submit', function (event) {
            event.preventDefault();
            let errors = []; // Array para armazenar todas as mensagens de erro

            // Função para limpar estilos de erro antigos
            formEmpresa.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));

            // Validações
            

            const emailInput = document.getElementById('email');
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) errors.push("E-mail inválido.");


            // Exibição de Erros (Melhorado: sem múltiplos alerts)
            if (errors.length > 0) {
                alert("Foram encontrados os seguintes erros:\n\n- " + errors.join("\n- "));
            } else {
                saveToLocalStorage();
                alert("Formulário enviado com sucesso!");
                window.location.href = 'login.html';
            }
        });

        // Inicialização do formulário
        applyMasks();
        loadFromLocalStorage();
    }


    
});