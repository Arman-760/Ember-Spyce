/* ============================================================
   EMBER & SPICE — app.js
   Cinematic Food Cart Restaurant — All Interactivity
   ============================================================ */

'use strict';

/* ---- DATA ---- */
const DISHES = [
  // Burgers
  { id: 1,  cat: 'burgers',  emoji: '🍔', name: 'Smoky Ember Burger',      price: 12.99, rating: '4.9 ★', desc: 'Double smash patty, aged cheddar, house ember sauce, crispy onions', badge: 'Best Seller', tags: ['Classic'] },
  { id: 2,  cat: 'burgers',  emoji: '🥩', name: 'Fire Brisket Stack',       price: 15.49, rating: '4.8 ★', desc: '12hr smoked brisket, jalapeño slaw, chipotle aioli, brioche bun',  badge: 'Chef Pick',  tags: ['Spicy'] },
  { id: 3,  cat: 'burgers',  emoji: '🌱', name: 'Garden Blaze Burger',      price: 11.99, rating: '4.7 ★', desc: 'Black bean patty, avocado, roasted peppers, herb mayo, whole wheat bun', badge: null,        tags: ['Vegan'] },
  { id: 4,  cat: 'burgers',  emoji: '🍗', name: 'Crispy Spice Chicken',     price: 13.49, rating: '4.8 ★', desc: 'Nashville-style crispy chicken, honey drizzle, pickle slaw, toasted bun', badge: 'Hot 🌶️',  tags: ['Spicy'] },
  // Tacos
  { id: 5,  cat: 'tacos',    emoji: '🌮', name: 'Mango Chili Tacos',        price: 10.99, rating: '5.0 ★', desc: 'Grilled shrimp, mango salsa, chili crema, micro cilantro — 3 pcs', badge: 'Fan Fav',   tags: ['Seafood'] },
  { id: 6,  cat: 'tacos',    emoji: '🥙', name: 'Ember Carnitas',           price: 11.49, rating: '4.9 ★', desc: 'Slow-braised pork, caramelized onion, charred tomatillo salsa, cotija', badge: null,       tags: ['Classic'] },
  { id: 7,  cat: 'tacos',    emoji: '🌯', name: 'Crispy Fish Tacos',        price: 12.49, rating: '4.7 ★', desc: 'Beer-battered cod, chipotle slaw, lime crema, pico de gallo — 2 pcs', badge: null,       tags: ['Seafood'] },
  // Bowls
  { id: 8,  cat: 'bowls',    emoji: '🥗', name: 'Spice Route Bowl',         price: 13.99, rating: '4.8 ★', desc: 'Saffron rice, roasted chickpeas, harissa lamb, tzatziki, sumac', badge: 'New',        tags: ['Hearty'] },
  { id: 9,  cat: 'bowls',    emoji: '🍱', name: 'Seoul Fusion Bowl',         price: 14.49, rating: '4.9 ★', desc: 'Gochujang beef, sesame rice, kimchi, cucumber ribbons, sunny-side egg', badge: 'Trending', tags: ['Asian Fusion'] },
  { id: 10, cat: 'bowls',    emoji: '🥙', name: 'Mediterranean Power',      price: 12.99, rating: '4.7 ★', desc: 'Falafel, hummus, tabbouleh, olives, warm pita — fully vegan', badge: null,        tags: ['Vegan'] },
  // Sides
  { id: 11, cat: 'sides',    emoji: '🍟', name: 'Ember Truffle Fries',      price: 5.99,  rating: '4.9 ★', desc: 'Hand-cut fries, black truffle oil, parmesan, fresh herbs', badge: 'Must Try',  tags: ['Classic'] },
  { id: 12, cat: 'sides',    emoji: '🌽', name: 'Street Corn',              price: 4.99,  rating: '4.8 ★', desc: 'Elote-style charred corn, cotija, lime, tajín, mayo drizzle', badge: null,       tags: ['Vegetarian'] },
  { id: 13, cat: 'sides',    emoji: '🥟', name: 'Spicy Dumplings',          price: 7.99,  rating: '4.7 ★', desc: 'Pan-fried pork & ginger dumplings with chili oil dipping sauce — 6 pcs', badge: 'New',  tags: ['Spicy'] },
  { id: 14, cat: 'sides',    emoji: '🧅', name: 'Onion Rings Royale',       price: 5.49,  rating: '4.6 ★', desc: 'Thick-cut beer-battered onion rings, smoky dipping sauce', badge: null,       tags: ['Classic'] },
  // Drinks
  { id: 15, cat: 'drinks',   emoji: '🧃', name: 'Passion Ember Lemonade',   price: 4.49,  rating: '4.8 ★', desc: 'Fresh-squeezed lemonade with passionfruit, mint, chili rim', badge: 'Signature', tags: ['Cold'] },
  { id: 16, cat: 'drinks',   emoji: '🍵', name: 'Masala Chai',              price: 3.99,  rating: '4.9 ★', desc: 'Traditional spiced milk tea — served hot or iced', badge: null,        tags: ['Hot/Cold'] },
  { id: 17, cat: 'drinks',   emoji: '🥤', name: 'Watermelon Mint Cooler',   price: 4.29,  rating: '4.7 ★', desc: 'Blended watermelon, mint, lime, soda water — zero sugar', badge: null,        tags: ['Cold'] },
  // Desserts
  { id: 18, cat: 'desserts', emoji: '🍨', name: 'Saffron Kulfi',            price: 6.49,  rating: '4.9 ★', desc: 'Traditional Indian ice cream — saffron, pistachio, rose water', badge: 'Exotic',    tags: ['Sweet'] },
  { id: 19, cat: 'desserts', emoji: '🍰', name: 'Burnt Basque Cheesecake',  price: 7.99,  rating: '5.0 ★', desc: 'Creamy Spanish-style cheesecake with caramel top, berry coulis', badge: 'Top Rated', tags: ['Sweet'] },
  { id: 20, cat: 'desserts', emoji: '🍫', name: 'Lava Ember Cake',          price: 8.49,  rating: '4.8 ★', desc: 'Warm chocolate lava cake, vanilla ice cream, caramel drizzle', badge: 'Indulgent', tags: ['Sweet'] },
];

