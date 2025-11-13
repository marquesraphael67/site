// Dados dos produtos
const products = {
    inicio: [
        { id: 1, name: "Crocs Rosa", price: 299.90, category: "Feminino", image: "img/crocs rosa.webp" },
        { id: 2, name: "Crocs Mcqueen", price: 399.90, category: "unisex", image: "img/crocs mcqueen.webp" },
        { id: 3, name: "Crocs Roxo", price: 299.90, category: "feminino", image: "img/crocs roxo.webp" },
        { id: 4, name: "Bolsa de Couro", price: 159.90, category: "acessorios", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Bolsa+Couro" },
        { id: 5, name: "Blusa de Moletom", price: 89.90, category: "unisex", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Moletom" },
        { id: 6, name: "Óculos de Sol", price: 79.90, category: "acessorios", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Óculos+Sol" },
        { id: 6, name: "Adicione", price: 79.90, category: "acessorios", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Óculos+Sol" },
        { id: 6, name: "Óculos de Sol", price: 79.90, category: "acessorios", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Óculos+Sol" },
        { id: 6, name: "Óculos de Sol", price: 79.90, category: "acessorios", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Óculos+Sol" },
        { id: 6, name: "Óculos de Sol", price: 79.90, category: "acessorios", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Óculos+Sol" },
        { id: 6, name: "Óculos de Sol", price: 79.90, category: "acessorios", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Óculos+Sol" },
        { id: 6, name: "Óculos de Sol", price: 79.90, category: "acessorios", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Óculos+Sol" },
        { id: 6, name: "Óculos de Sol", price: 79.90, category: "acessorios", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Óculos+Sol" },
        { id: 6, name: "Óculos de Sol", price: 79.90, category: "acessorios", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Óculos+Sol" },
        { id: 6, name: "Óculos de Sol", price: 79.90, category: "acessorios", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Óculos+Sol" },
        { id: 6, name: "Óculos de Sol", price: 79.90, category: "acessorios", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Óculos+Sol" },
        { id: 6, name: "Óculos de Sol", price: 79.90, category: "acessorios", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Óculos+Sol" },
        { id: 6, name: "Óculos de Sol", price: 79.90, category: "acessorios", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Óculos+Sol" },
        { id: 6, name: "Óculos de Sol", price: 79.90, category: "acessorios", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Óculos+Sol" },
        { id: 6, name: "Óculos de Sol", price: 79.90, category: "acessorios", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Óculos+Sol" },
        { id: 6, name: "Óculos de Sol", price: 79.90, category: "acessorios", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Óculos+Sol" },
        { id: 6, name: "Óculos de Sol", price: 79.90, category: "acessorios", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Óculos+Sol" },
        { id: 6, name: "Óculos de Sol", price: 79.90, category: "acessorios", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Óculos+Sol" }

    ],
    masculino: [
        { id: 7, name: "Camisa Social Azul", price: 119.90, category: "masculino", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Camisa+Azul" },
        { id: 8, name: "Bermuda Tactel", price: 69.90, category: "masculino", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Bermuda+Tactel" },
        { id: 9, name: "Jaqueta Jeans", price: 159.90, category: "masculino", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Jaqueta+Jeans" },
        { id: 10, name: "Polo Básica", price: 79.90, category: "masculino", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Polo+Básica" }
    ],
    feminino: [
        { id: 11, name: "Vestido Floral", price: 139.90, category: "feminino", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Vestido+Floral" },
        { id: 12, name: "Blusa de Seda", price: 99.90, category: "feminino", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Blusa+Seda" },
        { id: 13, name: "Saia Midi", price: 89.90, category: "feminino", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Saia+Midi" },
        { id: 14, name: "Top Esportivo", price: 49.90, category: "feminino", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Top+Esportivo" }
    ],
    unisex: [
        { id: 15, name: "Moletom com Capuz", price: 129.90, category: "unisex", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Moletom+Capuz" },
        { id: 16, name: "Camiseta Estampada", price: 59.90, category: "unisex", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Camiseta+Estampada" },
        { id: 17, name: "Calça Jogger", price: 109.90, category: "unisex", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Calça+Jogger" }
    ],
    acessorios: [
        { id: 18, name: "Cinto de Couro", price: 49.90, category: "acessorios", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Cinto+Couro" },
        { id: 19, name: "Boné Aba Curva", price: 39.90, category: "acessorios", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Boné+Aba+Curva" },
        { id: 20, name: "Pulseira de Couro", price: 29.90, category: "acessorios", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Pulseira+Couro" },
        { id: 21, name: "Mochila Casual", price: 149.90, category: "acessorios", image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Mochila+Casual" }
    ]
};

// Estado do carrinho
let cart = [];

// Elementos DOM
const productsContainer = document.getElementById('products-container');
const cartIcon = document.getElementById('cart-icon');
const cartModal = document.getElementById('cart-modal');
const closeCart = document.getElementById('close-cart');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.getElementById('cart-count');
const checkoutBtn = document.getElementById('checkout-btn');
const pageTitle = document.getElementById('page-title');
const navLinks = document.querySelectorAll('nav a');

// Títulos das páginas
const pageTitles = {
    inicio: "Produtos em Destaque",
    masculino: "Moda Masculina",
    feminino: "Moda Feminina",
    unisex: "Moda Unisex",
    acessorios: "Acessórios"
};

// Carregar produtos na página
function loadProducts(category = 'inicio') {
    productsContainer.innerHTML = '';
    const categoryProducts = products[category] || products.inicio;
    
    categoryProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">R$ ${product.price.toFixed(2)}</p>
                <button class="add-to-cart" data-id="${product.id}">Adicionar ao Carrinho</button>
            </div>
        `;
        productsContainer.appendChild(productCard);
    });

    // Adicionar eventos aos botões de adicionar ao carrinho
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            addToCart(productId);
        });
    });
}

// Adicionar produto ao carrinho
function addToCart(productId) {
    // Encontrar o produto em todas as categorias
    let product = null;
    for (const category in products) {
        product = products[category].find(p => p.id === productId);
        if (product) break;
    }

    if (product) {
        // Verificar se o produto já está no carrinho
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }
        
        updateCart();
        showNotification(`${product.name} adicionado ao carrinho!`);
    }
}

// Remover produto do carrinho
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Atualizar carrinho
function updateCart() {
    // Atualizar contador
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Atualizar itens no modal
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Seu carrinho está vazio</p>';
        cartTotal.textContent = '0.00';
        return;
    }

    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h4 class="cart-item-name">${item.name}</h4>
                <p class="cart-item-price">R$ ${item.price.toFixed(2)} x ${item.quantity}</p>
                <p class="cart-item-price">Subtotal: R$ ${itemTotal.toFixed(2)}</p>
                <button class="remove-item" data-id="${item.id}">Remover</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    cartTotal.textContent = total.toFixed(2);

    // Adicionar eventos aos botões de remover
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            removeFromCart(productId);
        });
    });
}

// Mostrar notificação
function showNotification(message) {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        background-color: #cc1212;
        color: white;
        padding: 15px 20px;
        border-radius: 4px;
        z-index: 1000;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        transition: opacity 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Finalizar compra no WhatsApp
function checkout() {
    if (cart.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }

    // Montar mensagem para WhatsApp
    let message = "Olá, gostaria de fazer um pedido:\n\n";
    
    cart.forEach(item => {
        message += `- ${item.name} (Quantidade: ${item.quantity}) - R$ ${(item.price * item.quantity).toFixed(2)}\n`;
    });
    
    message += `\nTotal: R$ ${cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}`;
    message += "\n\nPor favor, confirme meu pedido!";
    
    // Codificar mensagem para URL
    const encodedMessage = encodeURIComponent(message);
    
    // Abrir WhatsApp (substitua pelo número desejado)
    const phoneNumber = "5518997042147"; // Número de exemplo
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
    
    // Limpar carrinho após finalizar compra
    cart = [];
    updateCart();
    cartModal.style.display = 'none';
}

// Inicializar página
function init() {
    // Carregar produtos iniciais
    loadProducts();
    
    // Adicionar eventos de navegação
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Atualizar navegação ativa
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Carregar produtos da categoria
            const category = link.getAttribute('data-page');
            loadProducts(category);
            
            // Atualizar título da página
            pageTitle.textContent = pageTitles[category] || "Produtos";
        });
    });
    
    // Eventos do carrinho
    cartIcon.addEventListener('click', () => {
        cartModal.style.display = 'flex';
    });
    
    closeCart.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });
    
    checkoutBtn.addEventListener('click', checkout);
    
    // Fechar modal ao clicar fora
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', init);