
document.addEventListener('DOMContentLoaded', () => {

    const elementosFormulario = {
        form: document.getElementById("form-agendamento"),
        buscaClinica: document.getElementById("busca-clinica"),
        resultadosClinica: document.getElementById("resultados-clinica"),
        idClinicaSelecionada: document.getElementById("id-clinica-selecionada"),
        inputData: document.getElementById("input-data"),
        tipoExame: document.getElementById("tipo-exame"),
        botaoSubmit: document.querySelector("#form-agendamento .botao")
    };

    console.log(elementosFormulario);

    // Monta o payload com os valores
    const dadosPayload = {
        idAgendamento: 0, // normalmente gerado pelo backend
        idFuncionario: 0, // pode vir do login ou outro campo oculto
        idClinica: elementosFormulario.idClinicaSelecionada.value,
        idExame: elementosFormulario.tipoExame.value,
        dataAgendada: elementosFormulario.inputData.value, // yyyy-MM-dd
        horaAgendada: "00:00:00", // se não tiver campo de hora
        status: "Pendente",
        resultado: ""
    };

    console.log(dadosPayload);

    fetch("http://localhost:8080/createAgendamento", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(dadosPayload)
    })
    .then(response => {
        if (!response.ok) {
            return response.text().then(text => { throw new Error(text) });
        }
        return response.json();
    })
    .then(resultado => {
        console.log("Sucesso:", resultado);
        alert("Agendamento criado com sucesso!");
        window.location.href = 'agendamentos.html';
    })
    .catch(error => {
        console.error("Falha na requisição:", error);
        alert("Erro ao conectar com o sistema: " + error.message);
    });
    
    // --- ELEMENTOS E VARIÁVEIS ---
    const spanNomeFuncionario = document.getElementById('nome-funcionario');
    const spanCpfFuncionario = document.getElementById('cpf-funcionario');
    const listaConsultasBody = document.getElementById('lista-consultas');
    
    const formAgendamento = document.getElementById('form-agendamento');
    const buscaClinicaInput = document.getElementById('busca-clinica');
    const resultadosClinicaDiv = document.getElementById('resultados-clinica');
    const idClinicaSelecionadaInput = document.getElementById('id-clinica-selecionada');
    const inputData = document.getElementById('input-data');
    const selectTipoExame = document.getElementById('tipo-exame'); // NOVO ELEMENTO
    
    const API_BASE_CONSULTAS = 'http://localhost:8082/api/consultas';
    const API_BASE_FUNCIONARIOS = 'http://localhost:8082/api/funcionarios';
    const API_BASE_CLINICAS = 'http://localhost:8082/api/clinicas';

    let cpfFuncionarioLimpo = null;
    let debounceTimer; // Para otimizar a busca de clínicas

    // --- FUNÇÕES DE UTILIDADE ---
    
    function formatarCpf(cpfLimpo) {
        if (!cpfLimpo || cpfLimpo.length !== 11) return cpfLimpo;
        return cpfLimpo.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, "$1.$2.$3-$4");
    }

    // --- CARREGAMENTO INICIAL ---

    async function carregarDadosFuncionario() {
        const params = new URLSearchParams(window.location.search);
        const cpfParam = params.get('cpf');
        
        if (!cpfParam) {
            alert('ERRO: CPF do funcionário não foi encontrado na URL.');
            window.location.href = '/adm.html';
            return;
        }

        cpfFuncionarioLimpo = cpfParam.replace(/\D/g, ''); 

        try {
            // GET /api/funcionarios/:cpf
            const response = await fetch(`${API_BASE_FUNCIONARIOS}/${cpfFuncionarioLimpo}`);

            if (response.ok) {
                const funcionario = await response.json();
                spanNomeFuncionario.textContent = funcionario.nome;
                spanCpfFuncionario.textContent = formatarCpf(cpfFuncionarioLimpo);
                
                carregarConsultas(); 
            } else {
                spanNomeFuncionario.textContent = 'Funcionário Inválido';
                spanCpfFuncionario.textContent = formatarCpf(cpfFuncionarioLimpo);
            }
        } catch (error) {
            console.error("Falha ao carregar dados do funcionário:", error);
            spanNomeFuncionario.textContent = 'Erro de Conexão.';
        }
    }

    // --- LISTAGEM DE CONSULTAS E RENDERIZAÇÃO DE PDF ---
    
    async function carregarConsultas() {
        // AJUSTADO: Colspan para 5 colunas
        listaConsultasBody.innerHTML = '<tr><td colspan="5" class="text-center">Carregando consultas...</td></tr>';
        
        try {
            // GET /api/consultas/:cpfFuncionario
            const response = await fetch(`${API_BASE_CONSULTAS}/${cpfFuncionarioLimpo}`);

            if (!response.ok) throw new Error('Falha ao buscar consultas.');
            
            const consultas = await response.json();
            listaConsultasBody.innerHTML = ''; 

            if (consultas.length === 0) {
                // AJUSTADO: Colspan para 5 colunas
                listaConsultasBody.innerHTML = '<tr><td colspan="5" class="text-center">Nenhuma consulta agendada para este funcionário.</td></tr>';
                return;
            }

            consultas.forEach(consulta => {
                let acoesHtml = '';
                // O back-end retorna a data como String "YYYY-MM-DD"
                const dataFormatada = new Date(consulta.data).toLocaleDateString('pt-BR', { timeZone: 'UTC' }); 

                if (consulta.nomeArquivoPdf) {
                    // Se há PDF, mostra link de Download (Rota 4)
                    acoesHtml = `<a href="${API_BASE_CONSULTAS}/${consulta.id}/pdf" class="btn btn-success btn-sm" download>Download PDF</a>`;
                } else {
                    // Se não há PDF, mostra formulário de Upload (Rota 3)
                    acoesHtml = `
                        <form class="form-upload-pdf" data-id="${consulta.id}">
                            <input type="file" name="pdfFile" class="form-control form-control-sm" required accept="application/pdf">
                            <button type="submit" class="btn btn-primary btn-sm mt-1 w-100">Enviar Resultado</button>
                        </form>
                    `;
                }

                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${consulta.nomeClinica || 'N/A'}</td>
                    <td>${dataFormatada}</td>
                    <td>${consulta.tipoExame || 'N/A'}</td> <td>${consulta.status}</td>
                    <td>${acoesHtml}</td>
                `;
                listaConsultasBody.appendChild(tr);
            });
            
            adicionarListenersDeUpload();
        } catch (error) {
            console.error("Falha ao carregar consultas:", error);
            // AJUSTADO: Colspan para 5 colunas
            listaConsultasBody.innerHTML = '<tr><td colspan="5" class="text-center">Erro ao carregar consultas.</td></tr>';
        }
    }

    // --- LÓGICA DE UPLOAD DE PDF ---

    function adicionarListenersDeUpload() {
        document.querySelectorAll('.form-upload-pdf').forEach(form => {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                const consultaId = e.target.dataset.id;
                const fileInput = e.target.querySelector('input[type="file"]');
                const submitButton = e.target.querySelector('button[type="submit"]');
                
                if (fileInput.files.length === 0) {
                    alert('Por favor, selecione um arquivo PDF.');
                    return;
                }

                const originalButtonText = submitButton.textContent;
                submitButton.disabled = true;
                submitButton.textContent = 'Enviando...';

                const formData = new FormData();
                formData.append('pdfFile', fileInput.files[0]);

                try {
                    // ROTA 3: POST /api/consultas/:consultaId/pdf
                    const response = await fetch(`${API_BASE_CONSULTAS}/${consultaId}/pdf`, {
                        method: 'POST',
                        body: formData // Envia o multipart/form-data
                    });

                    if (response.ok) {
                        alert('Resultado enviado com sucesso!');
                        carregarConsultas(); // Atualiza a tabela
                    } else {
                        const erro = await response.json();
                        alert(`Falha no envio do arquivo: ${erro.message || 'Erro no servidor.'}`);
                    }
                } catch (error) {
                    console.error("Erro no upload:", error);
                    alert('Ocorreu um erro de conexão ao enviar o PDF.');
                } finally {
                    submitButton.disabled = false;
                    submitButton.textContent = originalButtonText;
                }
            });
        });
    }

    // --- LÓGICA DE BUSCA DE CLÍNICAS (Autocomplete) ---

    async function buscarClinicas(nome) {
        try {
            // GET /api/clinicas?nome=:nome
            const response = await fetch(`${API_BASE_CLINICAS}?nome=${encodeURIComponent(nome)}`);

            if (!response.ok) throw new Error('Erro na busca de clínicas.');
            
            const clinicas = await response.json();
            exibirResultadosClinica(clinicas);
        } catch (error) {
            console.error("Erro ao buscar clínicas:", error);
            resultadosClinicaDiv.innerHTML = '<div class="list-group-item">Erro ao buscar.</div>';
        }
    }

    function exibirResultadosClinica(clinicas) {
        resultadosClinicaDiv.innerHTML = '';
        if (clinicas.length === 0) {
            resultadosClinicaDiv.innerHTML = '<div class="list-group-item">Nenhuma clínica encontrada.</div>';
            return;
        }

        clinicas.forEach(clinica => {
            const item = document.createElement('a');
            item.href = '#';
            item.className = 'list-group-item list-group-item-action';
            item.textContent = `${clinica.nome} (${clinica.endereco || 'Endereço não disponível'})`;
            
            item.addEventListener('click', (e) => {
                e.preventDefault();
                buscaClinicaInput.value = clinica.nome;
                idClinicaSelecionadaInput.value = clinica.id; // Define o ID para o POST
                resultadosClinicaDiv.innerHTML = '';
            });
            resultadosClinicaDiv.appendChild(item);
        });
    }

    buscaClinicaInput.addEventListener('input', () => {
        clearTimeout(debounceTimer);
        const termoBusca = buscaClinicaInput.value;

        if (termoBusca.length < 3) {
            resultadosClinicaDiv.innerHTML = '';
            return;
        }

        debounceTimer = setTimeout(() => {
            buscarClinicas(termoBusca);
        }, 300);
    });

    // --- AGENDAR NOVA CONSULTA (POST) ---

    formAgendamento.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const idClinica = idClinicaSelecionadaInput.value;
        const data = inputData.value; // YYYY-MM-DD
        const tipoExame = selectTipoExame.value; // NOVO CAMPO
        
        if (!idClinica) {
            alert('Por favor, pesquise e selecione uma clínica da lista.');
            return;
        }
        if (!data) {
            alert('Por favor, selecione uma data para o agendamento.');
            return;
        }
        if (!tipoExame) {
            alert('Por favor, selecione o tipo de exame.');
            return;
        }

        const novaConsulta = {
            cpfFuncionario: cpfFuncionarioLimpo,
            idClinica: parseInt(idClinica),
            data: data,
            tipoExame: tipoExame // NOVO CAMPO ADICIONADO AO PAYLOAD
        };
        
        try {
            // ROTA 1: POST /api/consultas
            const response = await fetch(API_BASE_CONSULTAS, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(novaConsulta)
            });

            const respostaJson = await response.json();

            if (response.ok || response.status === 201) {
                alert('Consulta agendada com sucesso!');
                carregarConsultas(); // Atualiza a lista
                formAgendamento.reset();
                idClinicaSelecionadaInput.value = '';
                resultadosClinicaDiv.innerHTML = '';
            } else {
                alert(`Ocorreu um erro ao agendar a consulta: ${respostaJson.message || 'Erro desconhecido.'}`);
            }
        } catch (error) {
            console.error("Erro ao agendar:", error);
            alert(`Ocorreu um erro de conexão ao agendar.`);
        }
    });

    // --- INICIALIZAÇÃO ---
    carregarDadosFuncionario();
});