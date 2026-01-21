const CATEGORY_PANEL_TOGGLE_CLASS = 'category-panel';

const products = {
  vegetables: [
    {
      name: 'Fresh Spinach',
      price: 20,
      image: 'assets/images/Spinach.jpg',
      benefits: [
        'Folate-rich leaves build steady haemoglobin',
        'Lutein and zeaxanthin shield tired eyes',
        'Magnesium calms nerves after hectic days'
      ],
      bestFor: 'Students and professionals under exam stress',
      avoid: 'People on blood thinners should monitor portions due to vitamin K',
      timing: 'Blend into breakfast smoothies or sauté for early lunch'
    },
    {
      name: 'Golden Carrots',
      price: 20,
      image: 'assets/images/carrot.jpg',
      benefits: [
        'Beta-carotene keeps skin bright and eyesight sharp',
        'Crunchy fiber scrubs cholesterol from arteries',
        'Natural sweetness satisfies sugar cravings'
      ],
      bestFor: 'Kids needing lunchbox crunch and night drivers protecting vision',
      avoid: 'Those with carrot allergy or extreme blood-sugar swings should limit juices',
      timing: 'Snack mid-morning or roast for evening soup bases'
    },
    {
      name: 'Organic Tomatoes',
      price: 15,
      image: 'assets/images/tomato.jpg',
      benefits: [
        'Lycopene protects heart tissues from oxidation',
        'Potassium balances salt-heavy meals',
        'Natural acids keep skin clear and hydrated'
      ],
      bestFor: 'Urban eaters wanting lighter gravies and heart support',
      avoid: 'Acid reflux patients should eat well-cooked tomatoes only',
      timing: 'Simmer into breakfast upma or noon salads for best uptake'
    },
    {
      name: 'Lady Finger',
      price: 20,
      image: 'assets/images/ladyfinger.jpg',
      benefits: [
        'Mucilage soothes the digestive tract',
        'Low glycemic load tames sugar spikes',
        'Vitamin K in pods strengthens bones'
      ],
      bestFor: 'Diabetics and expecting mothers needing gentle fiber',
      avoid: 'People with kidney stones should moderate due to oxalates',
      timing: 'Cook for lunch sabzis so fiber keeps you full till dinner'
    },
    {
      name: 'Onions',
      price: 10,
      image: 'assets/images/onion.jpg',
      benefits: [
        'Quercetin keeps arteries flexible',
        'Sulfur oils boost natural immunity',
        'Prebiotic fibers feed gut bacteria'
      ],
      bestFor: 'Office goers tackling cholesterol and seasonal allergies',
      avoid: 'Those with IBS triggered by FODMAPs should limit raw onions',
      timing: 'Use raw at breakfast if tolerated or caramelize for dinner curries'
    },
    {
      name: 'Ridge Gourd',
      price: 20,
      image: 'assets/images/ridgegourd.jpg',
      benefits: [
        'High water content cools the body during summers',
        'Copper in the flesh aids iron absorption',
        'Light calories support gentle detox plans'
      ],
      bestFor: 'People on summer cleanses or postpartum diets',
      avoid: 'Individuals with very low blood pressure should moderate portions',
      timing: 'Ideal for dinner stir-fries or steamed dals'
    },
    {
      name: 'Fresh Methi',
      price: 20,
      image: 'assets/images/methi.jpg',
      benefits: [
        'Bitter compounds help regulate blood sugar',
        'Leafy iron rebuilds haemoglobin',
        'Saponins naturally enhance milk production'
      ],
      bestFor: 'New moms and diabetics wanting herbal support',
      avoid: 'People with thyroid imbalances should avoid excessive raw methi',
      timing: 'Knead into breakfast theplas or add to lunch dals'
    },
    {
      name: 'Sabaki soppu / Dill Leaves ',
      price: 15,
      image: 'assets/images/sabakisoppu.jpg',
      benefits: [
        'Essential oils relieve bloating and gas',
        'Calcium content supports bone density',
        'Vitamin C in the leaves boosts collagen'
      ],
      bestFor: 'Kids with slow digestion and seniors needing bone care',
      avoid: 'Pregnant women should keep portions small',
      timing: 'Add to soups at dinner or season sambar at lunch'
    },
    {
      name: 'coriander leaves',
      price: 15,
      image: 'assets/images/Coriander.jpg',
      benefits: [
        'Natural chelators help flush heavy metals',
        'Vitamin K supports healthy clotting',
        'Cooling aroma stimulates appetite'
      ],
      bestFor: 'Spice-sensitive eaters who need refreshing garnish',
      avoid: 'People prone to low blood pressure should not juice large bunches',
      timing: 'Sprinkle over every meal just before serving for maximum oils'
    },
    {
      name: 'Beetroot',
      price: 15,
      image: 'assets/images/beetroot.jpg',
      benefits: [
        'Plant nitrates improve stamina and blood flow',
        'Folate and betaine assist liver detox',
        'Natural sugars fuel pre-workout sessions'
      ],
      bestFor: 'Runners and anyone with low haemoglobin',
      avoid: 'Kidney stone patients should limit beet portions',
      timing: 'Juice before workouts or roast for dinner salad bowls'
    },
  ],
  fruits: [
    {
      name: 'Mango',
      price: 20,
      image: 'assets/images/mango.jpg',
      benefits: [
        'Vitamin A in pulp supports glowing skin',
        'Natural enzymes make heavy meals easier to digest',
        'Slow sugars curb sudden hunger pangs'
      ],
      bestFor: 'Teenagers with high activity levels and anyone needing weight gain',
      avoid: 'Diabetics should pair mango with nuts to slow sugar absorption',
      timing: 'Enjoy as an afternoon pick-me-up when the sun peaks'
    },
    {
      name: 'Apples',
      price: 25,
      image: 'assets/images/Apples.jpg',
      benefits: [
        'Pectin fiber sweeps the gut gently',
        'Polyphenols reduce LDL oxidation',
        'Keeps you hydrated during long commutes'
      ],
      bestFor: 'Desk professionals needing portable snacks',
      avoid: 'Cold-sensitive people should avoid ice-cold apples from the fridge',
      timing: 'Best as a mid-morning bite with a handful of nuts'
    },
    {
      name: 'Oranges',
      price: 50,
      image: 'assets/images/oranges.jpg',
      benefits: [
        'Vitamin C builds resilient immunity',
        'Citrus oils uplift mood instantly',
        'Potassium keeps blood pressure balanced'
      ],
      bestFor: 'Travellers and school kids facing changing weather',
      avoid: 'Acidity-prone people should dilute the juice or eat with other foods',
      timing: 'Have it on an empty stomach at sunrise for maximum absorption'
    },
    {
      name: 'Bananas',
      price: 25,
      image: 'assets/images/bananas.jpg',
      benefits: [
        'Natural electrolytes prevent muscle cramps',
        'Vitamin B6 aids serotonin production',
        'Resistant starch feeds healthy gut bacteria'
      ],
      bestFor: 'Runners and gym-goers needing quick, gentle fuel',
      avoid: 'Those with late-night sugar cravings should avoid eating bananas before bed',
      timing: 'Eat 30 minutes before a workout or as a bedtime smoothie with nut butter'
    },
    {
      name: 'Promogranate',
      price: 25,
      image: 'assets/images/promogranate.jpg',
      benefits: [
        'Polyphenols support healthy haemoglobin',
        'Seeds provide zinc for clear skin',
        'Natural anti-inflammatory action soothes joints'
      ],
      bestFor: 'People recovering from illnesses or preparing for exams',
      avoid: 'Constipated individuals should chew seeds well to avoid discomfort',
      timing: 'Sprinkle arils on morning yogurt bowls or evening chaats'
    },
    {
      name: 'Sapota',
      price: 20,
      image: 'assets/images/Sapota.jpg',
      benefits: [
        'Fructose-rich pulp satisfies sweet cravings naturally',
        'Tannins calm irritable bowels',
        'Vitamin E nourishes dry skin'
      ],
      bestFor: 'Growing children and ultra-active teens needing calorie-dense snacks',
      avoid: 'People on strict low-carb plans should limit portions',
      timing: 'Blend into bedtime milkshakes for sustained energy'
    },
    {
      name: 'Pineapple',
      price: 8,
      image: 'assets/images/Pineapple.jpg',
      benefits: [
        'Bromelain enzymes ease bloating',
        'Manganese supports bone density',
        'Tropical sweetness keeps you hydrated'
      ],
      bestFor: 'Holiday detoxers and heavy-meal eaters needing digestive relief',
      avoid: 'Expectant mothers should restrict overripe pineapple',
      timing: 'Serve post-lunch to aid digestion'
    },
    {
      name: 'Watermelon',
      price: 8,
      image: 'assets/images/water melon.jpg',
      benefits: [
        'Citrulline improves blood circulation',
        'Over 90% water cools heat strokes',
        'Natural sugars refresh without heaviness'
      ],
      bestFor: 'Outdoor workers and athletes training under the sun',
      avoid: 'Diabetics should pair with protein to slow absorption',
      timing: 'Ideal as a chilled afternoon snack during summers'
    },
    {
      name: 'Papaya',
      price: 7,
      image: 'assets/images/papaya.jpg',
      benefits: [
        'Papain enzymes keep digestion effortless',
        'Beta-carotene supports immune defence',
        'Soft fiber eases constipation gently'
      ],
      bestFor: 'Elders and people on antibiotic courses',
      avoid: 'Pregnant women should avoid raw green papaya preparations',
      timing: 'Have on empty stomach before breakfast for best detox'
    },
    {
      name: 'Guava',
      price: 20,
      image: 'assets/images/guava.jpg',
      benefits: [
        'Twice the vitamin C of oranges to fight infections',
        'Crunchy seeds deliver low-calorie fiber',
        'Chromium helps balance blood sugar'
      ],
      bestFor: 'Teenagers with acne issues and diabetics wanting tangy snacks',
      avoid: 'Sensitive teeth folks should avoid biting into overripe guavas',
      timing: 'Slice for evening salads with chaat masala'
    }
  ],
  grains: [
    {
      name: 'Chickpea',
      price: 40,
      image: 'assets/images/chickpeas.jpg',
      benefits: [
        'Slow-digesting starch keeps you satiated for hours',
        'Plant protein supports muscle repair for vegetarians',
        'Mineral-rich skins aid steady blood sugar'
      ],
      bestFor: 'Weight-watchers and office goers needing hearty salads',
      avoid: 'People with severe IBS should soak and cook thoroughly to avoid bloating',
      timing: 'Roast for tea-time snacks or pressure cook for lunch chole'
    },
    {
      name: 'Green Lentil',
      price: 25,
      image: 'assets/images/green lentils.jpg',
      benefits: [
        'Low glycemic index favours diabetics',
        'Iron and folate combo rebuilds red blood cells',
        'Earthy flavor pairs well with veggies for complete meals'
      ],
      bestFor: 'Plant-based athletes and expecting mothers',
      avoid: 'People with gout flare-ups should limit large servings',
      timing: 'Simmer for dinner soups or khichdi bowls'
    },
    {
      name: 'Red lentils',
      price: 25,
      image: 'assets/images/red lentils.jpg',
      benefits: [
        'Quick cooking makes weeknight meals effortless',
        'High potassium relaxes tense muscles',
        'Naturally gluten-free base for dosa batters'
      ],
      bestFor: 'Busy parents planning baby-friendly meals',
      avoid: 'Histamine-sensitive eaters should avoid leftovers beyond a day',
      timing: 'Best for light dinners or soothing dal after sunset'
    },
    {
      name: 'Brown lentils',
      price: 28,
      image: 'assets/images/brown lentils.jpg',
      benefits: [
        'Hearty fiber nurtures the microbiome',
        'Molybdenum aids detox enzymes',
        'Keeps you warm during monsoon soups'
      ],
      bestFor: 'Families in cooler regions wanting comfort stews',
      avoid: 'People on low-fiber diets post-surgery should wait before adding lentils',
      timing: 'Cook for weekend lunches with rice or millets'
    },
    {
      name: 'Rajma Chitra',
      price: 30,
      image: 'assets/images/rajma chitra.jpg',
      benefits: [
        'Complex carbs release energy slowly',
        'Rich in magnesium for relaxed nerves',
        'Phenolic compounds act as antioxidants'
      ],
      bestFor: 'Students needing steady energy for long study hours',
      avoid: 'Those with digestive sensitivity must soak overnight and cook well',
      timing: 'Serve at Sunday brunch with brown rice'
    },{
      name: 'Red Kidney Beans',
      price: 35,
      image: 'assets/images/red kidney beans.jpg',
      benefits: [
        'High lysine content balances cereal-based diets',
        'Fiber binds cholesterol before absorption',
        'Potassium helps manage sodium-heavy meals'
      ],
      bestFor: 'Gym-goers on vegetarian high-protein plans',
      avoid: 'People with kidney insufficiency should watch portions',
      timing: 'Ideal for protein-rich dinner burritos or rajma curry'
    },
    {
      name: 'Cowpeas',
      price: 20,
      image: 'assets/images/Cowpeas.jpg',
      benefits: [
        'Calcium-rich pulses strengthen bones',
        'Low-fat protein fits heart-friendly diets',
        'Supports gut health thanks to resistant starch'
      ],
      bestFor: 'Seniors seeking light yet nourishing dals',
      avoid: 'Gas-prone individuals should pair with cumin and asafoetida',
      timing: 'Cook for weekday lunches with steamed rice'
    },
    {
      name: 'Rice',
      price: 20,
      image: 'assets/images/rice.jpg',
      benefits: [
        'Easily digestible carbs fuel brain function',
        'Cooling grain for hot climates',
        'Acts as neutral base for spice-heavy curries'
      ],
      bestFor: 'Athletes carb-loading before events and kids needing comfort food',
      avoid: 'Prediabetics should combine with veggies and proteins',
      timing: 'Ideal for midday meals when metabolism is high'
    },
    {
      name: 'Millet',
      price: 26,
      image: 'assets/images/millet.jpg',
      benefits: [
        'Rich in silica for strong hair and nails',
        'Alkaline properties soothe acidity',
        'B-complex vitamins improve metabolism'
      ],
      bestFor: 'Gluten-free households and people with sluggish digestion',
      avoid: 'Those with thyroid issues should limit raw millet flour',
      timing: 'Use for breakfast porridges or fermented dosa batter'
    },
    {
      name: 'Barley',
      price: 30,
      image: 'assets/images/Barley.jpg',
      benefits: [
        'Beta-glucan fiber lowers LDL cholesterol',
        'Hydrating barley water cools the body',
        'Minerals assist joint lubrication'
      ],
      bestFor: 'Corporate employees needing heart-friendly lunches',
      avoid: 'People with celiac disease must avoid barley gluten',
      timing: 'Soak overnight for morning kanji or salads'
    },
    {
      name: 'Wheat Flour',
      price: 40,
      image: 'assets/images/Wheat Flour.jpg',
      benefits: [
        'Complex carbs fuel long workdays',
        'Whole wheat bran improves bowel regularity',
        'Rich in selenium for antioxidant defense'
      ],
      bestFor: 'Families making daily rotis and sandwiches',
      avoid: 'Gluten-intolerant eaters should switch to alternative flours',
      timing: 'Knead fresh dough for breakfast parathas or dinner phulkas'
    },
    {
      name: 'Jowar Flour',
      price: 40,
      image: 'assets/images/jowar flour.png',
      benefits: [
        'Naturally gluten-free and gut-friendly',
        'High in iron for anaemia support',
        'Low glycemic index prevents sugar crashes'
      ],
      bestFor: 'People managing diabetes or wheat allergies',
      avoid: 'Those with very low appetite should mix with wheat for softness',
      timing: 'Roll rotis for lunch to stay light yet satisfied'
    },
    
  ]
};

