document.addEventListener("DOMContentLoaded", () => {
    // --- 1. ANIMAÇÃO DOS CARDS AO ROLAR A PÁGINA ---
    const cards = document.querySelectorAll(".card");

    // Função que verifica a posição dos cards na tela
    function handleScroll() {
        // Define um "gatilho" na tela (a 80% da altura da janela)
        const triggerBottom = window.innerHeight * 0.8;

        cards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;

            // Se o topo do card passar do gatilho, adiciona a classe 'active'
            if (cardTop < triggerBottom) {
                card.classList.add("active");
            } else {
                card.classList.remove("active");
            }
        });
    }

    // Adiciona o evento de scroll e executa a função uma vez no início
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Verifica a posição inicial dos cards ao carregar a página

    // --- 2. FUNCIONALIDADE DA CAIXA DE CHAT ---
    const chatToggle = document.querySelector('.chat-toggle');
    const chatBox = document.querySelector('.chat-box');
    const chatButtonsFromCards = document.querySelectorAll('.card button');

    // Abre/fecha o chat pelo botão principal
    if (chatToggle && chatBox) {
        chatToggle.addEventListener('click', () => {
            chatBox.classList.toggle('active');
            chatToggle.textContent = chatBox.classList.contains('active') ? 'Fechar Suporte' : 'Abrir Suporte';
        });
    }

    // Abre o chat ao clicar nos botões dentro dos cards
    chatButtonsFromCards.forEach(button => {
        button.addEventListener('click', () => {
            if (chatBox && chatToggle) {
                chatBox.classList.add('active');
                chatToggle.textContent = 'Fechar Suporte';
            }
        });
    });

    // --- 3. ENVIO DO FORMULÁRIO DE SUPORTE PARA O WHATSAPP ---
    const chatForm = document.getElementById("chat-form");

    if (chatForm) {
        chatForm.addEventListener("submit", (event) => {
            // Previne o comportamento padrão de recarregar a página
            event.preventDefault();

            // Pega os dados do formulário
            const formData = new FormData(chatForm);
            const nome = formData.get("Nome");
            const email = formData.get("Email");
            const mensagem = formData.get("Mensagem");

            // Monta a mensagem para o WhatsApp
            const textoWhatsApp = `Olá, meu nome é ${nome}.\nMeu e-mail é: ${email}.\nGostaria de suporte com a seguinte mensagem:\n${mensagem}`;

            // Cria o link e redireciona o usuário
            const linkWhatsApp = `https://wa.me/5531993199823?text=${encodeURIComponent(textoWhatsApp)}`;
            window.open(linkWhatsApp, '_blank'); // Abre em uma nova aba
        });
    }
});