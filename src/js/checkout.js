const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const shippingMethods = {
    overworld: { name: 'Rota tranquila', price: 19.9, estimate: '5 a 8 dias úteis' },
    nether: { name: 'Portal expresso', price: 34.9, estimate: '2 a 4 dias úteis' },
    elytra: { name: 'Entrega Elytra', price: 59.9, estimate: '1 a 2 dias úteis' }
};
const orderStatuses = [
    { key: 'confirmed', title: 'Pedido confirmado', detail: 'Recebemos seu pedido.' },
    { key: 'separating', title: 'Preparando seu pacote', detail: 'Os itens estão sendo separados.' },
    { key: 'shipped', title: 'A caminho', detail: 'Seu pacote saiu para entrega.' },
    { key: 'delivered', title: 'Entregue', detail: 'Pedido entregue no destino.' }
];

function readStorage(key, fallback) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value ?? fallback;
    } catch {
        return fallback;
    }
}

function writeStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function getCart() {
    const cart = readStorage('cartItems', []);
    return Array.isArray(cart) ? cart.filter(item => item && Number(item.quantity) > 0) : [];
}

function element(tag, className, text) {
    const result = document.createElement(tag);
    if (className) result.className = className;
    if (text !== undefined) result.textContent = text;
    return result;
}

function subtotalOf(items) {
    return items.reduce((total, item) => total + Number(item.price) * Number(item.quantity), 0);
}

function renderItems(items, container) {
    container.replaceChildren();
    const list = element('div', 'summary-items list-group list-group-flush');
    items.forEach(item => {
        const row = element('div', 'summary-item list-group-item d-flex justify-content-between align-items-start gap-3');
        const label = element('strong', '', `${item.name} × ${item.quantity}`);
        const price = element('span', '', money.format(Number(item.price) * Number(item.quantity)));
        row.append(label, price);
        list.appendChild(row);
    });
    container.appendChild(list);
}

function addSummaryLine(container, label, value, total = false) {
    const row = element('div', `summary-line d-flex justify-content-between align-items-center gap-3${total ? ' total fw-bold' : ''}`);
    row.append(element('span', '', label), element(total ? 'strong' : 'span', '', value));
    container.appendChild(row);
}

function renderShippingPage() {
    const form = document.getElementById('shipping-form');
    if (!form) return;

    const cart = getCart();
    const summary = document.getElementById('shipping-summary');
    const submit = form.querySelector('button[type="submit"]');
    const savedDraft = readStorage('checkoutDraft', null);

    if (savedDraft?.address) {
        Object.entries(savedDraft.address).forEach(([name, value]) => {
            const input = form.elements.namedItem(name);
            if (input) input.value = value;
        });
        const option = form.querySelector(`[name="shipping"][value="${savedDraft.shipping?.key}"]`);
        if (option) option.checked = true;
    }

    function updateSummary() {
        summary.replaceChildren();
        if (!cart.length) {
            summary.appendChild(element('p', 'alert alert-warning mb-0', 'Seu carrinho está vazio. Volte à loja para escolher seus blocos.'));
            submit.disabled = true;
            submit.setAttribute('aria-disabled', 'true');
            return;
        }
        submit.disabled = false;
        submit.removeAttribute('aria-disabled');
        renderItems(cart, summary);
        const selected = form.querySelector('[name="shipping"]:checked')?.value || 'overworld';
        const totals = element('div', 'summary-totals d-grid gap-2 border-top pt-3');
        addSummaryLine(totals, 'Subtotal', money.format(subtotalOf(cart)));
        addSummaryLine(totals, 'Entrega', money.format(shippingMethods[selected].price));
        addSummaryLine(totals, 'Total', money.format(subtotalOf(cart) + shippingMethods[selected].price), true);
        summary.appendChild(totals);
    }

    form.querySelectorAll('[name="shipping"]').forEach(option => option.addEventListener('change', updateSummary));
    updateSummary();

    form.addEventListener('submit', event => {
        event.preventDefault();
        if (!cart.length) return;
        const data = new FormData(form);
        const shippingKey = data.get('shipping');
        const address = Object.fromEntries(['name', 'email', 'postalCode', 'street', 'number', 'complement', 'district', 'city', 'state'].map(key => [key, String(data.get(key) || '').trim()]));
        writeStorage('checkoutDraft', { address, shipping: { key: shippingKey, ...shippingMethods[shippingKey] } });
        window.location.href = 'compra.html';
    });
}