const GALLERY_ITEMS = [
  { emoji: '🍔', label: 'Smoky Ember Burger', size: 'tall' },
  { emoji: '🌮', label: 'Mango Chili Tacos',  size: 'normal' },
  { emoji: '🔥', label: 'Open-Fire Cooking',   size: 'normal' },
  { emoji: '🥗', label: 'Spice Route Bowl',    size: 'tall' },
  { emoji: '🍟', label: 'Truffle Fries',       size: 'normal' },
  { emoji: '🧃', label: 'Ember Lemonade',      size: 'normal' },
  { emoji: '🍨', label: 'Saffron Kulfi',       size: 'tall' },
  { emoji: '🥩', label: 'Fire Brisket Stack',  size: 'normal' },
  { emoji: '🍰', label: 'Basque Cheesecake',   size: 'normal' },
  { emoji: '🌯', label: 'Fish Tacos',          size: 'normal' },
  { emoji: '🍱', label: 'Seoul Fusion Bowl',   size: 'tall' },
  { emoji: '🍫', label: 'Lava Ember Cake',     size: 'normal' },
];

const FEATURED_IDS = [1, 5, 9, 18, 11, 19];

/* ---- AI KNOWLEDGE BASE ---- */
const AI_KB = {
  greetings: ['hello', 'hi', 'hey', 'howdy', 'hola', 'good morning', 'good afternoon', 'good evening'],
  menu_inquiry: ['menu', 'dish', 'food', 'eat', 'order', 'available', 'serve', 'offer'],
  price_inquiry: ['price', 'cost', 'how much', 'cheap', 'expensive', 'affordable', 'budget'],
  best_dishes: ['best', 'popular', 'recommend', 'favorite', 'top', 'must try', 'signature'],
  veg_inquiry: ['vegetarian', 'vegan', 'plant', 'meat-free', 'veggie', 'no meat'],
  spicy_inquiry: ['spicy', 'hot', 'chili', 'fire', 'pepper'],
  location: ['location', 'where', 'address', 'find', 'near', 'visit', 'map'],
  hours: ['open', 'close', 'hours', 'time', 'when', 'schedule', 'timing'],
  thanks: ['thank', 'thanks', 'thx', 'appreciate', 'great', 'awesome', 'perfect'],
  allergen: ['allerg', 'gluten', 'nut', 'dairy', 'lactose', 'celiac', 'intoleran'],
  catering: ['catering', 'event', 'party', 'bulk', 'large order', 'wedding', 'corporate'],
  drink: ['drink', 'beverage', 'juice', 'water', 'soda', 'chai', 'lemonade', 'cooler'],
  dessert: ['dessert', 'sweet', 'cake', 'ice cream', 'kulfi', 'cheesecake', 'chocolate'],
};

