const cartButton = document.getElementById('openCartButton');
const cartPanel = document.getElementById('cartPanel');
const closeCart = document.getElementById('closeCart');
const buyButton = document.getElementById('buyButton');
const tiaraAddToCartButton = document.getElementById('tiaraAddToCartButton');
const miniJewelryAddToCartButton = document.getElementById('miniJewelryAddToCartButton');
const cartItems = document.getElementById('cartItems');
const checkoutButton = document.querySelector('.cart-checkout-btn');
const openLoginButton = document.getElementById('openLoginButton');
const closeLoginModalButton = document.getElementById('closeLoginModal');
const loginModal = document.getElementById('loginModal');
const loginForm = document.getElementById('loginForm');
const loginTabs = document.querySelectorAll('.login-tab');
const registerNameGroup = document.getElementById('registerNameGroup');
const registerConfirmGroup = document.getElementById('registerConfirmGroup');
const registerAddressGroup = document.getElementById('registerAddressGroup');
const googleLoginButton = document.getElementById('googleLoginButton');
const logoutButton = document.getElementById('logoutButton');
const userBadge = document.getElementById('userBadge');
const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
const productCards = document.querySelectorAll('.product-card');
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const heroPrev = document.getElementById('heroPrev');
const heroNext = document.getElementById('heroNext');
const heroDots = document.querySelectorAll('.hero-dot');
const categoryButtons = document.querySelectorAll('.category-card');
const selectedCategory = document.getElementById('selectedCategory');
const selectedCategoryText = document.getElementById('selectedCategoryText');
const categoryProducts = document.getElementById('categoryProducts');

const categoryContent = {
    Rosto: {
        text: 'Base, corretivo e blush para um acabamento impecável.',
        products: [
            ['Base Velvet', 'Acabamento suave e longa duração.'],
            ['Corretivo Soft', 'Mais cobertura sem pesar.'],
            ['Blush Rose', 'Cor delicada e natural.']
        ]
    },
    Lábios: {
        text: 'Gloss, batom e hidratação para um resultado brilhante.',
        products: [
            ['Honey Gloss', 'Brilho intenso e sensação leve.'],
            ['Batom Matte', 'Acabamento sofisticado e confortável.'],
            ['Lip Oil', 'Hidratação com brilho delicado.']
        ]
    },
    Olhos: {
        text: 'Máscara, sombra e delineador para destacar o olhar.',
        products: [
            ['Mascara Lift', 'Volume e curvatura impecáveis.'],
            ['Sombra Nude', 'Tom suave para qualquer ocasião.'],
            ['Delineador Precision', 'Traço fino e preciso.']
        ]
    },
    Skincare: {
        text: 'Cuidados e hidratação para uma rotina mais leve.',
        products: [
            ['Hidratante Daily', 'Hidratação intensa e refrescante.'],
            ['Sérum Glow', 'Brilho saudável para a pele.'],
            ['Cleanser Calm', 'Limpeza suave e equilibrada.']
        ]
    }
};

function updateLoginUI() {
    const user = JSON.parse(localStorage.getItem('belezareal_user') || 'null');

    if (user) {
        const name = user.name || user.email.split('@')[0];
        if (userBadge) {
            userBadge.textContent = `Olá, ${name}`;
            userBadge.classList.remove('hidden');
        }
        if (openLoginButton) openLoginButton.classList.add('hidden');
        if (logoutButton) logoutButton.classList.remove('hidden');
    } else {
        if (userBadge) userBadge.classList.add('hidden');
        if (openLoginButton) openLoginButton.classList.remove('hidden');
        if (logoutButton) logoutButton.classList.add('hidden');
    }
}

function openLogin() {
    if (loginModal) {
        loginModal.classList.remove('hidden');
        loginModal.setAttribute('aria-hidden', 'false');
    }
}

function closeLogin() {
    if (loginModal) {
        loginModal.classList.add('hidden');
        loginModal.setAttribute('aria-hidden', 'true');
    }
}

