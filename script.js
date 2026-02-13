// ===== КОРЗИНА (глобальный объект) =====
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Обновление счетчика в шапке
function updateCartCount() {
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    const countElement = document.getElementById('cart-count');
    if (countElement) {
        countElement.textContent = total;
    }
}

// Добавление товара в корзину
function addToCart(productId, productName, price, image) {
    const existing = cart.find(item => item.id === productId);
    
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: price,
            image: image,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${productName} добавлен в корзину!`);
}

// Удаление из корзины
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    return cart;
}

// Обновление количества
function updateQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        if (item.quantity < 1) {
            cart = cart.filter(item => item.id !== productId);
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
    }
    return cart;
}

// Уведомление
function showNotification(message) {
    let notification = document.getElementById('notification');
    if (!notification) {
        notification = document.createElement('div');
        notification.id = 'notification';
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #4CAF50;
            color: white;
            padding: 15px 25px;
            border-radius: 5px;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            max-width: 300px;
        `;
        document.body.appendChild(notification);
    }
    
    notification.textContent = message;
    notification.style.opacity = '1';
    
    setTimeout(() => {
        notification.style.opacity = '0';
    }, 3000);
}

// ===== ДОПОЛНИТЕЛЬНЫЕ ФУНКЦИИ =====
// Форматирование цены
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';
}

// Расчет общей суммы корзины
function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Проверка, есть ли товар в корзине
function isInCart(productId) {
    return cart.some(item => item.id === productId);
}

// ===== ИНИЦИАЛИЗАЦИЯ =====
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    
    // Обработчики для кнопок "В корзину"
    document.querySelectorAll('.add-to-cart:not(.disabled)').forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.product-card');
            if (!card) return;
            
            const productId = card.dataset.id;
            const productName = card.querySelector('.product-title')?.textContent || 'Товар';
            const priceText = card.querySelector('.product-price')?.textContent || '0';
            const price = parseInt(priceText.replace(/\D/g, ''));
            const image = card.querySelector('.product-image')?.src || '';
            
            addToCart(productId, productName, price, image);
        });
    });
    
    // Имитация рейтинга (только для элементов без данных)
    document.querySelectorAll('.product-rating:empty').forEach(rating => {
        const randomRating = (Math.random() * 1.5 + 3.5).toFixed(1);
        rating.textContent = `★ ${randomRating}`;
    });
});

// Экспорт функций для использования в других файлах
if (typeof module !== 'undefined') {
    module.exports = {
        cart,
        updateCartCount,
        addToCart,
        removeFromCart,
        updateQuantity,
        getCartTotal,
        isInCart
    };
}