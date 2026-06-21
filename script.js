// Responsive Hamburger Menu
document.addEventListener("DOMContentLoaded", function () {
  // NAV MENU
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 700) navMenu.classList.remove('active');
      });
    });
  }

  // Dropdown for mobile
  document.querySelectorAll('.nav-menu > li').forEach(li => {
    const link = li.querySelector('a.nav-link');
    const dropdown = li.querySelector('.dropdown-content');
    if (link && dropdown) {
      link.addEventListener('click', (e) => {
        if (window.innerWidth < 700) {
          e.preventDefault();
          dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
        }
      });
    }
  });

  // Close nav menu on outside click (mobile)
  document.addEventListener('click', function(e){
    if(window.innerWidth < 700 && navMenu && hamburger){
      if(!navMenu.contains(e.target) && !hamburger.contains(e.target)){
        navMenu.classList.remove('active');
        document.querySelectorAll('.dropdown-content').forEach(dd => dd.style.display = 'none');
      }
    }
  });

  // Responsive collections carousels
  document.querySelectorAll('.collections-container').forEach(container => {
    const grid = container.querySelector('.collections-grid');
    const wrapper = container.querySelector('.collections-wrapper');
    let prev = container.querySelector('.collections-prev');
    let next = container.querySelector('.collections-next');
    // Only show buttons on desktop
    function toggleNav() {
      if (window.innerWidth < 900) {
        if (prev) prev.style.display = 'none';
        if (next) next.style.display = 'none';
      } else {
        if (prev) prev.style.display = 'block';
        if (next) next.style.display = 'block';
      }
    }
    toggleNav();
    window.addEventListener('resize', toggleNav);

    // Carousel scroll
    if (prev && next && wrapper) {
      prev.addEventListener('click', () => {
        wrapper.scrollBy({left: -320, behavior: 'smooth'});
      });
      next.addEventListener('click', () => {
        wrapper.scrollBy({left: 320, behavior: 'smooth'});
      });
    }
  });

  // Featured slider - basic horizontal scroll (mouse drag)
  const slides = document.querySelector('#featured-slides');
  if(slides){
    let isDown = false;
    let startX, scrollLeft;
    slides.addEventListener('mousedown', (e) => {
      isDown = true;
      slides.classList.add('active');
      startX = e.pageX - slides.offsetLeft;
      scrollLeft = slides.scrollLeft;
    });
    slides.addEventListener('mouseleave', () => {
      isDown = false;
      slides.classList.remove('active');
    });
    slides.addEventListener('mouseup', () => {
      isDown = false;
      slides.classList.remove('active');
    });
    slides.addEventListener('mousemove', (e) => {
      if(!isDown) return;
      e.preventDefault();
      const x = e.pageX - slides.offsetLeft;
      const walk = (x - startX) * 2;
      slides.scrollLeft = scrollLeft - walk;
    });
  }

  // Newsletter form validation
  document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', function(e){
      const input = form.querySelector('input[type="email"]');
      if(!input.value || !input.value.includes('@')){
        e.preventDefault();
        input.classList.add('error');
        setTimeout(()=>input.classList.remove('error'), 2000);
      }
    });
  });

  // HTML correction JS (fixing some markup if user pasted incorrect structure)
  // Fixes multiple collections-prev/next with same ID
  document.querySelectorAll('.collections-container').forEach((container, i) => {
    let prev = container.querySelector('.collections-prev');
    let next = container.querySelector('.collections-next');
    if (prev) prev.id = `collections-prev-${i}`;
    if (next) next.id = `collections-next-${i}`;
  });

  // Fix collection images that have wrong inline styles or missing style attributes
  document.querySelectorAll('.collection-image img').forEach(img => {
    img.style.width = '170px';
    img.style.height = '220px';
    img.style.objectFit = 'contain';
    img.style.display = 'block';
    img.style.margin = '0 auto';
  });

  // Fix misnamed images (example: "slide-fefature3.jpg" to "slide-feature3.jpg")
  document.querySelectorAll('img').forEach(img => {
    if(img.src.includes('slide-fefature3.jpg')) {
      img.src = img.src.replace('slide-fefature3.jpg', 'slide-feature3.jpg');
    }
  });

  // Fix typo "Hight heel" to "High heel"
  document.querySelectorAll('.dropdown-content a').forEach(a => {
    if(a.textContent.trim().toLowerCase() === 'hight heel'){
      a.textContent = 'High heel';
      a.setAttribute('href', '#hight-heel');
    }
    if(a.textContent.trim().toLowerCase() === 'snackers'){
      a.textContent = 'Sneakers';
      a.setAttribute('href', '#snacker');
    }
  });

  // ========= LOGIN / LOGOUT TOGGLE =========
  const loginBtn = document.getElementById('loginBtn');
  
  function updateLoginButton() {
    if (!loginBtn) return;
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    if (isLoggedIn) {
      loginBtn.textContent = 'Logout';
      loginBtn.style.display = 'show';
      // Remove parent link so button click doesn't go to login page
      const parentLink = loginBtn.closest('a');
      if (parentLink) {
        parentLink.removeAttribute('href');
      }
      
      loginBtn.onclick = function(e) {
        e.preventDefault();
        // Logout: clear localStorage and reload
        localStorage.removeItem('isLoggedIn');
        location.reload();
      };
    } else {
      loginBtn.textContent = 'Login';
      loginBtn.onclick = null;
      // Restore href if it was removed
      const parentLink = loginBtn.closest('a');
      if (parentLink) {
        parentLink.setAttribute('href', '/login.html');
      }
    }
  }
  
  updateLoginButton();
});

