/* ======================= GiftAura App Core =======================
   Shared across every page: data store, cart/wishlist/auth state,
   header/footer rendering, toast notifications, theme.
   Persistence uses localStorage — this is a front-end demo only;
   there is no real backend, payment gateway, or database behind it.
==================================================================== */

const GA = (function(){

  function unsplash(id, w=500){ return `https://images.unsplash.com/${id}?w=${w}&q=75&auto=format&fit=crop`; }

  /* ---------------- DATA ---------------- */
  const PRODUCTS = [
    {id:'p1', name:'Golden Hour Hamper', cat:'Birthday', price:2499, was:2999, rating:5, reviews:128, img:'photo-1513201099705-a9746e1e201f', badge:'Best Seller', desc:'A radiant hamper of gourmet chocolates, scented candles and a handwritten card, wrapped in gold satin ribbon.'},
    {id:'p2', name:'Rosé Bloom Bouquet', cat:'Anniversary', price:1799, was:0, rating:4, reviews:64, img:'photo-1490750967868-88aa4486c946', badge:'New', desc:'Two dozen fresh rose stems in blush pink, finished with eucalyptus and a satin wrap.'},
    {id:'p3', name:'Velvet Truffle Box', cat:'Chocolates', price:999, was:1299, rating:5, reviews:212, img:'photo-1548907040-4baa419345d3', badge:'-23%', desc:'24 handcrafted Belgian truffles in a velvet-lined keepsake box.'},
    {id:'p4', name:'Cuddle Bear Deluxe', cat:'Baby Gifts', price:1349, was:0, rating:5, reviews:97, img:'photo-1522771930-78848d9293e8', badge:'', desc:'A oversized plush bear paired with a soft muslin wrap, perfect for a new arrival.'},
    {id:'p5', name:'Engraved Keepsake Set', cat:'Personalized', price:1899, was:0, rating:4, reviews:53, img:'photo-1513885535751-8b9238bd345d', badge:'New', desc:'A walnut keepsake box, engraved with initials or a short message of your choice.'},
    {id:'p6', name:'Diwali Dry Fruit Hamper', cat:'Festival', price:2199, was:2599, rating:5, reviews:176, img:'photo-1512909006721-3d6018887383', badge:'-15%', desc:'Premium dry fruits, festive diyas and traditional sweets in a decorative tray.'},
    {id:'p7', name:'Boardroom Gift Crate', cat:'Corporate', price:3299, was:0, rating:4, reviews:41, img:'photo-1607344645866-009c320b63e0', badge:'', desc:'A branded wooden crate with premium coffee, notebook and desk accessories — ideal for bulk corporate orders.'},
    {id:'p8', name:'Candlelight Wedding Set', cat:'Wedding', price:2899, was:0, rating:5, reviews:88, img:'photo-1519741497674-611481863552', badge:'Best Seller', desc:'A set of hand-poured candles, dried florals and a keepsake card box for the newlyweds.'},
    {id:'p9', name:'Blush Peony Basket', cat:'Anniversary', price:2199, was:2499, rating:4, reviews:39, img:'photo-1518895949257-7621c3c786d7', badge:'-12%', desc:'A woven basket of peonies and garden roses in soft blush tones.'},
    {id:'p10', name:'Rakhi Sweets Combo', cat:'Festival', price:1299, was:0, rating:5, reviews:61, img:'photo-1567696911980-2eed69a46042', badge:'', desc:'A rakhi set paired with a box of assorted mithai and dry fruits.'},
    {id:'p11', name:'Personalized Photo Mug', cat:'Personalized', price:499, was:699, rating:4, reviews:145, img:'photo-1481833761820-0509d3217039', badge:'-28%', desc:'A ceramic mug printed with your favourite photo and a short caption.'},
    {id:'p12', name:'Christmas Cookie Jar', cat:'Festival', price:899, was:0, rating:5, reviews:72, img:'photo-1513297887119-d46091b24bfa', badge:'New', desc:'A glass jar of hand-iced Christmas cookies with a festive ribbon tie.'},
  ];

  const CATEGORIES = [
    {name:'Birthday', img:'photo-1530103862676-de8c9debad1d'},
    {name:'Anniversary', img:'photo-1518895949257-7621c3c786d7'},
    {name:'Wedding', img:'photo-1519741497674-611481863552'},
    {name:"Valentine's", img:'photo-1518199266791-5375a83190b7'},
    {name:'Baby Shower', img:'photo-1522771930-78848d9293e8'},
    {name:'Corporate', img:'photo-1607344645866-009c320b63e0'},
    {name:'Personalized', img:'photo-1513885535751-8b9238bd345d'},
    {name:'Festival Gifts', img:'photo-1512909006721-3d6018887383'},
    {name:'Flowers', img:'photo-1490750967868-88aa4486c946'},
    {name:'Chocolates', img:'photo-1548907040-4baa419345d3'},
  ];

  const RECIPIENTS = [
    {name:'Him', img:'photo-1507003211169-0a1dd7228f2d'},
    {name:'Her', img:'photo-1494790108377-be9c29b29330'},
    {name:'Kids', img:'photo-1503457574465-52ac30d33da5'},
    {name:'Parents', img:'photo-1476703993599-0035a21b17a9'},
    {name:'Friends', img:'photo-1529156069898-49953e39b3ac'},
    {name:'Couples', img:'photo-1518199266791-5375a83190b7'},
  ];

  const FESTIVALS = [
    {name:'Diwali Hampers', desc:'Dry fruits, diyas & sweets', img:'photo-1512909006721-3d6018887383'},
    {name:'Christmas Gifts', desc:'Ornaments, cookies & cocoa', img:'photo-1513297887119-d46091b24bfa'},
    {name:'Rakhi Specials', desc:'Rakhi sets with sweets', img:'photo-1567696911980-2eed69a46042'},
  ];

  const TESTIMONIALS = [
    {text:"The hamper arrived exactly on time and looked even better than the photos. My mother-in-law was thrilled.", name:'Ananya R.', role:'Anniversary order', img:'photo-1494790108377-be9c29b29330'},
    {text:"Ordered a corporate gifting batch for 40 clients — every box was consistent and beautifully packed.", name:'Karan M.', role:'Corporate gifting', img:'photo-1507003211169-0a1dd7228f2d'},
    {text:"The personalization on the keepsake box made it feel like it was made just for my sister.", name:'Priya S.', role:'Birthday gift', img:'photo-1438761681033-6461ffad8d80'},
  ];

  const BLOG_POSTS = [
    {title:'10 Thoughtful Gifts for a First Anniversary', tag:'Gift Guides', excerpt:'From personalized keepsakes to fresh blooms, here are ideas that feel considered rather than generic.', img:'photo-1518895949257-7621c3c786d7', date:'Jul 2, 2026'},
    {title:'How to Choose Corporate Gifts Clients Actually Keep', tag:'Corporate', excerpt:'Skip the branded pen. A short framework for gifts that build goodwill instead of clutter.', img:'photo-1607344645866-009c320b63e0', date:'Jun 24, 2026'},
    {title:'A Season-by-Season Guide to Festival Hampers', tag:'Festivals', excerpt:'What to send for Diwali, Rakhi and Christmas — and how far in advance to order.', img:'photo-1512909006721-3d6018887383', date:'Jun 10, 2026'},
  ];

  const FAQS = [
    {q:'How long does delivery take?', a:'Standard delivery takes 2–4 business days across most cities, and same-day delivery is available in select metros if ordered before 2pm.'},
    {q:'Can I customize a hamper?', a:'Yes — most hampers can be customized with a personal note, added items, or swapped contents. Look for the "Personalize" option on the product page.'},
    {q:'What is your return policy?', a:'Perishable items like flowers and food cannot be returned, but damaged or incorrect orders are replaced free of charge. See our Refund Policy for details.'},
    {q:'Do you deliver internationally?', a:'Currently we deliver within India, with select international destinations available for hampers and personalized gifts.'},
    {q:'Is cash on delivery available?', a:'Yes, COD is available on orders under ₹5,000 in serviceable pincodes, alongside card, UPI and net banking.'},
  ];

  const COUPONS = { 'GIFT10': 0.10, 'WELCOME15': 0.15, 'FESTIVE20': 0.20 };

  /* ---------------- STORAGE ---------------- */
  const LS = {
    cart: 'ga_cart', wishlist: 'ga_wishlist', user: 'ga_user', theme: 'ga_theme',
    coupon: 'ga_coupon', orders: 'ga_orders'
  };

  function safeGet(key, fallback){
    try{ const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch(e){ return fallback; }
  }
  function safeSet(key, val){
    try{ localStorage.setItem(key, JSON.stringify(val)); }catch(e){ /* storage unavailable (e.g. sandboxed preview) */ }
  }

  function getCart(){ return safeGet(LS.cart, []); }
  function setCart(cart){ safeSet(LS.cart, cart); updateBadges(); }
  function getWishlist(){ return safeGet(LS.wishlist, []); }
  function setWishlist(w){ safeSet(LS.wishlist, w); updateBadges(); }
  function getUser(){ return safeGet(LS.user, null); }
  function setUser(u){ safeSet(LS.user, u); }
  function getCoupon(){ return safeGet(LS.coupon, null); }
  function setCoupon(c){ safeSet(LS.coupon, c); }
  function getOrders(){ return safeGet(LS.orders, []); }
  function setOrders(o){ safeSet(LS.orders, o); }

  function findProduct(id){ return PRODUCTS.find(p=>p.id===id); }

  /* ---------------- CART LOGIC ---------------- */
  function addToCart(id, qty=1){
    const cart = getCart();
    const line = cart.find(l=>l.id===id);
    if(line){ line.qty += qty; } else { cart.push({id, qty}); }
    setCart(cart);
    const p = findProduct(id);
    toast(`Added "${p ? p.name : 'item'}" to cart`);
  }
  function removeFromCart(id){
    setCart(getCart().filter(l=>l.id!==id));
    toast('Removed from cart');
  }
  function updateQty(id, qty){
    const cart = getCart();
    const line = cart.find(l=>l.id===id);
    if(!line) return;
    line.qty = Math.max(1, qty);
    setCart(cart);
  }
  function cartCount(){ return getCart().reduce((n,l)=>n+l.qty,0); }
  function cartLines(){ return getCart().map(l=>({...l, product: findProduct(l.id)})).filter(l=>l.product); }
  function cartTotals(){
    const lines = cartLines();
    const subtotal = lines.reduce((s,l)=>s + l.product.price*l.qty, 0);
    const couponCode = getCoupon();
    const discountRate = couponCode && COUPONS[couponCode] ? COUPONS[couponCode] : 0;
    const discount = Math.round(subtotal*discountRate);
    const shipping = subtotal>0 ? (subtotal>1999 ? 0 : 99) : 0;
    const tax = Math.round((subtotal - discount) * 0.05);
    const total = subtotal - discount + shipping + tax;
    return {subtotal, discount, shipping, tax, total, couponCode};
  }
  function applyCoupon(code){
    code = (code||'').trim().toUpperCase();
    if(COUPONS[code]){ setCoupon(code); toast(`Coupon "${code}" applied — ${COUPONS[code]*100}% off`); return true; }
    toast('Invalid coupon code', true); return false;
  }

  /* ---------------- WISHLIST LOGIC ---------------- */
  function isWishlisted(id){ return getWishlist().includes(id); }
  function toggleWishlist(id){
    let w = getWishlist();
    if(w.includes(id)){ w = w.filter(x=>x!==id); toast('Removed from wishlist'); }
    else { w.push(id); toast('Added to wishlist'); }
    setWishlist(w);
    return w.includes(id);
  }

  /* ---------------- AUTH (demo only) ---------------- */
  function register(name, email, password){
    setUser({name, email});
    toast(`Welcome, ${name}!`);
  }
  function login(email){
    const existing = getUser();
    setUser({name: existing && existing.email===email ? existing.name : email.split('@')[0], email});
    toast('Logged in');
  }
  function logout(){ setUser(null); toast('Logged out'); }

  function placeOrder(){
    const totals = cartTotals();
    const lines = cartLines();
    if(lines.length===0) return null;
    const order = {
      id: 'GA' + Math.floor(100000 + Math.random()*899999),
      date: new Date().toLocaleDateString('en-IN', {year:'numeric', month:'short', day:'numeric'}),
      items: lines.map(l=>({name:l.product.name, qty:l.qty, price:l.product.price})),
      total: totals.total,
      status: 'processing'
    };
    const orders = getOrders(); orders.unshift(order); setOrders(orders);
    setCart([]); setCoupon(null);
    return order;
  }

  /* ---------------- TOAST ---------------- */
  function toast(msg, isError=false){
    let c = document.getElementById('toast-container');
    if(!c){ c = document.createElement('div'); c.id='toast-container'; document.body.appendChild(c); }
    const el = document.createElement('div');
    el.className = 'toast';
    el.style.background = isError ? 'var(--danger)' : 'var(--aubergine)';
    el.textContent = msg;
    c.appendChild(el);
    setTimeout(()=>{ el.style.opacity='0'; el.style.transition='opacity .3s ease'; setTimeout(()=>el.remove(), 300); }, 2600);
  }

  /* ---------------- HEADER / FOOTER ---------------- */
  const NAV_ITEMS = [
    {href:'index.html', label:'Home'},
    {href:'shop.html', label:'Shop'},
    {href:'blog.html', label:'Blog'},
    {href:'about.html', label:'About'},
    {href:'contact.html', label:'Contact'},
  ];

  function renderHeader(active){
    const header = document.getElementById('site-header');
    if(!header) return;
    const user = getUser();
    header.innerHTML = `
      <div class="container nav-row">
        <a href="index.html" class="logo">
          <svg viewBox="0 0 24 24" fill="none"><path d="M12 7c-2 0-3-1.5-3-3s1-2.5 3-2.5 3 1.5 3 2.5-1 3-3 3z" stroke="var(--gold)" stroke-width="1.4"/><path d="M12 7v14M4 11h16v10H4z" stroke="var(--gold)" stroke-width="1.4"/></svg>
          GiftAura
        </a>
        <nav class="nav-links">
          ${NAV_ITEMS.map(n=>`<a href="${n.href}" class="${active===n.href?'active':''}">${n.label}</a>`).join('')}
        </nav>
        <div class="nav-search">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="var(--ink)" stroke-width="1.6"/><path d="M21 21l-4.3-4.3" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round"/></svg>
          <input type="text" id="navSearchInput" placeholder="Search gifts...">
        </div>
        <div class="nav-icons">
          <button class="theme-toggle" id="themeToggle">Dark mode</button>
          <a href="${user?'account.html':'login.html'}" class="icon-link" title="${user?'My Account':'Login'}">
            <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="3.6" stroke="var(--ink)" stroke-width="1.5"/><path d="M4.5 20c1.4-3.6 4.3-5.5 7.5-5.5s6.1 1.9 7.5 5.5" stroke="var(--ink)" stroke-width="1.5" stroke-linecap="round"/></svg>
          </a>
          <a href="wishlist.html" class="icon-link" title="Wishlist">
            <svg viewBox="0 0 24 24" fill="none"><path d="M12 20s-7-4.5-9.3-9A5 5 0 0112 6a5 5 0 019.3 5c-2.3 4.5-9.3 9-9.3 9z" stroke="var(--ink)" stroke-width="1.5"/></svg>
            <span class="icon-badge" id="wishBadge">0</span>
          </a>
          <a href="cart.html" class="icon-link" title="Cart">
            <svg viewBox="0 0 24 24" fill="none"><path d="M3 4h2l2.4 12.4A2 2 0 009.36 18h7.3a2 2 0 001.96-1.6L20 8H6" stroke="var(--ink)" stroke-width="1.5" stroke-linecap="round"/><circle cx="10" cy="21" r="1.4" fill="var(--ink)"/><circle cx="17" cy="21" r="1.4" fill="var(--ink)"/></svg>
            <span class="icon-badge" id="cartBadge">0</span>
          </a>
          <div class="mobile-toggle" id="mobileToggle">☰</div>
        </div>
      </div>
      <div class="nav-links-mobile container" id="mobileNav">
        ${NAV_ITEMS.map(n=>`<a href="${n.href}">${n.label}</a>`).join('')}
        <a href="${user?'account.html':'login.html'}">${user?'My Account':'Login'}</a>
        <a href="wishlist.html">Wishlist</a>
        <a href="cart.html">Cart</a>
      </div>
    `;
    document.getElementById('mobileToggle').addEventListener('click', ()=>{
      document.getElementById('mobileNav').classList.toggle('open');
    });
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    const searchInput = document.getElementById('navSearchInput');
    searchInput.addEventListener('keydown', (e)=>{
      if(e.key==='Enter' && searchInput.value.trim()){
        window.location.href = 'shop.html?q=' + encodeURIComponent(searchInput.value.trim());
      }
    });
    updateBadges();
  }

  function renderFooter(){
    const footer = document.getElementById('site-footer');
    if(!footer) return;
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="footer-logo">🎀 GiftAura</div>
            <p style="font-size:.85rem; opacity:.75; max-width:260px;">Making every moment special — premium, hand-finished gifts delivered across India and beyond.</p>
            <div class="foot-social"><a href="#">f</a><a href="#">in</a><a href="#">ig</a></div>
          </div>
          <div><h5>Company</h5><ul><li><a href="about.html">About Us</a></li><li><a href="blog.html">Blog</a></li><li><a href="contact.html">Contact</a></li></ul></div>
          <div><h5>Support</h5><ul><li><a href="faq.html">FAQ</a></li><li><a href="shipping.html">Shipping Policy</a></li><li><a href="refund.html">Refund Policy</a></li><li><a href="account.html">Track Order</a></li></ul></div>
          <div><h5>Legal</h5><ul><li><a href="privacy.html">Privacy Policy</a></li><li><a href="terms.html">Terms of Service</a></li></ul></div>
          <div><h5>Stay in touch</h5><p style="font-size:.85rem; opacity:.75; margin-bottom:12px;">+91 98765 43210<br>hello@giftaura.com</p><p style="font-size:.85rem; opacity:.75;">Mon–Sat, 9am–8pm IST</p></div>
        </div>
        <div class="foot-bottom">
          <span>© 2026 GiftAura. All rights reserved.</span>
          <div class="pay-icons"><span>Visa</span><span>Mastercard</span><span>UPI</span><span>Razorpay</span><span>COD</span></div>
        </div>
      </div>
    `;
  }

  function updateBadges(){
    const cartBadge = document.getElementById('cartBadge');
    const wishBadge = document.getElementById('wishBadge');
    if(cartBadge) cartBadge.textContent = cartCount();
    if(wishBadge) wishBadge.textContent = getWishlist().length;
  }

  /* ---------------- THEME ---------------- */
  function initTheme(){
    const theme = safeGet(LS.theme, 'light');
    document.body.setAttribute('data-theme', theme);
    const btn = document.getElementById('themeToggle');
    if(btn) btn.textContent = theme==='dark' ? 'Light mode' : 'Dark mode';
  }
  function toggleTheme(){
    const isDark = document.body.getAttribute('data-theme')==='dark';
    const next = isDark ? 'light' : 'dark';
    document.body.setAttribute('data-theme', next);
    safeSet(LS.theme, next);
    const btn = document.getElementById('themeToggle');
    if(btn) btn.textContent = isDark ? 'Dark mode' : 'Light mode';
  }

  /* ---------------- SCROLL REVEAL ---------------- */
  function initReveal(){
    const observer = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); observer.unobserve(e.target);} });
    },{threshold:0.15});
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
  }

  /* ---------------- FORM VALIDATION HELPER ---------------- */
  function validateField(fieldEl, testFn){
    const wrap = fieldEl.closest('.form-field');
    const ok = testFn(fieldEl.value);
    wrap.classList.toggle('invalid', !ok);
    return ok;
  }
  const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const notEmpty = v => v.trim().length>0;

  /* ---------------- INIT (runs on every page) ---------------- */
  function init(activePage){
    renderHeader(activePage);
    renderFooter();
    initTheme();
    initReveal();
  }

  return {
    unsplash, PRODUCTS, CATEGORIES, RECIPIENTS, FESTIVALS, TESTIMONIALS, BLOG_POSTS, FAQS, COUPONS,
    getCart, setCart, getWishlist, setWishlist, getUser, setUser, getOrders,
    findProduct, addToCart, removeFromCart, updateQty, cartCount, cartLines, cartTotals, applyCoupon,
    isWishlisted, toggleWishlist, register, login, logout, placeOrder,
    toast, renderHeader, renderFooter, updateBadges, initTheme, toggleTheme, initReveal,
    validateField, isEmail, notEmpty, init
  };
})();