function setAuthMode(mode) {
    if (!loginForm) return;

    const isRegister = mode === 'register';
    loginForm.dataset.authMode = mode;

    if (registerNameGroup) {
        registerNameGroup.classList.toggle('hidden', !isRegister);
    }

    if (registerConfirmGroup) {
        registerConfirmGroup.classList.toggle('hidden', !isRegister);
    }

    if (registerAddressGroup) {
        registerAddressGroup.classList.toggle('hidden', !isRegister);
    }

    const submitButton = document.querySelector('.login-submit');
    if (submitButton) {
        submitButton.textContent = isRegister ? 'Criar conta' : 'Entrar';
    }

    loginTabs.forEach((tab) => {
        const isActive = tab.dataset.authMode === mode;
        tab.classList.toggle('active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
    });
}

function parsePrice(value) {
    return Number(String(value).replace(',', '.').replace(/[^\d.-]/g, '')) || 0;
}

function formatPrice(value) {
    return Number(value).toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function getProductFromCard(card) {
    const name = card.querySelector('h3')?.textContent.trim() || 'Produto';
    const description = card.querySelector('.product-content p')?.textContent.trim() || '';
    const priceText = card.querySelector('.product-bottom span')?.textContent.trim() || 'R$ 0,00';
    const image = card.querySelector('img')?.src || 'honey.png';
    const badge = card.querySelector('.product-badge')?.textContent.trim() || 'Produto';

    return {
        name,
        description,
        price: priceText,
        image,
        badge
    };
}

function saveCartToStorage() {
    if (!cartItems) return;

    const items = [...cartItems.querySelectorAll('.cart-item')].map((item) => ({
        name: item.querySelector('strong')?.textContent.trim() || 'Produto',
        price: item.dataset.price || '0',
        quantity: Number(item.querySelector('.cart-quantity')?.value || 1),
        payment: item.querySelector('.cart-payment')?.value || 'Pix'
    }));

    localStorage.setItem('belezareal_cart', JSON.stringify(items));
}

function openCart() {
    if (cartPanel) cartPanel.classList.add('open');
}

function closeCartPanel() {
    cartPanel.classList.remove('open');
}

function updateCartItemTotal(item) {
    const unitPrice = parsePrice(item.dataset.price || '0');
    const quantity = Number(item.querySelector('.cart-quantity')?.value || 1);
    const totalElement = item.querySelector('.cart-item-total');

    if (totalElement) {
        totalElement.textContent = `Total: R$ ${formatPrice(unitPrice * quantity)}`;
    }
}

function updateCartSummary() {
    if (!cartItems) return;

    const items = cartItems.querySelectorAll('.cart-item');
    let subtotal = 0;
    let totalItems = 0;

    items.forEach((item) => {
        const quantity = Number(item.querySelector('.cart-quantity')?.value || 1);
        const unitPrice = parsePrice(item.dataset.price || '0');
        subtotal += unitPrice * quantity;
        totalItems += quantity;
        updateCartItemTotal(item);
    });

    const countElement = document.getElementById('cartCount');
    const subtotalElement = document.getElementById('cartSubtotal');

    if (countElement) countElement.textContent = totalItems;
    if (subtotalElement) subtotalElement.textContent = `R$ ${formatPrice(subtotal)}`;
    if (checkoutButton) {
        checkoutButton.classList.toggle('disabled', items.length === 0);
        checkoutButton.setAttribute('aria-disabled', items.length === 0 ? 'true' : 'false');
    }
}

function addProductToCart(name, price) {
    if (!cartItems) return;

    if (cartItems.querySelector('.empty-cart')) {
        cartItems.innerHTML = '';
    }

    const numericPrice = parsePrice(price);

    cartItems.insertAdjacentHTML('beforeend', `
        <div class="cart-item" data-price="${numericPrice.toFixed(2)}">
            <strong>${name}</strong>
            <p>R$ ${formatPrice(numericPrice)}</p>
            <label class="cart-field">
                Quantidade
                <select class="cart-quantity">
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                </select>
            </label>
            <label class="cart-field">
                Pagamento
                <select class="cart-payment">
                    <option value="Pix">Pix</option>
                    <option value="Cartão">Cartão</option>
                    <option value="Retirada na loja">Retirada na loja</option>
                </select>
            </label>
            <div class="cart-item-total">Total: R$ ${formatPrice(numericPrice)}</div>
            <button class="remove-item">Remover</button>
        </div>
    `);

    openCart();
    updateCartSummary();
    saveCartToStorage();
}

function searchProducts(query) {
    const normalizedQuery = query.trim().toLowerCase();
    const resultsInfo = document.getElementById('searchResultsInfo');
    let visibleCount = 0;

    productCards.forEach((card) => {
        const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
        const description = card.querySelector('.product-content p')?.textContent.toLowerCase() || '';
        const match = title.includes(normalizedQuery) || description.includes(normalizedQuery);

        card.style.display = normalizedQuery && !match ? 'none' : '';
        if (card.style.display !== 'none') visibleCount += 1;
    });

    if (resultsInfo) {
        if (!normalizedQuery) {
            resultsInfo.textContent = 'Busque por produtos usando nome ou descrição.';
        } else if (visibleCount === 0) {
            resultsInfo.textContent = `Nenhum produto encontrado para "${query}".`;
        } else {
            resultsInfo.textContent = `${visibleCount} produto(s) encontrados para "${query}".`;
        }
    }
}

searchForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    searchProducts(searchInput?.value || '');
});

