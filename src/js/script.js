let catalog = {};

async function loadCatalog() {
    try {
        const response = await fetch('./src/js/blocos.json');
        if (!response.ok) {
            throw new Error(`Falha ao carregar catálogo: ${response.status}`);
        }
        catalog = await response.json();
        searchProducts();
        renderCart();
    } catch (error) {
        console.error(error);
        const productsContainer = document.getElementById('products');
        if (productsContainer) {
            productsContainer.textContent = 'Não foi possível carregar o catálogo.';
        }
    }
}

const productGrid = document.createElement('div');
productGrid.id = 'product-grid';
productGrid.className = 'row row-cols-2 row-cols-lg-3 row-cols-xl-4 row-cols-xxl-5 g-3';
let products = [];

const cartElement = document.getElementById('cart');
const cartItemsElement = document.getElementById('cart-items');
const totalElement = document.getElementById('TOTAL');

let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
let totalPrice = 0;
const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

function saveCartToLocalStorage() {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
}

function searchProducts() {
    const productsContainer = document.getElementById('products');
    productsContainer.innerHTML = '';

    const searchTerm = document.getElementById('categoria').value.trim().toLocaleLowerCase();
    const allProducts = Object.values(catalog).flat();

    products = allProducts.filter(product => {
        if (!searchTerm) {
            return true;
        }

        return product
            .filter(value => typeof value === 'string')
            .some(value => value.toLocaleLowerCase().includes(searchTerm));
    });

    if (products.length === 0) {
        const noResultsMessage = document.createElement('p');
        noResultsMessage.textContent = 'Nenhum produto encontrado.';
        productsContainer.appendChild(noResultsMessage);
        return;
    } else {
        productGrid.innerHTML = '';

        products.forEach(product => {
            const productColumn = document.createElement('div');
            productColumn.className = 'col';

            const productCard = document.createElement('article');
            productCard.className = 'card product-card h-100';

            const image = document.createElement('img');
            image.className = 'card-img-top product-image img-fluid';
            image.src = product[1];
            image.alt = `Imagem do produto: ${product[0]}`;
            productCard.appendChild(image);

            const cardBody = document.createElement('div');
            cardBody.className = 'card-body d-flex flex-column';

            const name = document.createElement('h2');
            name.className = 'card-title';
            name.textContent = product[0];

            const description = document.createElement('p');
            description.className = 'card-text';
            description.textContent = product[2];

            const category = document.createElement('span');
            category.className = 'badge product-category align-self-start';
            category.textContent = product[3];

            const price = document.createElement('strong');
            price.className = 'product-price mt-2';
            price.textContent = money.format(product[4]);

            cardBody.append(name, description, category, price);


            const packSelect = document.createElement('select');
            packSelect.className = 'form-select pack-select mt-auto mb-2';

            const optUnit = document.createElement('option');
            optUnit.value = '1';
            optUnit.textContent = '+1 Unidade';

            const optPack = document.createElement('option');
            optPack.value = '64';
            optPack.textContent = '+1 Pack (64x)';

            packSelect.appendChild(optUnit);
            packSelect.appendChild(optPack);
            productCard.appendChild(packSelect);

            const addToCartButton = document.createElement('button');
            addToCartButton.type = 'button';
            addToCartButton.className = 'btn btn-danger w-100';
            addToCartButton.textContent = 'Adicione ao carrinho';
            addToCartButton.onclick = () => {
                const amountToAdd = parseInt(packSelect.value, 10);
                addToCart(product, amountToAdd);
            };
            cardBody.appendChild(packSelect);
            cardBody.appendChild(addToCartButton);
            productCard.appendChild(cardBody);

            productColumn.appendChild(productCard);
            productGrid.appendChild(productColumn);
        });

        productsContainer.appendChild(productGrid);
    }
}

function addToCart(product, amount = 1) {
    const productName = product[0];
    const productPrice = product[4];

    // Busca se o produto já existe no carrinho
    const existingItem = cartItems.find(item => item.name === productName);

    if (existingItem) {
        existingItem.quantity += amount;
    } else {
        cartItems.push({
            name: productName,
            price: productPrice,
            quantity: amount
        });
    }

    saveCartToLocalStorage();
    renderCart();
}

