
async function carregarAcessibilidade() {
    const response = await fetch('assets/js/acessibilidade.js');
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

document.addEventListener("DOMContentLoaded", () => {
    // --- SELEÇÃO DOS ELEMENTOS DA PÁGINA ---
    console.log("teste");
    const empresa = localStorage.getItem("empresa");
    console.log(JSON.parse(empresa));
    const buscaInput = document.getElementById("busca-cpf");
    const buscarBtn = document.getElementById("btn-buscar");
    const gerenciarBtn = document.getElementById("btn-gerenciar");
    const overlay = document.getElementById("overlay");
    const formExibicao = document.getElementById("form-exibicao");

    // --- ELEMENTOS DO FORMULÁRIO DE EXIBIÇÃO ---
    const displayFields = {
        nome: document.getElementById("display-nome"),
        dataNascimento: document.getElementById("display-data-nascimento"),
        cpf: document.getElementById("display-cpf"),
        telefone: document.getElementById("display-telefone"),
        email: document.getElementById("display-email"),
        cep: document.getElementById("display-cep"),
        endereco: document.getElementById("display-endereco"),
        bairro: document.getElementById("display-bairro"),
        numero: document.getElementById("display-numero"),
        cidade: document.getElementById("display-cidade"),
        uf: document.getElementById("display-uf")
    };

    // --- FUNÇÕES ---

    function formatarCPF(cpf) {
    cpf = cpf.replace(/\D/g, ""); // remove tudo que não é número
    return cpf.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, "$1.$2.$3-$4");
}

    // Função para preencher o formulário com os dados do funcionário
function preencherFormulario(funcionario) {
    displayFields.nome.value = funcionario.nome;

    displayFields.dataNascimento.value = funcionario.data 
        ? funcionario.data.split('-').reverse().join('/')
        : "";

    // FORMATA ANTES DE MOSTRAR
    const cpfFormatado = formatarCPF(funcionario.cpf);
    displayFields.cpf.value = cpfFormatado;

    displayFields.telefone.value = funcionario.telefone;
    displayFields.email.value = funcionario.email;

    displayFields.cep.value = funcionario.endereco.cep;
    displayFields.endereco.value = funcionario.endereco.logradouro;
    displayFields.bairro.value = funcionario.endereco.bairro;
    displayFields.numero.value = funcionario.endereco.numero;
    displayFields.cidade.value = funcionario.endereco.cidade;
    displayFields.uf.value = funcionario.endereco.uf;
}


function carregarFuncionarioDoLocalStorage() {
  try {
    let funcionarioLS = localStorage.getItem("funcionario");

    // fallback para lista local
    if (!funcionarioLS) {
      const lista = JSON.parse(localStorage.getItem("funcionarios") || "[]");
      if (lista.length === 0) return null;
      funcionarioLS = JSON.stringify(lista[lista.length - 1]);
    }

    const funcionario = JSON.parse(funcionarioLS);

    // normaliza campos (ex.: backend pode usar nomes diferentes)
    funcionario.data = funcionario.dataNascimento || funcionario.data || funcionario.dataNascimento;
    funcionario.endereco = funcionario.endereco || {
      cep: funcionario.cep || '',
      logradouro: funcionario.endereco || funcionario.endereco || '',
      bairro: funcionario.bairro || '',
      numero: funcionario.numero || '',
      cidade: funcionario.cidade || '',
      uf: funcionario.uf || ''
    };

    return funcionario;
  } catch (err) {
    console.error("Erro ao carregar funcionário do localStorage:", err);
    return null;
  }
}


    // Função para limpar todos os campos do formulário de exibição
    function limparFormulario() {
        formExibicao.reset();
    }

    // Função principal de busca (versão melhorada que ignora formatação do CPF)
    async function buscarFuncionario() {
    const cpfBuscado = buscaInput.value;

    if (!cpfBuscado) {
        alert("Por favor, digite um CPF para realizar a busca.");
        return;
    }

    const cpfLimpo = cpfBuscado.replace(/\D/g, "");
    overlay.style.visibility = "visible";

    try {
        const response = await fetch(`http://localhost:8080/getFuncionario?cpf=${cpfLimpo}`, {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        });

        if (!response.ok) {
            throw new Error("Funcionário não encontrado");
        }

        const funcionario = await response.json();

        // 🔥 AJUSTA PARA O FORMATO QUE SUA TELA ESPERA
const funcionarioFormatado = {
    nome: funcionario.nome,
    data: funcionario.dataNascimento,
    cpf: funcionario.cpf.replace(/\D/g, "").trim(),
    telefone: funcionario.telefone,
    email: funcionario.email,
    endereco: {
        cep: funcionario.cep,
        logradouro: funcionario.endereco,   // backend manda endereço como STRING!!
        bairro: funcionario.bairro,
        numero: funcionario.numero,
        cidade: funcionario.cidade,
        uf: funcionario.uf
    }
};



        preencherFormulario(funcionarioFormatado);
        alert("Funcionário encontrado!");

    } catch (error) {
        alert("Nenhum funcionário encontrado com o CPF informado.");
        limparFormulario();
    }

    overlay.style.visibility = "hidden";
}



    // --- EVENT LISTENERS (QUEM ACIONA AS FUNÇÕES) ---

    // Adiciona o evento de clique ao botão de buscar
    buscarBtn.addEventListener("click", buscarFuncionario);

    // Permite buscar pressionando "Enter" no campo de busca
    buscaInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            buscarFuncionario();
        }
    });

    // Mantém a sua lógica original do overlay
    gerenciarBtn.addEventListener("click", () => {
        overlay.style.display = "flex"; // mostra o loader

        setTimeout(() => {
            window.location.href = "agendamento.html"; // <<< ALTERAR AQUI
        }, 600); // tempo curto pra UX melhor
    });

    // Adiciona máscara de CPF ao campo de busca para facilitar a digitação
    buscaInput.addEventListener("input", (e) => {
        let v = e.target.value.replace(/\D/g, "");
        v = v.replace(/(\d{3})(\d)/, "$1.$2");
        v = v.replace(/(\d{3})(\d)/, "$1.$2");
        v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
        e.target.value = v;
    });
});