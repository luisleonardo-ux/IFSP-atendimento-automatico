class TermsScreen {
    constructor() {
        this.modal = document.getElementById('modalTermos');
        this.pageOverlay = document.getElementById('pageOverlay');
        this.acceptButton = document.getElementById('btnAceitar');
        this.checks = [
            document.getElementById('check1'),
            document.getElementById('check2'),
            document.getElementById('check3')
        ];
        this.init();
    }

    init() {
        this.checks.forEach(check => check.addEventListener('change', () => this.verifyCheckboxes()));
        this.modal.addEventListener('click', (event) => {
            if (event.target === this.modal) {
                this.closeTerms();
            }
        });
    }

    openTerms() {
        this.modal.classList.add('open');
    }

    closeTerms() {
        this.modal.classList.remove('open');
        this.resetCheckboxes();
    }

    resetCheckboxes() {
        this.checks.forEach(check => check.checked = false);
        this.acceptButton.disabled = true;
    }

    verifyCheckboxes() {
        const allChecked = this.checks.every(check => check.checked);
        this.acceptButton.disabled = !allChecked;
    }

    accept() {
        this.pageOverlay.style.display = 'block';
        requestAnimationFrame(() => this.pageOverlay.classList.add('fade-in'));
        setTimeout(() => {
            window.location.href = 'Menu_Screen.html';
        }, 400);
    }
}

window.TermsScreen = new TermsScreen();

function abrirTermos() {
    window.TermsScreen.openTerms();
}

function fecharTermos() {
    window.TermsScreen.closeTerms();
}

function verificarCheckboxes() {
    window.TermsScreen.verifyCheckboxes();
}

function aceitar() {
    window.TermsScreen.accept();
}