function removeFromCart(productName) {
    const existingItem = cartItems.find(item => item.name === productName);

    if (existingItem) {
        if (existingItem.quantity > 1) {
            existingItem.quantity -= 1;
        } else {
            cartItems = cartItems.filter(item => item.name !== productName);
        }
    }

    saveCartToLocalStorage();
    renderCart();
}

// Função para formatar a quantidade em Packs e Unidades
function formatQuantity(totalQuantity) {
    if (totalQuantity < 64) {
        return `${totalQuantity}`;
    }

    const packs = Math.floor(totalQuantity / 64);
    const remainder = totalQuantity % 64;

    const packText = packs === 1 ? '1 Pack' : `${packs} Packs`;

    if (remainder > 0) {
        return `${packText} e ${remainder}x`;
    }

    return packText;
}

function renderCart() {
    cartItemsElement.innerHTML = '';
    totalPrice = 0;

    if (cartItems.length === 0) {
        const emptyCartMessage = document.createElement('p');
        emptyCartMessage.className = 'alert alert-dark mb-0';
        emptyCartMessage.textContent = 'O carrinho está vazio.';
        cartItemsElement.appendChild(emptyCartMessage);
        totalElement.textContent = money.format(0);
        document.getElementById('cart-count').textContent = '0 itens';
        return;
    }

    let totalQuantity = 0;
    cartItems.forEach(item => {
        totalPrice += item.price * item.quantity;
        totalQuantity += item.quantity;

        const cartItem = document.createElement('article');
        cartItem.className = 'card cart-item';
        const itemBody = document.createElement('div');
        itemBody.className = 'card-body d-grid gap-1';

        const quantityElement = document.createElement('span');
        quantityElement.className = 'quantity badge text-bg-danger';
        quantityElement.textContent = formatQuantity(item.quantity);

        const nameElement = document.createElement('strong');
        nameElement.className = 'cart-item-name';
        nameElement.textContent = item.name;

        const priceElement = document.createElement('span');
        priceElement.className = 'price text-danger fw-bold';
        priceElement.textContent = money.format(item.price * item.quantity);

        const controls = document.createElement('div');
        controls.className = 'cart-controls btn-group';

        const decreaseBtn = document.createElement('button');
        decreaseBtn.type = 'button';
        decreaseBtn.className = 'btn btn-outline-danger';
        decreaseBtn.setAttribute('aria-label', `Remover uma unidade de ${item.name}`);
        decreaseBtn.textContent = '−';
        decreaseBtn.onclick = () => removeFromCart(item.name);

        const increaseBtn = document.createElement('button');
        increaseBtn.type = 'button';
        increaseBtn.className = 'btn btn-outline-danger';
        increaseBtn.setAttribute('aria-label', `Adicionar uma unidade de ${item.name}`);
        increaseBtn.textContent = '+';
        increaseBtn.onclick = () => addToCart([item.name, '', '', '', item.price]);

        controls.appendChild(decreaseBtn);
        controls.appendChild(increaseBtn);

        const itemHeading = document.createElement('div');
        itemHeading.className = 'd-flex justify-content-between align-items-center gap-2';
        itemHeading.append(nameElement, quantityElement);
        itemBody.append(itemHeading, priceElement, controls);
        cartItem.appendChild(itemBody);

        cartItemsElement.appendChild(cartItem);
    });

    totalElement.textContent = money.format(totalPrice);
    document.getElementById('cart-count').textContent = `${totalQuantity} ${totalQuantity === 1 ? 'item' : 'itens'}`;
}

function clearCart() {
    cartItems = [];
    saveCartToLocalStorage();
    renderCart();
}

document.getElementById('categoria').addEventListener('input', searchProducts);
document.querySelector('.search-form').addEventListener('submit', event => event.preventDefault());

const clearCartBtn = document.getElementById('clear-cart');
clearCartBtn.addEventListener('click', clearCart);

document.getElementById('COMPRAR').addEventListener('click', () => {
    if (cartItems.length === 0) {
        alert('Adicione pelo menos um item antes de continuar.');
        return;
    }

    window.location.href = 'frete.html';
});

loadCatalog();