function getAIResponse(msg) {
  const m = msg.toLowerCase().trim();

  if (AI_KB.greetings.some(g => m.includes(g)))
    return "Hey! 👋 Welcome to Ember & Spice! I'm here to help you find the perfect meal. Want to explore our menu, check prices, or hear about today's specials?";

  if (AI_KB.thanks.some(t => m.includes(t)))
    return "You're so welcome! 😊 Is there anything else I can help you with? Our kitchen is always ready to impress!";

  if (AI_KB.best_dishes.some(b => m.includes(b)))
    return "Our absolute must-tries: 🔥\n\n🍔 <strong>Smoky Ember Burger</strong> — $12.99 (Best Seller!)\n🌮 <strong>Mango Chili Tacos</strong> — $10.99 (5.0 Stars!)\n🥗 <strong>Seoul Fusion Bowl</strong> — $14.49 (Trending)\n🍰 <strong>Burnt Basque Cheesecake</strong> — $7.99 (Top Rated)\n\nAny of these catch your eye?";

  if (AI_KB.price_inquiry.some(p => m.includes(p)))
    return "Here's a quick price guide:\n\n🍔 Burgers: $11.99 – $15.49\n🌮 Tacos: $10.99 – $12.49\n🥗 Bowls: $12.99 – $14.49\n🍟 Sides: $4.99 – $7.99\n🥤 Drinks: $3.99 – $4.49\n🍨 Desserts: $6.49 – $8.49\n\nGreat value for artisan street food! 💚";

  if (AI_KB.veg_inquiry.some(v => m.includes(v)))
    return "We have some amazing plant-based options! 🌿\n\n🌱 <strong>Garden Blaze Burger</strong> — $11.99 (Vegan)\n🥙 <strong>Mediterranean Power Bowl</strong> — $12.99 (Vegan)\n🌽 <strong>Street Corn</strong> — $4.99 (Vegetarian)\n🌮 Tacos can be made veggie on request!\n\nAll freshly made with zero compromise on flavor!";

  if (AI_KB.spicy_inquiry.some(s => m.includes(s)))
    return "Love the heat? 🌶️ Here's what packs a punch:\n\n🥩 <strong>Fire Brisket Stack</strong> — $15.49 (Jalapeño slaw!)\n🍗 <strong>Crispy Spice Chicken</strong> — $13.49 (Nashville-style!)\n🌮 <strong>Mango Chili Tacos</strong> — $10.99 (Chili crema!)\n🥟 <strong>Spicy Dumplings</strong> — $7.99 (Chili oil!)\n\nWant mild or extra hot? Just ask our chefs! 🔥";

  if (AI_KB.location.some(l => m.includes(l)))
    return "We have 3 carts across the city! 📍\n\n1️⃣ <strong>Downtown Cart</strong> — Maple & 5th Ave (Mon–Sat, 11am–9pm)\n2️⃣ <strong>Riverside Market</strong> — Riverfront Plaza, Stall 12 (Daily, 10am–8pm)\n3️⃣ <strong>University Row</strong> — Near Central Library (Mon–Fri, 8am–6pm)\n\nWe'll see you there! 🚶";

  if (AI_KB.hours.some(h => m.includes(h)))
    return "Here are our opening hours: ⏰\n\n📍 Downtown: Mon–Sat, 11am–9pm\n📍 Riverside: Daily, 10am–8pm\n📍 University Row: Mon–Fri, 8am–6pm\n\nWe're generally open 7 days! Check the Contact page for real-time updates.";

  if (AI_KB.allergen.some(a => m.includes(a)))
    return "Your safety matters most to us! 🙏\n\nWe can accommodate many dietary restrictions. Please:\n• Ask our staff directly at the cart for full ingredient lists\n• Note that our kitchen handles <strong>nuts, gluten, dairy & shellfish</strong>\n• Many dishes can be modified — just ask!\n\nFor urgent allergies, call us before visiting.";

  if (AI_KB.catering.some(c => m.includes(c)))
    return "We'd love to cater your event! 🎉\n\nOur catering packages cover:\n✅ Corporate events & office lunches\n✅ Weddings & private parties\n✅ Food truck pop-ups at your venue\n✅ Custom menus available\n\nPlease visit the <strong>Contact</strong> page and select 'Catering Request' — our team will get back within 24 hours!";

  if (AI_KB.drink.some(d => m.includes(d)))
    return "Cool down with our drinks! 🥤\n\n🧃 <strong>Passion Ember Lemonade</strong> — $4.49 (Signature!)\n🍵 <strong>Masala Chai</strong> — $3.99 (Hot or Iced)\n🥤 <strong>Watermelon Mint Cooler</strong> — $4.29 (Zero Sugar)\n\nAll made fresh to order!";

  if (AI_KB.dessert.some(d => m.includes(d)))
    return "Save room for dessert! 🍰\n\n🍨 <strong>Saffron Kulfi</strong> — $6.49 (Exotic!)\n🍰 <strong>Burnt Basque Cheesecake</strong> — $7.99 (⭐ Top Rated)\n🍫 <strong>Lava Ember Cake</strong> — $8.49 (Indulgent!)\n\nTreat yourself — you deserve it! 😍";

  if (AI_KB.menu_inquiry.some(mi => m.includes(mi)))
    return "Our full menu has 20+ incredible dishes across 6 categories:\n\n🍔 Burgers • 🌮 Tacos • 🥗 Bowls • 🍟 Sides • 🥤 Drinks • 🍨 Desserts\n\nHead to the <strong>Menu</strong> page to browse everything with photos and prices! Need a personalized rec? Just tell me what you're in the mood for! 😊";

  return "Great question! 🤔 I'm not quite sure about that, but our staff at any Ember & Spice cart will be happy to help.\n\nOr try asking me about:\n• 🍔 Menu recommendations\n• 💰 Prices\n• 📍 Our locations\n• 🥗 Vegetarian options\n• 🌶️ Spicy dishes\n• 🎉 Catering";
}

