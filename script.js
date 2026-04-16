const watches = [
  { name: 'Land-Dweller', price: 190000 },
  { name: 'Sea-Dweller', price: 600000 },
  { name: 'Oyster Perpetual', price: 150000 },
  { name: 'GMT-Master II', price: 450000 },
  { name: 'Air-King', price: 100000 },
  { name: 'Yacht-Master', price: 350000 },
  { name: 'Day-Date', price: 430000 },      
  { name: 'Submariner', price: 120000 }    
];

const catalogEl = document.getElementById('catalog');
const cartItemsEl = document.getElementById('cartItems');
const cartCountSpan = document.getElementById('cartCount');
const cartPanel = document.getElementById('cartPanel');
const cartBubble = document.getElementById('cartBubble');
const cartTotalDiv = document.getElementById('cartTotal');
const totalPriceSpan = document.getElementById('totalPrice');
const buyBtn = document.getElementById('buyBtn');


const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const cancelModalBtn = document.getElementById('cancelModalBtn');
const confirmOrderBtn = document.getElementById('confirmOrderBtn');
const customerForm = document.getElementById('customerForm');
const orderSummaryPreview = document.getElementById('orderSummaryPreview');
const cartClose = document.getElementById('cartClose');

let cart = [];

function renderCatalog() {
  catalogEl.innerHTML = '';

  watches.forEach((watch, index) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.setAttribute('data-watch', index); 
    
    const imgDiv = document.createElement('div');
    imgDiv.className = 'card-img';
    
    const nameDiv = document.createElement('div');
    nameDiv.className = 'watch-name';
    nameDiv.textContent = watch.name;
    
    const priceRow = document.createElement('div');
    priceRow.className = 'price-row';

    const priceSpan = document.createElement('span');
    priceSpan.className = 'price';
    priceSpan.textContent = `$${watch.price.toLocaleString()}`;

    const addBtn = document.createElement('button');
    addBtn.className = 'add-btn';
    addBtn.textContent = 'Add to Cart';
    addBtn.setAttribute('data-index', index);
    
    priceRow.appendChild(priceSpan);
    priceRow.appendChild(addBtn);

    card.appendChild(imgDiv);
    card.appendChild(nameDiv);
    card.appendChild(priceRow);

    catalogEl.appendChild(card);
  });
  
  document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = btn.getAttribute('data-index');
      if (idx !== null) addToCart(parseInt(idx));
    });
  });
}

function addToCart(index) {
  cart.push(watches[index]);
  updateCart();
  
  cartBubble.style.transform = 'scale(1.1)';
  setTimeout(() => {
    cartBubble.style.transform = 'scale(1)';
  }, 200);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

function updateCart() {
  cartCountSpan.innerText = cart.length;
  
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  
  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<div class="empty-cart-msg"> YOUR CART IS EMPTY! </div>';
    cartTotalDiv.style.display = 'none';
  } else {
    cartItemsEl.innerHTML = '';
    cart.forEach((item, idx) => {
      const itemDiv = document.createElement('div');
      itemDiv.className = 'cart-item';
      
      const itemInfo = document.createElement('div');
      itemInfo.className = 'cart-item-info';
      
      const nameSpan = document.createElement('span');
      nameSpan.className = 'cart-item-name';
      nameSpan.textContent = item.name;
      
      const priceSpan = document.createElement('span');
      priceSpan.className = 'cart-item-price';
      priceSpan.textContent = `$${item.price.toLocaleString()}`;
      
      const cancelBtn = document.createElement('button');
      cancelBtn.className = 'cancel-btn';
      cancelBtn.textContent = '✕';
      cancelBtn.setAttribute('data-index', idx);
      cancelBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        removeFromCart(idx);
      });
      
      itemInfo.appendChild(nameSpan);
      itemInfo.appendChild(priceSpan);
      itemInfo.appendChild(cancelBtn);
      itemDiv.appendChild(itemInfo);
      
      cartItemsEl.appendChild(itemDiv);
    });
    totalPriceSpan.innerText = `$${total.toLocaleString()}`;
    cartTotalDiv.style.display = 'flex';
  }
}