const modal = document.getElementById('details-modal');
const modalContent = document.getElementById('modal-body');
const cartCountBadge = document.querySelectorAll('.cart-count');
const orderAlert = document.querySelector('[data-order-alert]');
const paymentTypeField = document.getElementById('payment-type');
const paymentQRField = document.querySelector('[data-payment-qr]');
let paymentWatcherAttached = false;

const STORAGE_KEY = 'pureharvest-cart';

function getCart() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Unable to parse cart', error);
    return [];
  }
}

function setCart(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  updateCartBadge();
}

function updateCartBadge() {
  const total = getCart().reduce(function (sum, item) {
    return sum + item.quantity;
  }, 0);
  Array.prototype.forEach.call(cartCountBadge, function (badge) {
    badge.textContent = total;
  });
}

function addToCart(product, quantity = 1, options = {}) {
  const cart = getCart();
  const existing = cart.find((item) => item.name === product.name);
  if (existing) {
    if (options.replace) {
      existing.quantity = quantity;
    } else {
      existing.quantity += quantity;
    }
  } else {
    cart.push({ ...product, quantity });
  }
  setCart(cart);
}

function removeFromCart(productName) {
  const cart = getCart().filter((item) => item.name !== productName);
  setCart(cart);
  renderCartItems();
}