/* ====================================================
   INIT
   ==================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initCursor();
  initTheme();
  initNavbar();
  initParticles();
  renderFeatured();
  renderMenu();
  renderGallery();
  initTestimonials();
  initScrollReveal();
  initAI();
  initContactForm();
  initLightbox();
});

/* ---- LOADER ---- */
function initLoader() {
  const fill = document.getElementById('loaderFill');
  const loader = document.getElementById('loader');
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 18 + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => { loader.classList.add('hidden'); }, 400);
    }
    fill.style.width = progress + '%';
  }, 80);
}

/* ---- CURSOR GLOW ---- */
function initCursor() {
  const glow = document.getElementById('cursorGlow');
  let mx = -300, my = -300;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    glow.style.left = mx + 'px';
    glow.style.top  = my + 'px';
  });
  document.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { glow.style.opacity = '1'; });
}

/* ---- THEME ---- */
function initTheme() {
  const toggle = document.getElementById('themeToggle');
  const saved = localStorage.getItem('ember-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('ember-theme', next);
    showToast(next === 'dark' ? '🌙 Dark mode on' : '☀️ Light mode on');
  });
}

/* ---- NAVBAR ---- */
function initNavbar() {
  const navbar  = document.getElementById('navbar');
  const ham     = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  });

  ham.addEventListener('click', () => {
    ham.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close menu on link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      ham.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Navigation
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const page = link.getAttribute('data-page');
      navigateTo(page);
    });
  });
}

/* ---- NAVIGATION ---- */
window.navigateTo = function(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

  const target = document.getElementById(pageId);
  if (target) {
    target.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.querySelectorAll(`.nav-link[data-page="${pageId}"]`).forEach(l => l.classList.add('active'));

  // Re-trigger scroll reveal for the new page
  setTimeout(checkReveal, 100);
};

/* ---- PARTICLES ---- */
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 6 + 2;
    p.style.cssText = `
      width: ${size}px; height: ${size}px;
      left: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 15 + 10}s;
      animation-delay: ${Math.random() * 15}s;
      opacity: ${Math.random() * 0.5 + 0.1};
    `;
    container.appendChild(p);
  }
}

/* ---- RENDER FEATURED ---- */
function renderFeatured() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;
  const featured = DISHES.filter(d => FEATURED_IDS.includes(d.id));
  grid.innerHTML = featured.map(d => dishCardHTML(d)).join('');
  addDishCardListeners(grid);
}