// ========= CARD CLICK MODAL (separate DOMContentLoaded) =========
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll('.collection-card').forEach(card => {
    card.addEventListener('click', function (e) {
      if (document.getElementById('card-modal-overlay')) return;

      // Get product info
      const title = card.querySelector('.collection-content h3')?.textContent || "Product";
      const priceText = card.querySelector('.collection-price')?.textContent || "From $0";
      const priceMatch = priceText.match(/(\d+(\.\d+)?)/);
      const price = priceMatch ? parseFloat(priceMatch[1]) : 0;
      const imgSrc = card.querySelector('.collection-image img')?.src || "";

      // Modal HTML
      const overlay = document.createElement('div');
      overlay.id = "card-modal-overlay";
      overlay.style.position = "fixed";
      overlay.style.top = 0;
      overlay.style.left = 0;
      overlay.style.width = "100vw";
      overlay.style.height = "100vh";
      overlay.style.background = "rgba(0,0,0,0.45)";
      overlay.style.display = "flex";
      overlay.style.justifyContent = "center";
      overlay.style.alignItems = "center";
      overlay.style.zIndex = 10000;

      const modal = document.createElement('div');
      modal.style.background = "#fff";
      modal.style.padding = "32px 24px";
      modal.style.borderRadius = "16px";
      modal.style.boxShadow = "0 8px 32px rgba(41,49,52,0.18)";
      modal.style.minWidth = "300px";
      modal.style.maxWidth = "90vw";
      modal.style.textAlign = "center";
      modal.style.position = "relative";

      modal.innerHTML = `
        <button id="close-modal-btn" style="position:absolute; top:10px; right:15px; background:none; border:none; font-size:1.5rem; color:#d81b60; cursor:pointer;">&times;</button>
        <h2 style="color:#d81b60; margin-bottom:12px;">${title}</h2>
        <div style="margin-bottom:12px;">Price: <span id="modal-price" style="color:#d81b60; font-weight:600;">$${price.toFixed(2)}</span></div>
        <div style="margin-bottom:18px;">
          Quantity: 
          <input type="number" id="modal-qty" value="1" min="1" style="width:60px; text-align:center; border-radius:8px; border:1px solid #efefef; padding:4px 7px; margin-left:5px;">
        </div>
        <div style="margin-bottom:18px;">
          Total: <span id="modal-total" style="font-weight:600; color:#444;">$${price.toFixed(2)}</span>
        </div>
        <button id="ok-modal-btn" style="padding:8px 22px; background:#d81b60; color:#fff; border:none; border-radius:20px; font-weight:600; font-size:1rem; cursor:pointer;">OK</button>
      `;

      overlay.appendChild(modal);
      document.body.appendChild(overlay);

      const qtyInput = modal.querySelector('#modal-qty');
      const totalSpan = modal.querySelector('#modal-total');
      qtyInput.addEventListener('input', function () {
        let qty = parseInt(qtyInput.value, 10);
        if (isNaN(qty) || qty < 1) qty = 1;
        qtyInput.value = qty;
        totalSpan.textContent = `$${(price * qty).toFixed(2)}`;
      });

      // Modal close handlers
      modal.querySelector('#close-modal-btn').onclick = () => overlay.remove();

      // OK button logic: show QR card
      modal.querySelector('#ok-modal-btn').onclick = function () {
        // Remove original modal
        overlay.remove();

        // Create new QR modal overlay
        const qrOverlay = document.createElement('div');
        qrOverlay.id = "qr-modal-overlay";
        qrOverlay.style.position = "fixed";
        qrOverlay.style.top = 0;
        qrOverlay.style.left = 0;
        qrOverlay.style.width = "100vw";
        qrOverlay.style.height = "100vh";
        qrOverlay.style.background = "rgba(0,0,0,0.45)";
        qrOverlay.style.display = "flex";
        qrOverlay.style.justifyContent = "center";
        qrOverlay.style.alignItems = "center";
        qrOverlay.style.zIndex = 10001;

        const qrModal = document.createElement('div');
        qrModal.style.background = "#fff";
        qrModal.style.padding = "32px 24px";
        qrModal.style.borderRadius = "16px";
        qrModal.style.boxShadow = "0 8px 32px rgba(41,49,52,0.18)";
        qrModal.style.minWidth = "300px";
        qrModal.style.maxWidth = "90vw";
        qrModal.style.textAlign = "center";
        qrModal.style.position = "relative";

        const qrImageSrc = "Images/QR.jpg";

        qrModal.innerHTML = `
          <button id="close-qr-modal-btn" style="position:absolute; top:10px; right:15px; background:none; border:none; font-size:1.5rem; color:#d81b60; cursor:pointer;">&times;</button>
          <h2 style="color:#d81b60; margin-bottom:18px;">Scan to Pay</h2>
          <div>
            <img src="${qrImageSrc}" alt="QR Code" style="width:220px; height:290px; border-radius:12px; margin-bottom:18px;">
          </div>
          <div style="margin-bottom:10px; font-weight:600;">Product: ${title}</div>
          <div style="margin-bottom:10px;">Quantity: ${qtyInput.value}</div>
          <div style="margin-bottom:16px;">Total: <span style="color:#d81b60; font-weight:600;">$${(price * qtyInput.value).toFixed(2)}</span></div>
          <button id="ok-qr-modal-btn" style="padding:8px 22px; background:#d81b60; color:#fff; border:none; border-radius:20px; font-weight:600; font-size:1rem; cursor:pointer;">OK</button>
        `;

        qrOverlay.appendChild(qrModal);
        document.body.appendChild(qrOverlay);

        qrModal.querySelector('#close-qr-modal-btn').onclick = () => qrOverlay.remove();
        qrModal.querySelector('#ok-qr-modal-btn').onclick = () => qrOverlay.remove();
        qrOverlay.onclick = e => { if (e.target === qrOverlay) qrOverlay.remove(); };
      };

      overlay.onclick = e => { if (e.target === overlay) overlay.remove(); };
    });
  });
});