searchInput?.addEventListener('input', () => {
    searchProducts(searchInput.value || '');
});

function renderCheckoutProduct() {
    const checkoutList = document.getElementById('checkoutItems');
    const storedCart = JSON.parse(localStorage.getItem('belezareal_cart') || '[]');

    if (checkoutList) {
        if (!storedCart.length) {
            checkoutList.innerHTML = `
                <div class="empty-cart">
                    <strong>Seu carrinho está vazio</strong>
                    <p>Adicione itens antes de finalizar a compra.</p>
                </div>
            `;
            return;
        }

        checkoutList.innerHTML = storedCart.map((item) => `
            <article class="checkout-item-card">
                <div class="checkout-item-head">
                    <span class="checkout-badge">Produto</span>
                    <strong>${item.name}</strong>
                </div>
                <div class="checkout-item-meta">
                    <span>Quantidade: ${item.quantity}</span>
                    <span>Pagamento: ${item.payment}</span>
                </div>
                <div class="checkout-item-total">R$ ${formatPrice(parsePrice(item.price) * item.quantity)}</div>
            </article>
        `).join('');

        const totals = storedCart.reduce((sum, item) => sum + parsePrice(item.price) * item.quantity, 0);
        const checkoutTotal = document.getElementById('checkoutTotal');
        if (checkoutTotal) checkoutTotal.textContent = `R$ ${formatPrice(totals)}`;
        return;
    }

    const checkoutProduct = document.querySelector('.checkout-product');
    const checkoutImage = document.querySelector('.checkout-image');
    const checkoutBadge = document.querySelector('.checkout-badge');
    const checkoutTitle = document.querySelector('.checkout-product h1');
    const checkoutDescription = document.querySelector('.checkout-product p');
    const checkoutTotal = document.querySelector('.checkout-meta strong');
    const quantitySelect = document.getElementById('quantitySelect');

    if (!checkoutProduct || !checkoutImage || !checkoutBadge || !checkoutTitle || !checkoutDescription || !checkoutTotal) {
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const productName = params.get('product') || 'Honey Gloss';
    const priceText = params.get('price') || 'R$ 23,90';
    const description = params.get('description') || 'Gloss labial nude caramelo com brilho intenso e fórmula confortável para um acabamento sofisticado.';
    const badge = params.get('badge') || 'Hype';
    const image = params.get('image') || 'honey.png';

    checkoutImage.src = image;
    checkoutBadge.textContent = badge;
    checkoutTitle.textContent = productName;
    checkoutDescription.textContent = description;

    const updateTotal = () => {
        const quantity = Number(quantitySelect?.value || 1);
        const unitPrice = parsePrice(priceText);
        checkoutTotal.textContent = `R$ ${formatPrice(unitPrice * quantity)}`;
    };

    quantitySelect?.addEventListener('change', updateTotal);
    updateTotal();
}

let heroIndex = 0;

function updateHeroSlide(index) {
    const slides = document.querySelectorAll('.hero-slide');
    const normalizedIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, idx) => {
        slide.classList.toggle('active', idx === normalizedIndex);
    });

    heroDots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === normalizedIndex);
    });

    heroIndex = normalizedIndex;
}

