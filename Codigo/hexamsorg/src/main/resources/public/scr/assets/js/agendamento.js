document.addEventListener("DOMContentLoaded", () => {

    const listaConsultasBody = document.getElementById("lista-consultas");
    const form = document.getElementById("form-agendamento");

    // ================================
    // 1) LISTAR CONSULTAS
    // ================================
    async function carregarConsultas() {
        try {
            const res = await fetch("/getAgendamento");
            const data = await res.json();

            listaConsultasBody.innerHTML = "";

            if (!data || data.length === 0) {
                listaConsultasBody.innerHTML = `
                    <tr>
                        <td colspan="5" class="text-center">Nenhuma consulta encontrada.</td>
                    </tr>`;
                return;
            }

            data.forEach(c => {
                const tr = document.createElement("tr");

                tr.innerHTML = `
                    <td>${c.cpfFuncionario || "-"}</td>
                    <td>${c.nomeClinica || "-"}</td>
                    <td>${c.tipoExame || "-"}</td>
                    <td>${c.dataAgendada || "-"}</td>
                    <td>${c.horaAgendada || "-"}</td>
                `;

                listaConsultasBody.appendChild(tr);
            });


        } catch (e) {
            console.error("Erro ao carregar consultas:", e);
        }
    }

    carregarConsultas();

    // ================================
    // 2) ENVIAR FORMULÁRIO
    // ================================
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        // Pega valores direto do formulário
        const dados = {
            cpfFuncionario: document.getElementById("busca-funcionario").value, // pegar do campo visível
            nomeClinica: document.getElementById("clinica-selecionada").value,
            tipoExame: document.getElementById("tipo-exame").value,
            dataAgendada: document.getElementById("input-data").value,
            horaAgendada: document.getElementById("input-hora").value
        };


        // Validação básica
        if (!dados.cpfFuncionario || !dados.nomeClinica || !dados.tipoExame || !dados.dataAgendada || !dados.horaAgendada) {
            alert("Preencha todos os campos obrigatórios.");
            return;
        }

        try {
            const res = await fetch("/createAgendamento", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(dados)
            });

            if (!res.ok) {
                const erro = await res.json();
                alert("Erro ao criar agendamento:\n" + erro.message);
                return;
            }

            alert("Consulta agendada com sucesso!");
            form.reset();

            carregarConsultas(); // Atualiza tabela

        } catch (err) {
            console.error("Erro no fetch:", err);
            alert("Erro ao conectar com o servidor.");
        }
    });

});
