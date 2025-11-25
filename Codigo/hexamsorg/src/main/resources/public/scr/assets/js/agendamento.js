document.addEventListener('DOMContentLoaded', () => {

    // ======== ELEMENTOS DA TELA ========
    const spanNomeFuncionario = document.getElementById('nome-funcionario');
    const spanCpfFuncionario = document.getElementById('cpf-funcionario');
    const listaConsultasBody = document.getElementById('lista-consultas');

    const formAgendamento = document.getElementById('form-agendamento');
    const buscaClinicaInput = document.getElementById('busca-clinica');
    const resultadosClinicaDiv = document.getElementById('resultados-clinica');
    const idClinicaSelecionadaInput = document.getElementById('id-clinica-selecionada');
    const inputData = document.getElementById('input-data');
    const selectTipoExame = document.getElementById('tipo-exame');

    // ======== API BASES ========
    const API_CONSULTAS = 'http://localhost:8082/api/consultas';
    const API_FUNCIONARIOS = 'http://localhost:8082/api/funcionarios';
    const API_CLINICAS = 'http://localhost:8082/api/clinicas';

    let cpfFuncionarioLimpo = null;
    let debounceTimer;


    // ======== FIX: LOADER INFINITO AO VOLTAR ========
    window.addEventListener("pageshow", (event) => {
        if (event.persisted) {
            document.querySelector(".overlay")?.style.display = "none";
            document.querySelector(".loader")?.style.display = "none";
        }
    });


    // ======== FORMATA CPF ========
    function formatarCpf(cpf) {
        if (!cpf || cpf.length !== 11) return cpf;
        return cpf.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, "$1.$2.$3-$4");
    }


    // ======================================================
    // 1️⃣ CARREGAR FUNCIONÁRIO (via CPF enviado pela URL)
    // ======================================================
    async function carregarDadosFuncionario() {
        const params = new URLSearchParams(window.location.search);
        const cpfParam = params.get('cpf');

        if (!cpfParam) {
            alert('Erro: CPF do funcionário não encontrado.');
            window.location.href = 'adm.html';
            return;
        }

        cpfFuncionarioLimpo = cpfParam.replace(/\D/g, '');

        try {
            const response = await fetch(`${API_FUNCIONARIOS}/${cpfFuncionarioLimpo}`);

            if (!response.ok) throw new Error("Funcionário não encontrado");

            const funcionario = await response.json();

            spanNomeFuncionario.textContent = funcionario.nome;
            spanCpfFuncionario.textContent = formatarCpf(cpfFuncionarioLimpo);

            carregarConsultas();

        } catch (err) {
            console.error(err);
            spanNomeFuncionario.textContent = 'Funcionário inválido.';
            spanCpfFuncionario.textContent = formatarCpf(cpfFuncionarioLimpo);
        }
    }


    // ======================================================
    // 2️⃣ CARREGAR CONSULTAS DO FUNCIONÁRIO
    // ======================================================
    async function carregarConsultas() {
        listaConsultasBody.innerHTML =
            '<tr><td colspan="5" class="text-center">Carregando consultas...</td></tr>';

        try {
            const response = await fetch(`${API_CONSULTAS}/${cpfFuncionarioLimpo}`);

            if (!response.ok) throw new Error("Erro ao listar consultas");

            const consultas = await response.json();

            listaConsultasBody.innerHTML = '';

            if (consultas.length === 0) {
                listaConsultasBody.innerHTML =
                    '<tr><td colspan="5" class="text-center">Nenhuma consulta agendada.</td></tr>';
                return;
            }

            consultas.forEach((consulta) => {
                const dataFormatada = new Date(consulta.data)
                    .toLocaleDateString('pt-BR', { timeZone: 'UTC' });

                let acoes = "";

                if (consulta.nomeArquivoPdf) {
                    acoes = `
                        <a href="${API_CONSULTAS}/${consulta.id}/pdf"
                           class="btn btn-success btn-sm"
                           download>Download PDF</a>`;
                } else {
                    acoes = `
                        <form class="form-upload" data-id="${consulta.id}">
                            <input type="file" required accept="application/pdf"
                                   class="form-control form-control-sm">
                            <button class="btn btn-primary btn-sm mt-1 w-100">Enviar</button>
                        </form>`;
                }

                const tr = document.createElement('tr');

                tr.innerHTML = `
                    <td>${consulta.nomeClinica}</td>
                    <td>${dataFormatada}</td>
                    <td>${consulta.tipoExame}</td>
                    <td>${consulta.status}</td>
                    <td>${acoes}</td>
                `;

                listaConsultasBody.appendChild(tr);
            });

            ativarUpload();

        } catch (err) {
            console.error(err);
            listaConsultasBody.innerHTML =
                '<tr><td colspan="5" class="text-center">Erro ao carregar consultas.</td></tr>';
        }
    }


    // ======================================================
    // 3️⃣ UPLOAD DE PDF DO RESULTADO
    // ======================================================
    function ativarUpload() {
        document.querySelectorAll(".form-upload").forEach(form => {
            form.addEventListener("submit", async (e) => {
                e.preventDefault();

                const id = form.dataset.id;
                const arquivo = form.querySelector("input[type='file']").files[0];

                if (!arquivo) return alert("Selecione um PDF.");

                const fd = new FormData();
                fd.append("pdfFile", arquivo);

                try {
                    const r = await fetch(`${API_CONSULTAS}/${id}/pdf`, {
                        method: "POST",
                        body: fd
                    });

                    if (r.ok) {
                        alert("PDF enviado com sucesso!");
                        carregarConsultas();
                    } else {
                        alert("Erro ao enviar PDF.");
                    }

                } catch (err) {
                    alert("Falha de conexão.");
                    console.error(err);
                }
            });
        });
    }


    // ======================================================
    // 4️⃣ BUSCA DE CLÍNICAS (AUTOCOMPLETE)
    // ======================================================
    async function buscarClinicas(nome) {
        try {
            const response = await fetch(`${API_CLINICAS}?nome=${encodeURIComponent(nome)}`);

            if (!response.ok) throw new Error();

            const clinicas = await response.json();
            exibirResultadosClinica(clinicas);

        } catch {
            resultadosClinicaDiv.innerHTML = '<div class="list-group-item">Erro ao buscar.</div>';
        }
    }

    function exibirResultadosClinica(clinicas) {
        resultadosClinicaDiv.innerHTML = '';

        if (clinicas.length === 0) {
            resultadosClinicaDiv.innerHTML = '<div class="list-group-item">Nenhuma encontrada.</div>';
            return;
        }

        clinicas.forEach(c => {
            const item = document.createElement('a');
            item.href = "#";
            item.className = "list-group-item list-group-item-action";
            item.textContent = `${c.nome} (${c.endereco})`;

            item.onclick = (e) => {
                e.preventDefault();
                buscaClinicaInput.value = c.nome;
                idClinicaSelecionadaInput.value = c.id;
                resultadosClinicaDiv.innerHTML = "";
            };

            resultadosClinicaDiv.appendChild(item);
        });
    }

    buscaClinicaInput.addEventListener("input", () => {
        clearTimeout(debounceTimer);

        if (buscaClinicaInput.value.length < 3) {
            resultadosClinicaDiv.innerHTML = "";
            return;
        }

        debounceTimer = setTimeout(() => {
            buscarClinicas(buscaClinicaInput.value);
        }, 300);
    });


    // ======================================================
    // 5️⃣ CRIAR NOVO AGENDAMENTO (POST)
    // ======================================================
    formAgendamento.addEventListener("submit", async (e) => {
        e.preventDefault();

        const idClinica = idClinicaSelecionadaInput.value;
        const data = inputData.value;
        const tipoExame = selectTipoExame.value;

        if (!idClinica) return alert("Selecione uma clínica!");
        if (!data) return alert("Selecione uma data!");
        if (!tipoExame) return alert("Selecione o tipo de exame!");

        const novaConsulta = {
            cpfFuncionario: cpfFuncionarioLimpo,
            idClinica: parseInt(idClinica),
            data: data,
            tipoExame: tipoExame
        };

        try {
            const r = await fetch(API_CONSULTAS, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(novaConsulta)
            });

            const json = await r.json();

            if (r.ok || r.status === 201) {
                alert("Consulta agendada!");
                formAgendamento.reset();
                resultadosClinicaDiv.innerHTML = "";
                carregarConsultas();
            } else {
                alert("Erro: " + json.message);
            }

        } catch (err) {
            console.error(err);
            alert("Erro de conexão.");
        }
    });


    // ======================================================
    // 🔥 INICIO DO SCRIPT
    // ======================================================
    carregarDadosFuncionario();
});