/* ---- RENDER MENU ---- */
function renderMenu() {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;
  grid.innerHTML = DISHES.map(d => menuItemHTML(d)).join('');

  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-cat');
      document.querySelectorAll('.menu-item').forEach(item => {
        if (cat === 'all' || item.getAttribute('data-cat') === cat) {
          item.classList.remove('hidden');
          item.style.animation = 'fadeSlideUp 0.4s ease both';
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  addMenuItemListeners(grid);
}

/* ---- RENDER GALLERY ---- */
function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;
  grid.innerHTML = GALLERY_ITEMS.map((item, i) => `
    <div class="gallery-item ${item.size === 'tall' ? 'gallery-tall' : ''}" data-label="${item.label}" style="animation-delay: ${i * 0.05}s">
      <span class="gallery-emoji">${item.emoji}</span>
      <div class="gallery-overlay">
        <span class="gallery-label">${item.label}</span>
      </div>
    </div>
  `).join('');

  // Style for tall items
  const style = document.createElement('style');
  style.textContent = `.gallery-tall { padding: 3rem 2rem; }`;
  document.head.appendChild(style);
}

/* ---- DISH CARD HTML ---- */
function dishCardHTML(d) {
  return `
    <div class="dish-card scroll-reveal" data-id="${d.id}" role="button" tabindex="0" aria-label="${d.name}">
      <div class="dish-card-img">
        <span class="dish-emoji">${d.emoji}</span>
        ${d.badge ? `<span class="dish-badge">${d.badge}</span>` : ''}
      </div>
      <div class="dish-card-body">
        <h3 class="dish-name">${d.name}</h3>
        <p class="dish-desc">${d.desc}</p>
        <div class="dish-footer">
          <div>
            <span class="dish-price">$${d.price.toFixed(2)}</span>
            <br/><span class="dish-rating">${d.rating}</span>
          </div>
          <button class="dish-add-btn" onclick="addToOrder(event, '${d.name}', ${d.price})">+ Add</button>
        </div>
      </div>
    </div>
  `;
}

/* ---- MENU ITEM HTML ---- */
function menuItemHTML(d) {
  const isSpicy = d.tags.includes('Spicy');
  return `
    <div class="menu-item scroll-reveal" data-cat="${d.cat}" data-id="${d.id}">
      <div class="menu-item-img">
        <span class="emoji">${d.emoji}</span>
        ${d.badge ? `<span class="dish-badge">${d.badge}</span>` : ''}
      </div>
      <div class="menu-item-body">
        <h3 class="menu-item-name">${d.name}</h3>
        <p class="menu-item-desc">${d.desc}</p>
        <div class="menu-item-footer">
          <span class="menu-item-price">$${d.price.toFixed(2)}</span>
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap">
            ${d.tags.map(t => `<span class="menu-tag ${isSpicy && t === 'Spicy' ? 'spicy' : ''}">${t}</span>`).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ---- LISTENERS ---- */
function addDishCardListeners(grid) {
  grid.querySelectorAll('.dish-card').forEach(card => {
    card.addEventListener('click', e => {
      if (e.target.classList.contains('dish-add-btn')) return;
      const id = parseInt(card.getAttribute('data-id'));
      openLightbox(id);
    });
    card.addEventListener('keydown', e => { if (e.key === 'Enter') card.click(); });
  });
}

function addMenuItemListeners(grid) {
  grid.querySelectorAll('.menu-item').forEach(card => {
    card.addEventListener('click', () => {
      const id = parseInt(card.getAttribute('data-id'));
      openLightbox(id);
    });
  });
}

/* ---- LIGHTBOX ---- */
function initLightbox() {
  const lb    = document.getElementById('lightbox');
  const close = document.getElementById('lbClose');
  close.addEventListener('click', closeLightbox);
  lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
}

function openLightbox(id) {
  const d  = DISHES.find(x => x.id === id);
  if (!d) return;
  const lb = document.getElementById('lightbox');
  const content = document.getElementById('lbContent');
  content.innerHTML = `
    <span class="lb-emoji">${d.emoji}</span>
    <h2 class="lb-name">${d.name}</h2>
    <p class="lb-desc">${d.desc}</p>
    <div class="lb-price">$${d.price.toFixed(2)}</div>
    <div style="display:flex;gap:0.5rem;justify-content:center;flex-wrap:wrap;margin-bottom:1.5rem">
      ${d.tags.map(t => `<span class="menu-tag">${t}</span>`).join('')}
    </div>
    <div style="display:flex;gap:1rem;justify-content:center">
      <button class="btn-primary" onclick="addToOrder(event,'${d.name}',${d.price});closeLightbox()">Add to Order</button>
      <button class="btn-ghost" onclick="closeLightbox()">Close</button>
    </div>
  `;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

window.closeLightbox = function() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
};

/* ---- ADD TO ORDER ---- */
window.addToOrder = function(e, name, price) {
  if (e) e.stopPropagation();
  showToast(`✅ ${name} added — $${price.toFixed(2)}`);
};

/* ---- TESTIMONIALS ---- */
function initTestimonials() {
  const track   = document.getElementById('testimonialTrack');
  const dotsEl  = document.getElementById('tDots');
  const cards   = track ? track.querySelectorAll('.testimonial-card') : [];
  let current   = 0;

  if (!track || cards.length === 0) return;

  // Create dots
  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 't-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Testimonial ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsEl.appendChild(dot);
  });

  function goTo(idx) {
    current = (idx + cards.length) % cards.length;
    const cardW = cards[0].offsetWidth + 24; // gap
    track.style.transform = `translateX(-${current * cardW}px)`;
    document.querySelectorAll('.t-dot').forEach((d, i) => d.classList.toggle('active', i === current));
  }

  document.getElementById('tPrev').addEventListener('click', () => goTo(current - 1));
  document.getElementById('tNext').addEventListener('click', () => goTo(current + 1));

  // Auto-advance
  setInterval(() => goTo(current + 1), 4500);
}

/* ---- SCROLL REVEAL ---- */
function initScrollReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  function observe() {
    document.querySelectorAll('.scroll-reveal, .why-card').forEach(el => {
      if (!el.classList.contains('visible')) {
        const delay = el.getAttribute('data-delay');
        if (delay) el.style.transitionDelay = delay + 'ms';
        observer.observe(el);
      }
    });
  }

  observe();
  // Re-observe on page change
  window.observeScrollReveal = observe;
}

function checkReveal() {
  if (window.observeScrollReveal) window.observeScrollReveal();
}

/* ---- AI ASSISTANT ---- */
function initAI() {
  const openBtn  = document.getElementById('openAI');
  const closeBtn = document.getElementById('closeAI');
  const panel    = document.getElementById('aiAssistant');
  const input    = document.getElementById('aiInput');
  const sendBtn  = document.getElementById('aiSend');

  openBtn.addEventListener('click', () => { panel.classList.add('open'); input.focus(); });
  closeBtn.addEventListener('click', () => panel.classList.remove('open'));

  sendBtn.addEventListener('click', handleAIInput);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') handleAIInput(); });
}

function handleAIInput() {
  const input = document.getElementById('aiInput');
  const msg   = input.value.trim();
  if (!msg) return;
  input.value = '';
  appendUserMsg(msg);
  showTyping();
  setTimeout(() => {
    removeTyping();
    appendBotMsg(getAIResponse(msg));
  }, 900 + Math.random() * 600);
}

window.sendQuickPrompt = function(msg) {
  appendUserMsg(msg);
  showTyping();
  setTimeout(() => {
    removeTyping();
    appendBotMsg(getAIResponse(msg));
  }, 800 + Math.random() * 500);
};

function appendUserMsg(text) {
  const msgs = document.getElementById('aiMessages');
  const div  = document.createElement('div');
  div.className = 'ai-msg user';
  div.innerHTML = `<div class="msg-bubble">${escapeHtml(text)}</div><span class="msg-avatar">👤</span>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function appendBotMsg(html) {
  const msgs = document.getElementById('aiMessages');
  const div  = document.createElement('div');
  div.className = 'ai-msg bot';
  div.innerHTML = `<span class="msg-avatar">🤖</span><div class="msg-bubble">${html}</div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function showTyping() {
  const msgs = document.getElementById('aiMessages');
  const div  = document.createElement('div');
  div.className = 'ai-msg bot typing-msg';
  div.innerHTML = `<span class="msg-avatar">🤖</span><div class="msg-bubble"><div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div></div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function removeTyping() {
  const t = document.querySelector('.typing-msg');
  if (t) t.remove();
}

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

/* ---- CONTACT FORM ---- */
function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    form.classList.add('hidden');
    success.classList.remove('hidden');
    showToast('✅ Message sent! We\'ll reply within 24 hours.');
  });
}

/* ---- NEWSLETTER ---- */
window.subscribeNewsletter = function() {
  const input = document.getElementById('nlEmail');
  const val   = input ? input.value.trim() : '';
  if (!val || !val.includes('@')) {
    showToast('⚠️ Please enter a valid email.');
    return;
  }
  input.value = '';
  showToast('🎉 You\'re subscribed! Watch your inbox for specials.');
};

/* ---- TOAST ---- */
function showToast(msg) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove('show'), 3000);
}