heroPrev?.addEventListener('click', () => {
    updateHeroSlide(heroIndex - 1);
});

heroNext?.addEventListener('click', () => {
    updateHeroSlide(heroIndex + 1);
});

heroDots.forEach((dot) => {
    dot.addEventListener('click', () => {
        const target = Number(dot.dataset.slide);
        if (!Number.isNaN(target)) {
            updateHeroSlide(target);
        }
    });
});

setInterval(() => {
    updateHeroSlide(heroIndex + 1);
}, 7000);

function renderCategory(category) {
    const content = categoryContent[category];
    if (!content) return;

    if (selectedCategory && selectedCategoryText && categoryProducts) {
        selectedCategory.textContent = category;
        selectedCategoryText.textContent = content.text;

        categoryProducts.innerHTML = content.products.map(([name, description]) => {
            const imageMarkup = name === 'Honey Gloss'
                ? '<img src="honey.png" alt="Honey Gloss" class="preview-product-image" />'
                : '';

            return `
                <article class="preview-product">
                    ${imageMarkup}
                    <h4>${name}</h4>
                    <p>${description}</p>
                </article>
            `;
        }).join('');
    }
}

cartButton?.addEventListener('click', openCart);
closeCart?.addEventListener('click', closeCartPanel);

buyButton?.addEventListener('click', () => {
    addProductToCart('Gloss LipHoney', '23,90');
});

tiaraAddToCartButton?.addEventListener('click', () => {
    addProductToCart('Tiara para maquiar', '19,99');
});

miniJewelryAddToCartButton?.addEventListener('click', () => {
    addProductToCart('Mini porta joias', '29,90');
});

checkoutButton?.addEventListener('click', (event) => {
    if (checkoutButton.classList.contains('disabled')) {
        event.preventDefault();
        return;
    }

    saveCartToStorage();
    window.location.href = 'index2.html';
});

addToCartButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
        event.stopPropagation();
        const card = button.closest('.product-card');
        const product = card ? getProductFromCard(card) : {
            name: button.dataset.name || 'Produto',
            description: 'Produto selecionado.',
            price: button.dataset.price || 'R$ 0,00',
            image: 'honey.png',
            badge: 'Produto'
        };

        addProductToCart(product.name, product.price);
    });
});

productCards.forEach((card) => {
    card.addEventListener('click', (event) => {
        if (event.target.closest('.add-to-cart-btn')) return;

        const wasOpen = card.classList.contains('open');
        productCards.forEach((item) => item.classList.remove('open'));

        if (!wasOpen) {
            card.classList.add('open');
        }
    });
});

categoryButtons.forEach((button) => {
    button.addEventListener('click', () => {
        categoryButtons.forEach((item) => item.classList.remove('active'));
        button.classList.add('active');
        renderCategory(button.dataset.category);
    });
});

if (categoryButtons.length) {
    renderCategory('Rosto');
}

if (cartItems) {
    cartItems.addEventListener('click', (event) => {
        const removeButton = event.target.closest('.remove-item');

        if (removeButton) {
            removeButton.closest('.cart-item')?.remove();

            if (!cartItems.querySelector('.cart-item')) {
                cartItems.innerHTML = `
                    <div class="empty-cart">
                        <strong>Seu carrinho está vazio</strong>
                        <p>Adicione produtos e personalize sua compra aqui.</p>
                    </div>
                `;
            }

            updateCartSummary();
            saveCartToStorage();
        }
    });

    cartItems.addEventListener('change', (event) => {
        if (event.target.matches('.cart-quantity, .cart-payment')) {
            const item = event.target.closest('.cart-item');
            if (item) {
                updateCartItemTotal(item);
                updateCartSummary();
                saveCartToStorage();
            }
        }
    });
}

const deliveryRadios = document.querySelectorAll('input[name="deliveryMode"]');
const deliveryFields = document.getElementById('deliveryFields');
const pickupFields = document.getElementById('pickupFields');

