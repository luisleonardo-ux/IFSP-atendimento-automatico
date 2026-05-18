class Cart {
    constructor() {
        this.items = {};
        this.total = 0;
    }

    addItem(name, price) {
        if (this.items[name]) {
            this.items[name].quantity += 1;
        } else {
            this.items[name] = { price, quantity: 1 };
        }
        this.total += price;
    }

    removeItem(name) {
        const item = this.items[name];
        if (!item) return;

        item.quantity -= 1;
        this.total -= item.price;

        if (item.quantity <= 0) {
            delete this.items[name];
        }
    }

    clear() {
        this.items = {};
        this.total = 0;
    }
}

class MenuScreen {
    constructor() {
        this.cart = new Cart();
        this.paymentScreen = document.getElementById('paymentScreen');
        this.cartItems = document.getElementById('cart-items');
        this.totalDisplay = document.getElementById('total');
        this.paymentItems = document.getElementById('paymentItems');
        this.paymentTotal = document.getElementById('paymentTotal');
        this.pixQrSection = document.getElementById('pix-qr');
        this.qrImage = document.getElementById('qr-image');
        this.initCategoryTabs();
        this.updateCart();
    }

    initCategoryTabs() {
        document.querySelectorAll('.category-tab').forEach(tab => {
            tab.addEventListener('click', () => this.filterCategory(tab.dataset.category));
        });
    }

    filterCategory(categoryName) {
        document.querySelectorAll('.category-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.category === categoryName);
        });

        document.querySelectorAll('.category').forEach(category => {
            category.classList.toggle('active-category', category.dataset.category === categoryName);
        });

        const selectedCategory = document.querySelector(`[data-category="${categoryName}"]`);
        if (selectedCategory) {
            setTimeout(() => selectedCategory.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
        }
    }

    addItem(name, price) {
        this.cart.addItem(name, price);
        this.updateCart();
    }

    removeItem(name) {
        this.cart.removeItem(name);
        this.updateCart();
    }

    updateCart() {
        this.cartItems.innerHTML = '';

        Object.keys(this.cart.items).forEach(name => {
            const item = this.cart.items[name];
            const div = document.createElement('div');
            div.classList.add('cart-item');

            const infoDiv = document.createElement('div');
            infoDiv.classList.add('cart-item-info');

            const nameDiv = document.createElement('div');
            nameDiv.classList.add('cart-item-name');
            nameDiv.textContent = name;

            const priceDiv = document.createElement('div');
            priceDiv.classList.add('cart-item-price');
            priceDiv.textContent = `R$ ${item.price.toFixed(2)}`;

            infoDiv.append(nameDiv, priceDiv);

            const controlsDiv = document.createElement('div');
            controlsDiv.classList.add('cart-item-controls');

            const quantitySpan = document.createElement('span');
            quantitySpan.classList.add('quantity-display');
            quantitySpan.textContent = `x${item.quantity}`;

            const removeBtn = document.createElement('button');
            removeBtn.classList.add('remove-btn');
            removeBtn.textContent = '−';
            removeBtn.addEventListener('click', () => this.removeItem(name));

            controlsDiv.append(quantitySpan, removeBtn);
            div.append(infoDiv, controlsDiv);
            this.cartItems.appendChild(div);
        });

        this.totalDisplay.textContent = this.cart.total.toFixed(2);
    }

    clearCart() {
        this.cart.clear();
        this.updateCart();
    }

    showPayment() {
        if (Object.keys(this.cart.items).length === 0) {
            alert('Adicione itens ao carrinho antes de confirmar!');
            return;
        }

        this.paymentItems.innerHTML = '';

        Object.keys(this.cart.items).forEach(name => {
            const item = this.cart.items[name];
            const div = document.createElement('div');
            div.classList.add('payment-item');

            const nameDiv = document.createElement('div');
            nameDiv.classList.add('payment-item-name');
            nameDiv.textContent = name;

            const qtyDiv = document.createElement('div');
            qtyDiv.classList.add('payment-item-qty');
            qtyDiv.textContent = `x${item.quantity}`;

            const priceDiv = document.createElement('div');
            priceDiv.classList.add('payment-item-price');
            priceDiv.textContent = `R$ ${(item.price * item.quantity).toFixed(2)}`;

            div.append(nameDiv, qtyDiv, priceDiv);
            this.paymentItems.appendChild(div);
        });

        this.paymentTotal.textContent = this.cart.total.toFixed(2);
        this.paymentScreen.style.display = 'flex';
    }

    backToCart() {
        this.paymentScreen.style.display = 'none';
        this.pixQrSection.style.display = 'none';
    }

    processPayment() {
        alert(`✅ Pedido confirmado com sucesso!\n\nTotal: R$ ${this.cart.total.toFixed(2)}\n\nObrigado pela compra!`);
        this.cart.clear();
        this.updateCart();
        this.backToCart();
    }

    selectPayment(method) {
        if (method === 'pix') {
            const pixData = '00020101021126580014BR.GOV.BCB.PIX0136123e4567-e12b-12d1-a456-4266141740005204000053039865405' + this.cart.total.toFixed(2).replace('.', '') + '5802BR5913Burger King6009SAO PAULO62190515ID1234567890123456304';
            const qrUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=' + encodeURIComponent(pixData);
            this.qrImage.src = qrUrl;
            this.pixQrSection.style.display = 'block';
        } else {
            this.processPayment();
        }
    }

    confirmPixPayment() {
        this.processPayment();
    }
}

window.MenuScreen = new MenuScreen();

function filterCategory(categoryName) {
    window.MenuScreen.filterCategory(categoryName);
}

function addItem(name, price) {
    window.MenuScreen.addItem(name, price);
}

function removeItem(name) {
    window.MenuScreen.removeItem(name);
}

function showPayment() {
    window.MenuScreen.showPayment();
}

function clearCart() {
    window.MenuScreen.clearCart();
}

function backToCart() {
    window.MenuScreen.backToCart();
}

function selectPayment(method) {
    window.MenuScreen.selectPayment(method);
}

function confirmPixPayment() {
    window.MenuScreen.confirmPixPayment();
}