function renderCheckoutPage() {
    const form = document.getElementById('checkout-form');
    if (!form) return;

    const cart = getCart();
    const draft = readStorage('checkoutDraft', null);
    const addressContainer = document.getElementById('checkout-address');
    const summary = document.getElementById('checkout-summary');
    const submit = form.querySelector('button[type="submit"]');

    if (draft?.address) {
        const address = draft.address;
        addressContainer.append(
            element('strong', '', address.name),
            element('span', '', address.email),
            element('span', '', `${address.street}, ${address.number}${address.complement ? ` · ${address.complement}` : ''}`),
            element('span', '', `${address.district}, ${address.city} - ${address.state}`),
            element('span', '', `CEP ${address.postalCode}`),
            element('span', '', `${draft.shipping.name} · ${draft.shipping.estimate}`)
        );
    } else {
        addressContainer.appendChild(element('p', 'tracking-demo', 'Informe o endereço antes de escolher o pagamento.'));
    }

    if (cart.length) {
        renderItems(cart, summary);
        const totals = element('div', 'summary-totals d-grid gap-2 border-top pt-3');
        const shippingPrice = Number(draft?.shipping?.price || 0);
        addSummaryLine(totals, 'Subtotal', money.format(subtotalOf(cart)));
        addSummaryLine(totals, 'Entrega', draft?.shipping ? money.format(shippingPrice) : 'A definir');
        addSummaryLine(totals, 'Total', money.format(subtotalOf(cart) + shippingPrice), true);
        summary.appendChild(totals);
    } else {
        summary.appendChild(element('p', 'alert alert-warning mb-0', 'Não há itens no carrinho. Volte à loja para começar um pedido.'));
    }

    if (!draft?.address || !cart.length) {
        submit.disabled = true;
        submit.setAttribute('aria-disabled', 'true');
    }

    form.addEventListener('submit', event => {
        event.preventDefault();
        if (!draft?.address || !cart.length) return;

        const code = `MC-${Date.now().toString(36).slice(-7).toUpperCase()}`;
        const order = {
            code,
            createdAt: new Date().toISOString(),
            status: 'confirmed',
            statusHistory: [{ key: 'confirmed', at: new Date().toISOString() }],
            items: cart.map(item => ({ name: item.name, price: Number(item.price), quantity: Number(item.quantity) })),
            address: draft.address,
            shipping: draft.shipping,
            payment: form.querySelector('[name="payment"]:checked')?.value || 'Pix',
            subtotal: subtotalOf(cart),
            total: subtotalOf(cart) + Number(draft.shipping.price)
        };
        const orders = readStorage('orders', []);
        writeStorage('orders', [order, ...(Array.isArray(orders) ? orders : [])]);
        writeStorage('lastOrderCode', code);
        writeStorage('cartItems', []);
        localStorage.removeItem('checkoutDraft');

        document.getElementById('checkout-content').hidden = true;
        const confirmation = document.getElementById('order-confirmation');
        const confirmationBody = confirmation.querySelector('.card-body') || confirmation;
        confirmationBody.replaceChildren(
            element('span', 'confirmation-mark d-inline-grid mb-3', '✓'),
            element('p', 'eyebrow', 'PEDIDO REGISTRADO'),
            element('h2', 'card-title', 'Tudo certo por aqui.'),
            element('p', 'card-text', `Seu pedido foi confirmado via ${order.payment}. Guarde o código para acompanhar a entrega.`),
            element('strong', 'order-code', code)
        );
        const trackingLink = element('a', 'btn btn-danger', 'Acompanhar pedido →');
        trackingLink.href = `acompanhar.html?pedido=${encodeURIComponent(code)}`;
        confirmationBody.append(trackingLink, element('p', 'alert alert-danger mt-3 mb-0', 'Demonstração local: nenhum pagamento ou envio real foi solicitado.'));
        confirmation.hidden = false;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

function renderTrackingPage() {
    const form = document.getElementById('tracking-form');
    if (!form) return;

    const input = document.getElementById('tracking-code');
    const result = document.getElementById('tracking-result');
    const resultBody = result.querySelector('.card-body') || result;

    function showOrder(code) {
        const allOrders = Array.isArray(readStorage('orders', [])) ? readStorage('orders', []) : [];
        const order = allOrders.find(item => item.code.toUpperCase() === code.trim().toUpperCase());
        result.hidden = false;
        resultBody.replaceChildren();
        if (!order) {
            resultBody.append(element('h2', 'card-title', 'Pedido não encontrado'), element('p', 'alert alert-warning mb-0', 'Confira o código e tente novamente. Os pedidos de demonstração ficam salvos apenas neste navegador.'));
            return;
        }

        const created = new Date(order.createdAt);
        resultBody.append(
            element('p', 'eyebrow', 'ACOMPANHAMENTO'),
            element('h2', 'card-title', `Pedido ${order.code}`),
            element('p', 'tracking-meta', `Criado em ${new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long', timeStyle: 'short' }).format(created)} · ${order.address.city}, ${order.address.state}`)
        );
        const timeline = element('div', 'timeline list-group list-group-flush my-4');
        const currentIndex = orderStatuses.findIndex(status => status.key === order.status);
        orderStatuses.forEach((status, index) => {
            const step = element('div', `timeline-step list-group-item d-flex gap-3${index <= currentIndex ? ' done' : ''}`);
            const dot = element('span', 'timeline-dot badge', index <= currentIndex ? '✓' : String(index + 1));
            const copy = element('span', 'flex-grow-1');
            const history = order.statusHistory?.find(entry => entry.key === status.key);
            copy.append(element('strong', '', status.title), element('span', '', history ? `${status.detail} ${new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(history.at))}` : status.detail));
            step.append(dot, copy);
            timeline.appendChild(step);
        });
        resultBody.appendChild(timeline);

        const details = element('div', 'tracking-order-items list-group list-group-flush');
        order.items.forEach(item => {
            const row = element('div', 'summary-item list-group-item d-flex justify-content-between align-items-start gap-3');
            row.append(element('strong', '', `${item.name} × ${item.quantity}`), element('span', '', money.format(item.price * item.quantity)));
            details.appendChild(row);
        });
        const total = element('div', 'summary-totals d-grid gap-2 border-top pt-3');
        addSummaryLine(total, `${order.shipping.name} · ${order.shipping.estimate}`, money.format(order.shipping.price));
        addSummaryLine(total, 'Total do pedido', money.format(order.total), true);
        details.appendChild(total);
        resultBody.appendChild(details);
    }

    form.addEventListener('submit', event => {
        event.preventDefault();
        showOrder(input.value);
    });

    const params = new URLSearchParams(window.location.search);
    const requestedCode = params.get('pedido') || readStorage('lastOrderCode', '');
    if (requestedCode) {
        input.value = requestedCode;
        showOrder(requestedCode);
    }
}

renderShippingPage();
renderCheckoutPage();
renderTrackingPage();