function showOrderSummaryModal() {
  if (cart.length === 0) {
    alert('Your cart is empty. Please add some watches before purchasing.');
    return false;
  }
  
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const itemNames = cart.map(item => item.name).join(', ');
  
  orderSummaryPreview.innerHTML = `
    <p><strong> Order Items:</strong> ${itemNames}</p>
    <p><strong> Total Amount:</strong> $${total.toLocaleString()}</p>
    <p><strong> Items count:</strong> ${cart.length} watch(es)</p>
  `;
  
  
  document.getElementById('fullName').value = '';
  document.getElementById('email').value = '';
  document.getElementById('phone').value = '';
  document.getElementById('address').value = '';
  document.getElementById('specialNotes').value = '';
  
  modalOverlay.classList.add('active');
  return true;
}

function closeModal() {
  modalOverlay.classList.remove('active');
}


function finalizeOrder() {

  const fullName = document.getElementById('fullName').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const address = document.getElementById('address').value.trim();
  const specialNotes = document.getElementById('specialNotes').value.trim();
  
 
  if (!fullName) {
    alert('Please enter your full name.');
    return;
  }
  if (!email) {
    alert('Please enter your email address.');
    return;
  }
  if (!email.includes('@') || !email.includes('.')) {
    alert('Please enter a valid email address (e.g., name@example.com).');
    return;
  }
  if (!phone) {
    alert('Please enter your phone number.');
    return;
  }
  if (!address) {
    alert('Please enter your shipping address.');
    return;
  }
  
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const orderItems = cart.map(item => `${item.name} ($${item.price.toLocaleString()})`).join('\n• ');
  
  
  const orderMessage = ` ROY'S X ROLEX - ORDER CONFIRMATION \n\n` +
    `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
    ` CUSTOMER INFORMATION:\n` +
    `   Name: ${fullName}\n` +
    `   Email: ${email}\n` +
    `   Phone: ${phone}\n` +
    `   Address: ${address}\n` +
    `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
    ` ORDER DETAILS:\n` +
    `   • ${orderItems}\n` +
    `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
    ` TOTAL: $${total.toLocaleString()}\n` +
    (specialNotes ? ` SPECIAL NOTES: ${specialNotes}\n` : '') +
    `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
    ` Thank you for your purchase, ${fullName}!\n` +
    `A confirmation email has been sent to ${email}\n` +
    `Our team will process your order within 24 hours.\n\n` +
    ` Roy's x Rolex — Since 1905`;
  
  alert(orderMessage);
  
 
  cart = [];
  updateCart();
  
  
  closeModal();
  if (cartPanel.classList.contains('open')) {
    cartPanel.classList.remove('open');
  }
  

  cartBubble.style.transform = 'scale(1.1)';
  setTimeout(() => {
    cartBubble.style.transform = 'scale(1)';
  }, 300);
}


function handleBuyNow() {
  if (cart.length === 0) {
    alert('Your cart is empty. Please add some watches before purchasing.');
    return;
  }
  showOrderSummaryModal();
}


function toggleCart() {
  cartPanel.classList.toggle('open');
}


document.addEventListener('click', function(event) {
  if (!cartPanel.classList.contains('open')) return;

  const isInside = cartPanel.contains(event.target);
  const isCartButton = event.target.closest('.cart-bubble');

  if (!isInside && !isCartButton) {
    cartPanel.classList.remove('open');
  }
});

cartPanel.addEventListener('click', (e) => {
  e.stopPropagation();
});

cartBubble.addEventListener('click', toggleCart);
cartClose.addEventListener('click', toggleCart);
buyBtn.addEventListener('click', handleBuyNow);


modalClose.addEventListener('click', closeModal);
cancelModalBtn.addEventListener('click', closeModal);
confirmOrderBtn.addEventListener('click', finalizeOrder);


modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    closeModal();
  }
});


document.querySelector('.customer-modal')?.addEventListener('click', (e) => {
  e.stopPropagation();
});


renderCatalog();
updateCart();