function renderCartItems() {
  const list = document.querySelector('.cart-items');
  if (!list) return;

  const cart = getCart();
  list.innerHTML = '';
  let total = 0;

  if (!cart.length) {
    list.innerHTML = '<p>Your cart is feeling a little empty.</p>';
  } else {
    cart.forEach((item) => {
      total += item.price * item.quantity;
      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `
        <div>
          <strong>${item.name}</strong>
          <div class="qty-controls">
            <button class="qty-btn" data-action="dec" aria-label="Decrease ${item.name} quantity">−</button>
            <span class="qty-value">${item.quantity}</span>
            <button class="qty-btn" data-action="inc" aria-label="Increase ${item.name} quantity">+</button>
            <span class="qty-price">× ₹${item.price.toFixed(2)}</span>
          </div>
        </div>
        <button class="remove-btn" aria-label="Remove ${item.name}">Remove</button>
      `;
      const decBtn = row.querySelector('[data-action="dec"]');
      const incBtn = row.querySelector('[data-action="inc"]');
      const removeBtn = row.querySelector('.remove-btn');
      decBtn.addEventListener('click', () => changeQuantity(item.name, -1));
      incBtn.addEventListener('click', () => changeQuantity(item.name, 1));
      removeBtn.addEventListener('click', () => removeFromCart(item.name));
      list.appendChild(row);
    });
  }

  const totalField = document.querySelector('[data-cart-total]');
  if (totalField) {
    totalField.textContent = `₹${total.toFixed(2)}`;
  }

  if (orderAlert) {
    if (!cart.length) {
      orderAlert.classList.add('active');
      orderAlert.textContent = 'Add items to cart and choose a payment type to place the order.';
    } else {
      orderAlert.classList.remove('active');
    }
  }
}

