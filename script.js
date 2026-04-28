const products = [
  {
    id: 1,
    name: 'John Deere 1025R',
    description: 'Subcompacto de 25 HP con dirección asistida, cabina opcional y compatibilidad con implementos 1 Series.',
    price: 26900,
    image: 'https://images.pexels.com/photos/6844900/pexels-photo-6844900.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 2,
    name: 'John Deere 5075E',
    description: 'Compacto de 75 HP con plataforma de suspensión, carga frontal y excelente maniobrabilidad.',
    price: 34900,
    image: 'https://images.pexels.com/photos/21711155/pexels-photo-21711155.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 3,
    name: 'John Deere 6120M',
    description: 'Tractor de media potencia con motor 120 HP, cabina ComfortView y sistema hidráulico de alto flujo.',
    price: 72500,
    image: 'https://images.pexels.com/photos/32058376/pexels-photo-32058376.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 4,
    name: 'John Deere 6155M',
    description: 'Motor 155 HP con transmisión PowrQuad, control de tracción y opciones de carga frontal para labores intensivas.',
    price: 99400,
    image: 'https://images.pexels.com/photos/27498468/pexels-photo-27498468.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 5,
    name: 'John Deere 8R 310',
    description: 'Tractor de alta capacidad para grandes explotaciones, con 310 HP y tecnología JDLink integrada.',
    price: 189000,
    image: 'https://images.pexels.com/photos/7457514/pexels-photo-7457514.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 6,
    name: 'John Deere 9570RX',
    description: 'Máquina de tracción total en orugas con 570 HP, ideal para arrastre pesado y operaciones continuas.',
    price: 385000,
    image: 'https://images.pexels.com/photos/2889440/pexels-photo-2889440.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

const cart = [];
const productGrid = document.getElementById('productGrid');
const cartButton = document.getElementById('cartButton');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');

function formatCurrency(amount) {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
  }).format(amount);
}

function renderProducts() {
  productGrid.innerHTML = products
    .map(
      (product) => `
        <article class="product-card">
          <img src="${product.image}" alt="${product.name}" />
          <div>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
          </div>
          <div class="product-info">
            <strong>${formatCurrency(product.price)}</strong>
            <button class="primary-button" data-id="${product.id}">Agregar</button>
          </div>
        </article>
      `
    )
    .join('');
}

function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartButton.textContent = `Carrito (${totalItems})`;
}

function renderCart() {
  if (cart.length === 0) {
    cartItems.innerHTML = '<p>No hay productos en el carrito.</p>';
    cartTotal.textContent = formatCurrency(0);
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-item">
          <div>
            <strong>${item.name}</strong>
            <div>${item.quantity} x ${formatCurrency(item.price)}</div>
          </div>
          <div class="cart-item-actions">
            <div>${formatCurrency(item.price * item.quantity)}</div>
            <button class="secondary-button remove-item" data-remove-id="${item.id}">Eliminar</button>
          </div>
        </div>
      `
    )
    .join('');

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = formatCurrency(total);
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCartCount();
}

function removeFromCart(productId) {
  const index = cart.findIndex((item) => item.id === productId);
  if (index === -1) return;
  cart.splice(index, 1);
  updateCartCount();
  renderCart();
}

function clearCart() {
  cart.length = 0;
  updateCartCount();
  renderCart();
}

productGrid.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-id]');
  if (!button) return;
  const productId = Number(button.dataset.id);
  addToCart(productId);
});

cartButton.addEventListener('click', () => {
  renderCart();
  cartModal.classList.remove('hidden');
});

closeCart.addEventListener('click', () => {
  cartModal.classList.add('hidden');
});

const cancelPurchase = document.getElementById('cancelPurchase');
const checkoutButton = document.getElementById('checkoutButton');

cancelPurchase.addEventListener('click', () => {
  if (!cart.length) return;
  const confirmed = confirm('¿Deseas cancelar la compra y vaciar el carrito?');
  if (confirmed) {
    clearCart();
    cartModal.classList.add('hidden');
  }
});

checkoutButton.addEventListener('click', () => {
  if (!cart.length) {
    alert('El carrito está vacío. Añade un producto antes de finalizar la compra.');
    return;
  }
  alert('Gracias por tu compra. Nuestro equipo de concesionario te contactará pronto.');
  clearCart();
});

cartModal.addEventListener('click', (event) => {
  if (event.target === cartModal) {
    cartModal.classList.add('hidden');
  }
});

cartItems.addEventListener('click', (event) => {
  const removeButton = event.target.closest('button[data-remove-id]');
  if (!removeButton) return;
  const productId = Number(removeButton.dataset.removeId);
  removeFromCart(productId);
});

renderProducts();
updateCartCount();
