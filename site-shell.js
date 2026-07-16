(() => {
  const body = document.body;
  const current = body.dataset.nav || '';
  const active = key => current === key ? ' class="is-active" aria-current="page"' : '';

  const header = `
    <header class="site-header" id="top">
      <a class="brand" href="index.html" aria-label="Dott. Daniele Franco, torna alla homepage">
        <strong>DOTT. DANIELE FRANCO</strong>
        <span>ODONTOIATRIA / ROMA PRATI</span>
      </a>
      <nav class="desktop-nav" aria-label="Navigazione principale">
        <a href="index.html"${active('home')}>HOME</a>
        <a href="chi-siamo.html"${active('doctor')}>IL MEDICO</a>
        <a href="servizi.html"${active('services')}>VISITE E CURE</a>
        <a href="index.html#studio">STUDIO</a>
      </nav>
      <a class="header-phone" href="tel:+390633336602">06 333 6602</a>
      <button class="header-book" type="button" data-booking-open>RICHIEDI UNA VISITA <span aria-hidden="true">↗</span></button>
      <button class="menu-toggle" type="button" aria-label="Apri il menu" aria-expanded="false" aria-controls="mobileMenu"><span></span><span></span></button>
      <nav class="mobile-menu" id="mobileMenu" aria-label="Navigazione mobile" aria-hidden="true">
        <a href="index.html">Home <span>01</span></a>
        <a href="chi-siamo.html">Il medico <span>02</span></a>
        <a href="servizi.html">Visite e cure <span>03</span></a>
        <a href="index.html#studio">Studio <span>04</span></a>
        <a href="#prenota" data-booking-open>Richiedi visita <span>05</span></a>
        <a class="mobile-menu__book" href="#prenota" data-booking-open>RICHIEDI UNA VISITA ↗</a>
      </nav>
      <span class="scroll-progress" aria-hidden="true"></span>
    </header>`;

  const footer = `
    <footer class="site-footer">
      <div class="footer__brand">Dott. Daniele Franco<br><span>ODONTOIATRIA / ROMA PRATI</span></div>
      <div>
        <p>VIA DARDANELLI 46 / 00195 ROMA</p>
        <p>ALBO ODONTOIATRI ROMA / N. 298</p>
        <p>P.IVA 08082620587</p>
      </div>
      <nav aria-label="Navigazione footer">
        <a href="index.html">HOME</a>
        <a href="chi-siamo.html">IL MEDICO</a>
        <a href="servizi.html">VISITE E CURE</a>
        <a href="index.html#studio">CONTATTI</a>
      </nav>
      <div class="footer__legal"><span>© 2026 DOTT. DANIELE FRANCO</span><span>ANTEPRIMA RISERVATA</span></div>
    </footer>
    <div class="mobile-actions" aria-label="Azioni rapide">
      <a href="tel:+390633336602">CHIAMA</a>
      <a href="#prenota" data-booking-open>RICHIEDI ↗</a>
    </div>`;

  body.insertAdjacentHTML('afterbegin', header);
  body.insertAdjacentHTML('beforeend', footer);
})();