function toggleDeliveryMode() {
    const selectedMode = document.querySelector('input[name="deliveryMode"]:checked')?.value || 'delivery';

    if (deliveryFields) {
        deliveryFields.classList.toggle('hidden', selectedMode !== 'delivery');
    }

    if (pickupFields) {
        pickupFields.classList.toggle('hidden', selectedMode !== 'pickup');
    }
}

deliveryRadios.forEach((radio) => {
    radio.addEventListener('change', toggleDeliveryMode);
});

toggleDeliveryMode();

openLoginButton?.addEventListener('click', openLogin);
closeLoginModalButton?.addEventListener('click', closeLogin);
loginModal?.addEventListener('click', (event) => {
    if (event.target.dataset.closeLogin === 'true') {
        closeLogin();
    }
});

loginForm?.addEventListener('submit', (event) => {
    event.preventDefault();

    const emailInput = document.getElementById('loginEmail');
    const passwordInput = document.getElementById('loginPassword');
    const registerNameInput = document.getElementById('registerName');
    const passwordConfirmInput = document.getElementById('loginPasswordConfirm');
    const registerAddressInput = document.getElementById('registerAddress');

    if (!emailInput || !passwordInput) return;

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    const authMode = loginForm.dataset.authMode || 'login';

    if (!email || !password) {
        return;
    }

    if (authMode === 'register') {
        const name = registerNameInput?.value.trim() || '';
        const confirmPassword = passwordConfirmInput?.value.trim() || '';
        const address = registerAddressInput?.value.trim() || '';

        if (!name || !confirmPassword || !address || password !== confirmPassword) {
            return;
        }

        const user = {
            email,
            name,
            password,
            address
        };

        localStorage.setItem('belezareal_user', JSON.stringify(user));
    } else {
        const user = {
            email,
            name: email.split('@')[0].replace(/[._-]/g, ' '),
            password,
            address: 'Endereço não informado'
        };

        localStorage.setItem('belezareal_user', JSON.stringify(user));
    }

    closeLogin();
    updateLoginUI();
    loginForm.reset();
    setAuthMode('login');
});

loginTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        setAuthMode(tab.dataset.authMode || 'login');
    });
});

function loginWithGoogle() {
    window.location.href = '/auth/google';
}

googleLoginButton?.addEventListener('click', loginWithGoogle);

logoutButton?.addEventListener('click', () => {
    localStorage.removeItem('belezareal_user');
    updateLoginUI();
});

updateLoginUI();

