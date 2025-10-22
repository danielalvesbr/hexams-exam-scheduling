# Artefatos do projeto

Este diretório mantém os artefatos do projeto. 


Liste os artefatos produzidos, com suas localizações e descrição do conteúdo.

Por exemplo, pode-se criar um diretório "atas", que seria descrito da seguinte forma:
* `/atas`
	* **Ata_xx_ago_2020.docx**: Ata de reunião do dia xx de agosto de 2020.

Pode-se também criar um diretório "canvas", que seria descrito da seguinte forma:
* `/canvas`
	* **BusinessModelCanvas.pdf**: Canvas do modelo de negócios.

Assim, sucessivamente para outros artefatos como `processos` e `DER`, etc.

SUGESTÃO DANIEL:

🧠 /canvas

BusinessModelCanvas.pdf — Canvas do modelo de negócios do projeto HexamsOrg.

LeanCanvas.pdf — Canvas enxuto descrevendo a proposta de valor e segmentos de clientes.

🧾 /processos

Fluxograma_ProcessosRH.pdf — Mapeamento do processo de agendamento e controle de exames periódicos no RH.

Diagrama_CasosDeUso.pdf — Representação dos principais casos de uso do sistema.

🗄️ /der

DER_HexamsOrg.pdf — Diagrama Entidade-Relacionamento do banco de dados PostgreSQL.

ModeloLógico_HexamsOrg.sql — Script SQL correspondente ao modelo lógico do banco.
----------------------------------------------------------------------------------------------------------
Entidades → coisas que existem no sistema e precisam ser armazenadas no banco de dados (ex.: Funcionário, Exame, Clínica, Usuário, Agendamento).

Relacionamentos → como essas entidades se conectam (ex.: Funcionário faz Agendamento, Agendamento é realizado em Clínica).

Atributos → informações que cada entidade guarda (ex.: nome, CPF, data do exame).
----------------------------------------------------------------------------------------------------------

💻 /prototipos

Protótipo_Telas_Figma.pdf — Protótipo de interface desenvolvido no Figma para as principais telas do sistema.

⚙️ /documentacao_tecnica

Arquitetura_Sistema.pdf — Descrição da arquitetura do sistema (front-end, back-end e banco).

Manual_Instalacao_Backend.pdf — Instruções para rodar o servidor Java/Spark com Docker.