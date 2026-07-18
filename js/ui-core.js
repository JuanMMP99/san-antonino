const UICore = {
  currentLang: localStorage.getItem('lang') || 'es',

  init() {
    this.injectWhatsAppWidget(); 
    this.injectHeaderAndFooter();
    this.setupLanguageButtons();
    this.setupAnimations();
    document.dispatchEvent(new CustomEvent('langChanged', { detail: this.currentLang }));
  },

  injectHeaderAndFooter() {
    const header = document.querySelector('header');
    const footer = document.querySelector('footer');
    const data = CONFIG[this.currentLang];

    if (header) {
      header.innerHTML = `
        <nav class="navbar navbar-expand-lg fixed-top navbar-editorial" aria-label="Navegación Taller">
          <div class="container">
            <a class="navbar-brand navbar-brand-editorial" href="index.html">${data.taller.name}</a>
            <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
              <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse justify-content-end" id="navbarNav">
              <ul class="navbar-nav gap-lg-3 align-items-lg-center">
                <li class="nav-item"><a class="nav-link nav-link-editorial" href="index.html">${data.nav.home}</a></li>
                <li class="nav-item"><a class="nav-link nav-link-editorial" href="nosotros.html">${data.nav.about}</a></li>
                <li class="nav-item"><a class="nav-link nav-link-editorial" href="alebrijes.html">${data.nav.catalog}</a></li>
                <li class="nav-item"><a class="nav-link nav-link-editorial" href="visitanos.html">${data.nav.visit}</a></li>
                <li class="nav-item ms-lg-3 d-flex gap-2">
                  <button class="btn btn-sm py-1 px-2 border-0 btn-lang ${this.currentLang === 'es' ? 'fw-bold border-bottom rounded-0' : 'opacity-50'}" data-lang="es">ES</button>
                  <span class="text-muted opacity-50">|</span>
                  <button class="btn btn-sm py-1 px-2 border-0 btn-lang ${this.currentLang === 'en' ? 'fw-bold border-bottom rounded-0' : 'opacity-50'}" data-lang="en">EN</button>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      `;
    }

    if (footer) {
      footer.innerHTML = `
        <div class="container py-5 text-center">
          <h2 class="font-editorial mb-3 fs-3">${data.taller.name}</h2>
          <p class="text-muted small">${data.taller.subtitle}</p>
          <div class="d-flex justify-content-center gap-4 my-4">
            <a href="${CONFIG.social.instagram}" target="_blank" class="text-dark text-decoration-none small tracking-wider uppercase">Instagram</a>
            <a href="${CONFIG.social.facebook}" target="_blank" class="text-dark text-decoration-none small tracking-wider uppercase">Facebook</a>
          </div>
          <p class="small text-muted mb-0 mt-5">${data.ui.copyright}</p>
        </div>
      `;
    }

    this.translateWhatsAppWidget();
  },

  injectWhatsAppWidget() {
    if (document.getElementById('wa-widget')) return;

    const widget = document.createElement('div');
    widget.className = 'whatsapp-widget-container';
    widget.id = 'wa-widget';
    widget.innerHTML = `
      <div class="wa-popup shadow" id="wa-popup">
        <div class="wa-popup-header d-flex justify-content-between align-items-center">
          <div class="d-flex align-items-center gap-2">
            <div class="wa-avatar"><i class="bi bi-palette-fill"></i></div>
            <div>
              <h6 class="m-0 fw-bold" id="wa-header-title"></h6>
              <span class="wa-status" id="wa-header-status"></span>
            </div>
          </div>
          <button class="btn-close btn-close-white btn-sm" id="close-popup" aria-label="Cerrar"></button>
        </div>
        <div class="wa-popup-body">
          <div class="wa-bubble received">
            <p class="m-0" id="wa-bubble-text"></p>
          </div>
        </div>
        <div class="wa-popup-footer p-3 bg-white">
          <a href="#" class="btn btn-wa w-100 fw-bold d-flex align-items-center justify-content-center gap-2 py-2" id="wa-widget-btn" target="_blank">
            <i class="bi bi-whatsapp"></i> <span id="wa-btn-text-popup"></span>
          </a>
        </div>
      </div>
      <button class="whatsapp-btn shadow" id="wa-main-trigger" aria-label="Contacto de WhatsApp">
        <i class="bi bi-whatsapp"></i>
        <span class="btn-text" id="wa-trigger-text"></span>
      </button>
    `;

    document.body.appendChild(widget);
    this.setupWhatsAppEvents();
  },

  translateWhatsAppWidget() {
    const titleEl = document.getElementById('wa-header-title');
    if (!titleEl) return; 

    const isEs = this.currentLang === 'es';
    
    titleEl.textContent = isEs ? "Taller de Bordados" : "Embroidery Workshop";
    document.getElementById('wa-header-status').textContent = isEs ? "En línea - Respuesta inmediata" : "Online - Immediate response";
    document.getElementById('wa-bubble-text').textContent = isEs 
      ? "¡Hola! 🌸 ¿Tienes alguna duda sobre nuestras blusas bordadas o te gustaría agendar una experiencia vivencial en San Antonino?" 
      : "Hello! 🌸 Do you have any questions about our embroidered blouses or would you like to schedule an immersive workshop experience in San Antonino?";
    document.getElementById('wa-btn-text-popup').textContent = isEs ? "Chatear Ahora" : "Chat Now";
    document.getElementById('wa-trigger-text').textContent = isEs ? "Escríbenos" : "Contact us";

    let phone = "9515018100"; 
    if (typeof CONFIG !== 'undefined' && CONFIG.contact && CONFIG.contact.phone) {
      phone = CONFIG.contact.phone;
    }
    
    const msg = isEs 
      ? "Hola, me gustaría obtener más información sobre las prendas bordadas y las visitas al taller." 
      : "Hello, I would like to get more information about the embroidered garments and workshop visits.";
    
    document.getElementById('wa-widget-btn').href = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  },

  setupWhatsAppEvents() {
    const trigger = document.getElementById('wa-main-trigger');
    const popup = document.getElementById('wa-popup');
    const close = document.getElementById('close-popup');

    if (!trigger || !popup || !close) return;

    trigger.addEventListener('click', (e) => { e.stopPropagation(); popup.classList.toggle('show'); });
    close.addEventListener('click', (e) => { e.stopPropagation(); popup.classList.remove('show'); });
    popup.addEventListener('click', (e) => e.stopPropagation());
    document.addEventListener('click', () => popup.classList.remove('show'));

    setTimeout(() => { if (!popup.classList.contains('show')) popup.classList.add('show'); }, 6000);
  },

  setupLanguageButtons() {
    document.querySelectorAll('.btn-lang').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const selectedLang = e.target.getAttribute('data-lang');
        if(selectedLang === this.currentLang) return;
        
        this.currentLang = selectedLang;
        localStorage.setItem('lang', selectedLang);
        document.documentElement.lang = selectedLang;

        this.injectHeaderAndFooter();
        this.setupLanguageButtons(); 
        document.dispatchEvent(new CustomEvent('langChanged', { detail: selectedLang }));
      });
    });
  },

  setupAnimations() {
    const elements = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('is-visible');
      });
    }, { threshold: 0.1 });
    elements.forEach(el => observer.observe(el));
  }
};

document.addEventListener('DOMContentLoaded', () => { UICore.init(); });