if (document.querySelector('.profile-social')) {
    const followButton = document.getElementById('followButton');
    const followersCount = document.getElementById('followersCount');
    const messageButton = document.getElementById('messageButton');
    const socialTabs = document.querySelectorAll('.profile-social-nav-link');
    const toast = document.getElementById('socialToast');
    const likeButtons = document.querySelectorAll('.profile-social-like-button');
    const socialLinks = document.querySelectorAll('.social-link');
    const socialLinkDetails = document.getElementById('socialLinkDetails');
    const socialLinkTitle = document.getElementById('socialLinkTitle');
    const socialLinkDescription = document.getElementById('socialLinkDescription');
    const socialLinkBadge = document.getElementById('socialLinkBadge');
    const closeSocialLinkDetails = document.getElementById('closeSocialLinkDetails');
    const productCycle = [
        { title: 'Honey Gloss', image: 'honey.png', text: 'Brilho intenso, pele hidratada e autoestima em alta. ✨' },
        { title: 'Mascara Melu', image: 'mascaramelu.png', text: 'Realce suave no olhar com acabamento leve e glamouroso.' },
        { title: 'Bruma Glow', image: 'brumaglow.png', text: 'Textura refrescante e brilho delicado para o dia a dia.' },
        { title: 'Ludura Sombra', image: 'luduranasombra.png', text: 'Sobrancelhas definidas com leve volume e acabamento natural.' }
    ];

    const formatCompactCount = (value) => {
        if (value >= 1000) {
            const compact = value / 1000;
            return `${compact.toLocaleString('pt-BR', { maximumFractionDigits: 1 })}k`;
        }
        return value.toLocaleString('pt-BR');
    };

    let isFollowing = false;
    let followerValue = 186000;

    const showToast = (text) => {
        if (!toast) return;
        toast.textContent = text;
        toast.classList.add('visible');
        clearTimeout(showToast.timeoutId);
        showToast.timeoutId = setTimeout(() => {
            toast.classList.remove('visible');
        }, 1800);
    };

    followButton?.addEventListener('click', () => {
        showToast('Abrindo nosso Instagram! 🎉');
        setTimeout(() => {
            window.open('https://www.instagram.com/beleza_real_mak/', '_blank');
        }, 600);
    });

    messageButton?.addEventListener('click', () => {
        showToast('Mensagem iniciada com o perfil.');
    });

    socialTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            socialTabs.forEach((item) => item.classList.remove('active'));
            tab.classList.add('active');
            showToast(`Você está em: ${tab.textContent}`);
        });
    });

    socialLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const title = link.dataset.title || 'Link';
            const description = link.dataset.description || 'Detalhes do link.';
            const badge = link.dataset.badge || 'Link';

            if (socialLinkTitle) socialLinkTitle.textContent = title;
            if (socialLinkDescription) socialLinkDescription.textContent = description;
            if (socialLinkBadge) socialLinkBadge.textContent = badge;
            if (socialLinkDetails) socialLinkDetails.classList.remove('hidden');
            showToast(`${title} aberto.`);
        });
    });

    closeSocialLinkDetails?.addEventListener('click', () => {
        socialLinkDetails?.classList.add('hidden');
    });

    // Carrossel do Instagram
    const carouselPosts = document.querySelectorAll('.instagram-post');
    const carouselDots = document.querySelectorAll('.carousel-dot');
    const carouselPrevBtn = document.querySelector('.carousel-nav-prev');
    const carouselNextBtn = document.querySelector('.carousel-nav-next');
    let currentCarouselIndex = 0;

    const updateCarousel = (index) => {
        carouselPosts.forEach((post, i) => {
            post.style.display = i === index ? 'block' : 'none';
        });
        carouselDots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        currentCarouselIndex = index;
    };

    carouselPrevBtn?.addEventListener('click', () => {
        const newIndex = (currentCarouselIndex - 1 + carouselPosts.length) % carouselPosts.length;
        updateCarousel(newIndex);
    });

    carouselNextBtn?.addEventListener('click', () => {
        const newIndex = (currentCarouselIndex + 1) % carouselPosts.length;
        updateCarousel(newIndex);
    });

    carouselDots.forEach((dot) => {
        dot.addEventListener('click', () => {
            const index = Number(dot.dataset.index);
            updateCarousel(index);
        });
    });

    document.querySelectorAll('.instagram-like-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            btn.textContent = btn.textContent === '❤️' ? '🤍' : '❤️';
            btn.style.transform = 'scale(1.3)';
            setTimeout(() => {
                btn.style.transform = 'scale(1)';
            }, 200);
        });
    });

    document.querySelectorAll('.profile-social-post-card').forEach((card) => {
        const button = card.querySelector('.profile-social-toggle-button');
        const image = card.querySelector('img');
        const caption = card.querySelector('p');
        let currentIndex = 0;

        button?.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % productCycle.length;
            const product = productCycle[currentIndex];

            if (image) {
                image.src = product.image;
                image.alt = product.title;
            }

            if (caption) {
                caption.textContent = product.text;
            }

            const postTitle = card.querySelector('.profile-social-post-header strong');
            if (postTitle) {
                postTitle.textContent = product.title;
            }

            showToast(`Produto trocado para ${product.title}.`);
        });
    });

    likeButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const countElement = button.querySelector('.profile-social-like-count');
            const currentValue = Number(button.dataset.value || 0);
            const isLiked = button.dataset.liked === 'true';
            const nextValue = isLiked ? currentValue - 40 : currentValue + 40;

            button.dataset.value = String(nextValue);
            button.dataset.liked = String(!isLiked);
            button.classList.toggle('liked', !isLiked);
            countElement.textContent = formatCompactCount(nextValue).replace('k', ',0k').replace(',0k', ' mil');
            showToast(!isLiked ? 'Curtida adicionada.' : 'Curtida removida.');
        });
    });
}

if (document.getElementById('checkoutItems')) {
    renderCheckoutProduct();
} else if (cartItems) {
    updateCartSummary();
}
