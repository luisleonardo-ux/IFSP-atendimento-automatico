class WelcomeScreen {
    constructor() {
        this.overlay = document.getElementById('overlay');
        this.init();
    }

    init() {
        const startButton = document.getElementById('startButton');
        if (startButton) {
            startButton.addEventListener('click', () => this.goToTerms());
        }
    }

    goToTerms() {
        this.overlay.style.display = 'block';
        requestAnimationFrame(() => this.overlay.classList.add('fade-in'));
        setTimeout(() => {
            window.location.href = 'Terms_Screen.html';
        }, 400);
    }
}

window.WelcomeScreen = new WelcomeScreen();