function changeQuantity(productName, delta) {
  const cart = getCart();
  const index = cart.findIndex((item) => item.name === productName);
  if (index === -1) return;

  cart[index].quantity += delta;
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }
  setCart(cart);
  renderCartItems();
}

function renderProducts(pageKey) {
  const grid = document.querySelector('.card-grid');
  if (!grid || !products[pageKey]) return;

  products[pageKey].forEach((item) => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p class="price">₹${item.price.toFixed(2)} / 250g</p>
      <div class="qty-controls card-qty">
        <button class="qty-btn" data-action="dec" aria-label="Decrease ${item.name} quantity">−</button>
        <span class="qty-value">1</span>
        <button class="qty-btn" data-action="inc" aria-label="Increase ${item.name} quantity">+</button>
      </div>
      <div class="card-actions">
        <button class="btn btn-primary">Add to cart</button>
        <button class="btn btn-outline">More details</button>
      </div>
    `;

    const qtyValue = card.querySelector('.card-qty .qty-value');
    card.querySelector('.card-qty [data-action="dec"]').addEventListener('click', () => {
      const current = parseInt(qtyValue.textContent, 10);
      if (current > 1) qtyValue.textContent = current - 1;
    });
    card.querySelector('.card-qty [data-action="inc"]').addEventListener('click', () => {
      const current = parseInt(qtyValue.textContent, 10);
      qtyValue.textContent = current + 1;
    });

    card.querySelector('.btn-primary').addEventListener('click', () => {
      const count = parseInt(qtyValue.textContent, 10) || 1;
      addToCart(item, count, { replace: true });
      qtyValue.textContent = '1';
    });
    card.querySelector('.btn-outline').addEventListener('click', () => openModal(item));
    grid.appendChild(card);
  });
}

function openModal(product) {
  if (!modal || !modalContent) return;
  modalContent.innerHTML = `
    <h2>${product.name}</h2>
    <p class="price">₹${product.price.toFixed(2)}</p>
    <h3>Benefits</h3>
    <ul>
      ${product.benefits.map((benefit) => `<li>${benefit}</li>`).join('')}
    </ul>
    <p><strong>Great for:</strong> ${product.bestFor}</p>
    <p><strong>Avoid if:</strong> ${product.avoid}</p>
    <p><strong>Best time:</strong> ${product.timing}</p>
  `;
  modal.classList.add('active');
}

function initModal() {
  if (!modal) return;
  modal.addEventListener('click', (evt) => {
    if (evt.target.classList.contains('modal') || evt.target.closest('.modal-close')) {
      modal.classList.remove('active');
    }
  });
}

function setupCategoryToggle() {
  // Try multiple approaches to find the elements
  const toggle = document.querySelector('.category-toggle');
  const panel = document.querySelector('.category-panel');
  
  console.log('Elements found:', { 
    toggle: !!toggle, 
    panel: !!panel,
    toggleElement: toggle,
    panelElement: panel
  });
  
  if (!toggle || !panel) {
    console.error('Category toggle elements not found!');
    return;
  }

  // Remove any existing listeners
  toggle.removeEventListener('click', handleToggle);
  
  // Add new listener
  function handleToggle(e) {
    e.preventDefault();
    e.stopPropagation();
    console.log('Toggle button clicked!');
    
    // Toggle the active class
    const isActive = panel.classList.contains('active');
    console.log('Panel was active:', isActive);
    
    if (isActive) {
      panel.classList.remove('active');
      console.log('Panel deactivated');
    } else {
      panel.classList.add('active');
      console.log('Panel activated');
    }
    
    console.log('Panel classes now:', panel.className);
  }
  
  toggle.addEventListener('click', handleToggle);
  
  // Close panel when clicking outside
  document.addEventListener('click', function closePanel(e) {
    if (!panel.contains(e.target) && e.target !== toggle) {
      panel.classList.remove('active');
    }
  });
  
  console.log('Category toggle setup complete');
}

function setupCartForm() {
  const form = document.querySelector('#order-form');
  if (!form) return;
  const confirmation = document.querySelector('.order-confirmation');

  form.addEventListener('submit', (evt) => {
    evt.preventDefault();
    const cart = getCart();
    if (!cart.length) {
      alert('Please add items to your cart before placing an order.');
      return;
    }
    const data = Object.fromEntries(new FormData(form).entries());
    if (!data.paymentType) {
      alert('Please select a payment type.');
      return;
    }
    if (confirmation) {
      confirmation.classList.add('active');
      const paymentSummary = data.paymentType === 'online'
        ? 'Online / UPI (QR scanned)'
        : 'Cash on Delivery';
      confirmation.innerHTML = `
        <h3>Order Confirmed</h3>
        <p>Thank you, ${data.customerName}! We are preparing your PureHarvest hamper.</p>
        <p><strong>Delivery slot:</strong> ${data.deliveryWindow}</p>
        <p><strong>Address:</strong> ${data.address}</p>
        <p>We have also sent details to ${data.email}.</p>
        <p><strong>Payment:</strong> ${paymentSummary}</p>
      `;
    }
    form.reset();
    setCart([]);
    renderCartItems();
    togglePaymentQR();
  });
}

function setupPaymentTypeWatcher() {
  if (!paymentTypeField || !paymentQRField) return;
  if (!paymentWatcherAttached) {
    paymentTypeField.addEventListener('change', togglePaymentQR);
    paymentWatcherAttached = true;
  }
  togglePaymentQR();
}

function togglePaymentQR() {
  if (!paymentTypeField || !paymentQRField) return;
  if (paymentTypeField.value === 'online') {
    paymentQRField.classList.add('active');
  } else {
    paymentQRField.classList.remove('active');
  }
}

function setupContactForm() {
  const form = document.querySelector('#contact-form');
  if (!form) return;
  const status = document.getElementById('contact-status');

  form.addEventListener('submit', (evt) => {
    evt.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    if (status) {
      status.classList.add('active');
      status.textContent = `Thanks ${data.contactName}, we will reach out at ${data.contactEmail} within a few hours.`;
    }
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM Content Loaded - Setting up page');
  const page = document.body.dataset.page;
  console.log('Current page:', page);
  updateCartBadge();
  setupCategoryToggle();
  initModal();
  renderProducts(page);
  renderCartItems();
  setupCartForm();
  setupPaymentTypeWatcher();
  setupContactForm();
  console.log('Page setup complete');
});

