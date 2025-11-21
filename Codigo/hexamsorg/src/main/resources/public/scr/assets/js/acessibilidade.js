document.addEventListener('DOMContentLoaded', () => {
    const accessibilitySettings = JSON.parse(localStorage.getItem('accessibilitySettings')) || {
        contrasteAlto: false,
        aumentoDeFonte: false
    };

    function aplicarAcessibilidade() {
        const body = document.body;
        if (accessibilitySettings.contrasteAlto) {
            body.classList.add('contraste-alto');
        } else {
            body.classList.remove('contraste-alto');
        }

        if (accessibilitySettings.aumentoDeFonte) {
            body.classList.add('fonte-aumentada');
        } else {
            body.classList.remove('fonte-aumentada');
        }
    }

    function toggleAccessibility() {
        accessibilitySettings.contrasteAlto = !accessibilitySettings.contrasteAlto;
        accessibilitySettings.aumentoDeFonte = !accessibilitySettings.aumentoDeFonte;
        localStorage.setItem('accessibilitySettings', JSON.stringify(accessibilitySettings));
        aplicarAcessibilidade();
    }

    const accessibilityButton = document.querySelector('.floating-button');
    if (accessibilityButton) {
        accessibilityButton.addEventListener('click', toggleAccessibility);
    }

    aplicarAcessibilidade();
});