(() => {
  const markup = `
    <dialog class="booking-dialog" id="bookingDialog" aria-labelledby="bookingDialogTitle" aria-describedby="bookingDialogIntro">
      <div class="booking-dialog__shell">
        <button class="booking-dialog__close" type="button" aria-label="Chiudi la richiesta visita" data-booking-close><span aria-hidden="true">+</span></button>

        <aside class="booking-dialog__identity">
          <p class="booking-dialog__brand">DOTT. DANIELE FRANCO<br>ODONTOIATRIA / ROMA PRATI</p>
          <h2 id="bookingDialogTitle" tabindex="-1">Richiedi <span>una visita.</span></h2>
          <p id="bookingDialogIntro">Indica le tue preferenze. Lo studio ti ricontatterà per confermare giorno e orario.</p>
          <ol class="booking-progress" aria-label="Avanzamento della richiesta">
            <li aria-current="step" data-progress="1"><span>01</span><span>MOTIVO</span></li>
            <li data-progress="2"><span>02</span><span>QUANDO</span></li>
            <li data-progress="3"><span>03</span><span>CONTATTO</span></li>
            <li data-progress="4"><span>04</span><span>RIEPILOGO</span></li>
          </ol>
        </aside>

        <div class="booking-dialog__workspace">
          <form class="booking-form" id="bookingForm" novalidate>
            <p class="booking-live" id="bookingLive" aria-live="assertive"></p>

            <section class="booking-step" data-step="1" aria-labelledby="bookingStep1Title">
              <p class="booking-step__count">01 / 04 — MOTIVO DELLA VISITA</p>
              <h3 id="bookingStep1Title" tabindex="-1">Qual è il motivo della visita?</h3>
              <p class="booking-step__intro">Seleziona il motivo generale della richiesta; i dettagli verranno approfonditi direttamente con lo studio.</p>
              <fieldset class="booking-fieldset" aria-describedby="reasonError">
                <legend>Motivo della visita</legend>
                <div class="booking-choice-grid">
                  <label class="booking-choice"><input type="radio" name="reason" value="Prima visita"><span>Prima visita</span></label>
                  <label class="booking-choice"><input type="radio" name="reason" value="Dolore o urgenza"><span>Dolore o urgenza</span></label>
                  <label class="booking-choice"><input type="radio" name="reason" value="Controllo"><span>Controllo</span></label>
                  <label class="booking-choice"><input type="radio" name="reason" value="Estetica e restauri"><span>Estetica e restauri</span></label>
                  <label class="booking-choice"><input type="radio" name="reason" value="Denti mancanti"><span>Denti mancanti</span></label>
                  <label class="booking-choice"><input type="radio" name="reason" value="Altro"><span>Altro</span></label>
                </div>
              </fieldset>
              <p class="booking-error" id="reasonError"></p>
              <p class="booking-alert" id="urgentNotice" role="alert" aria-live="polite" hidden>La richiesta online non è un servizio di emergenza. Per esigenze urgenti chiama direttamente lo studio al <a href="tel:+390633336602">06 333 6602</a>.</p>
              <div class="booking-controls"><button class="booking-next" type="button" data-next>CONTINUA <span>→</span></button></div>
            </section>

            <section class="booking-step" data-step="2" aria-labelledby="bookingStep2Title" hidden>
              <p class="booking-step__count">02 / 04 — PREFERENZA</p>
              <h3 id="bookingStep2Title" tabindex="-1">Quando preferiresti venire?</h3>
              <p class="booking-step__intro">Indica una preferenza: non rappresenta una disponibilità confermata. Lo studio verificherà la disponibilità e ti ricontatterà.</p>
              <div class="booking-preference">
                <div class="booking-field">
                  <label for="preferredDate">GIORNO PREFERITO</label>
                  <input id="preferredDate" name="preferredDate" type="date" aria-describedby="dateHelp dateError">
                  <small id="dateHelp">Dal lunedì al sabato, entro i prossimi 90 giorni. Il sabato solo al mattino.</small>
                  <p class="booking-error" id="dateError"></p>
                </div>
                <label class="booking-flexible"><input id="noPreference" name="noPreference" type="checkbox"><span>Non ho preferenze sul giorno</span></label>
              </div>
              <fieldset class="booking-fieldset booking-band" id="bookingBand" aria-describedby="bandError">
                <legend>Fascia oraria preferita</legend>
                <p class="booking-group-label">FASCIA PREFERITA</p>
                <div class="booking-choice-grid">
                  <label class="booking-choice booking-choice--compact"><input type="radio" name="timeBand" value="10:00–13:00"><span>10:00—13:00</span></label>
                  <label class="booking-choice booking-choice--compact"><input type="radio" name="timeBand" value="14:00–17:00"><span>14:00—17:00</span></label>
                  <label class="booking-choice booking-choice--compact"><input type="radio" name="timeBand" value="17:00–20:00"><span>17:00—20:00</span></label>
                </div>
                <p class="booking-error" id="bandError"></p>
              </fieldset>
              <div class="booking-controls"><button type="button" data-back>← INDIETRO</button><button class="booking-next" type="button" data-next>CONTINUA <span>→</span></button></div>
            </section>

            <section class="booking-step" data-step="3" aria-labelledby="bookingStep3Title" hidden>
              <p class="booking-step__count">03 / 04 — CONTATTO</p>
              <h3 id="bookingStep3Title" tabindex="-1">Come possiamo ricontattarti?</h3>
              <p class="booking-step__intro">Puoi provare il percorso fino al riepilogo. In questa anteprima i dati restano nel browser e non vengono inviati.</p>
              <div class="booking-contact-grid">
                <div class="booking-field"><label for="patientName">NOME E COGNOME</label><input id="patientName" name="patientName" type="text" autocomplete="name" maxlength="60" aria-describedby="nameError"><p class="booking-error" id="nameError"></p></div>
                <div class="booking-field"><label for="patientPhone">TELEFONO</label><input id="patientPhone" name="patientPhone" type="tel" autocomplete="tel" inputmode="tel" aria-describedby="phoneError"><p class="booking-error" id="phoneError"></p></div>
                <div class="booking-field"><label for="patientEmail">EMAIL <span aria-hidden="true">/ FACOLTATIVA</span></label><input id="patientEmail" name="patientEmail" type="email" autocomplete="email" aria-describedby="emailError"><p class="booking-error" id="emailError"></p></div>
              </div>
              <fieldset class="booking-fieldset booking-channel">
                <legend>Canale preferito per essere ricontattati</legend>
                <p class="booking-group-label">COME PREFERISCI ESSERE RICONTATTATO?</p>
                <div class="booking-choice-grid">
                  <label class="booking-choice booking-choice--compact"><input type="radio" name="channel" value="Telefonata" checked><span>Telefonata</span></label>
                  <label class="booking-choice booking-choice--compact"><input type="radio" name="channel" value="WhatsApp"><span>WhatsApp</span></label>
                </div>
              </fieldset>
              <label class="booking-privacy"><input id="privacyConsent" name="privacyConsent" type="checkbox" aria-describedby="privacyError"><span>Acconsento a essere ricontattato dallo studio in merito a questa richiesta.</span></label>
              <p class="booking-error" id="privacyError"></p>
              <div class="booking-controls"><button type="button" data-back>← INDIETRO</button><button class="booking-next" type="button" data-next>RIVEDI LA RICHIESTA <span>→</span></button></div>
            </section>

            <section class="booking-step" data-step="4" aria-labelledby="bookingStep4Title" hidden>
              <p class="booking-step__count">04 / 04 — RIEPILOGO</p>
              <h3 id="bookingStep4Title" tabindex="-1">Controlla prima di inviare.</h3>
              <dl class="booking-summary">
                <div><dt>MOTIVO</dt><dd id="reviewReason">—</dd><button type="button" data-go-step="1">MODIFICA</button></div>
                <div><dt>PREFERENZA</dt><dd id="reviewDate">—</dd><button type="button" data-go-step="2">MODIFICA</button></div>
                <div><dt>CONTATTO</dt><dd id="reviewContact">—</dd><button type="button" data-go-step="3">MODIFICA</button></div>
              </dl>
              <p class="booking-preview-note">Modalità anteprima: nessun dato viene inviato. Il collegamento con lo studio sarà attivato nella versione definitiva.</p>
              <div class="booking-controls"><button type="button" data-back>← INDIETRO</button><button class="booking-submit" type="submit">COMPLETA IL PERCORSO <span>→</span></button></div>
            </section>

            <section class="booking-success" id="bookingSuccess" aria-labelledby="bookingSuccessTitle" hidden>
              <div class="booking-success__mark" aria-hidden="true">✓</div>
              <h3 id="bookingSuccessTitle" tabindex="-1">Percorso <span>completato.</span></h3>
              <p>La simulazione è terminata e nessun dato è stato inviato. Per parlare subito con lo studio puoi utilizzare uno dei recapiti qui sotto.</p>
              <div class="booking-success__actions"><a href="tel:+390633336602">CHIAMA LO STUDIO <span>→</span></a><a href="https://wa.me/393476088824" target="_blank" rel="noopener">SCRIVI SU WHATSAPP <span>↗</span></a></div>
            </section>
          </form>
        </div>
      </div>
    </dialog>`;

  document.body.insertAdjacentHTML('beforeend', markup);

  const dialog = document.getElementById('bookingDialog');
  const form = document.getElementById('bookingForm');
  const live = document.getElementById('bookingLive');
  const workspace = dialog.querySelector('.booking-dialog__workspace');
  const steps = [...dialog.querySelectorAll('.booking-step')];
  const progressItems = [...dialog.querySelectorAll('[data-progress]')];
  const success = document.getElementById('bookingSuccess');
  const dateInput = document.getElementById('preferredDate');
  const noPreference = document.getElementById('noPreference');
  const bandWrap = document.getElementById('bookingBand');
  const urgentNotice = document.getElementById('urgentNotice');
  let currentStep = 1;
  let activeTrigger = null;
  let completed = false;

  const localDateString = date => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const lastDate = new Date(today);
  lastDate.setDate(lastDate.getDate() + 90);
  dateInput.min = localDateString(today);
  dateInput.max = localDateString(lastDate);

  function announce(message) {
    live.textContent = '';
    window.requestAnimationFrame(() => { live.textContent = message; });
  }

  function clearErrors(step) {
    step.querySelectorAll('.booking-error').forEach(error => { error.textContent = ''; });
    step.querySelectorAll('[aria-invalid="true"]').forEach(field => field.removeAttribute('aria-invalid'));
  }

  function showErrors(errors) {
    errors.forEach(({ field, errorId, message }) => {
      document.getElementById(errorId).textContent = message;
      field?.setAttribute('aria-invalid', 'true');
    });
    if (errors.length) {
      announce(errors[0].message);
      errors[0].field?.focus();
    }
    return errors.length === 0;
  }

  function validateStep(stepNumber) {
    const step = steps.find(item => Number(item.dataset.step) === stepNumber);
    clearErrors(step);
    const errors = [];

    if (stepNumber === 1) {
      const reason = form.querySelector('input[name="reason"]:checked');
      if (!reason) errors.push({ field: form.querySelector('input[name="reason"]'), errorId: 'reasonError', message: 'Scegli il motivo della visita per continuare.' });
    }

    if (stepNumber === 2 && !noPreference.checked) {
      const value = dateInput.value;
      if (!value) {
        errors.push({ field: dateInput, errorId: 'dateError', message: 'Indica un giorno oppure seleziona “Non ho preferenze”.' });
      } else {
        const selected = new Date(`${value}T12:00:00`);
        const weekday = selected.getDay();
        if (selected < today || selected > lastDate) errors.push({ field: dateInput, errorId: 'dateError', message: 'Scegli una data entro i prossimi 90 giorni.' });
        else if (weekday === 0) errors.push({ field: dateInput, errorId: 'dateError', message: 'Lo studio riceve dal lunedì al sabato.' });
      }
      const selectedBand = form.querySelector('input[name="timeBand"]:checked');
      if (!selectedBand) errors.push({ field: form.querySelector('input[name="timeBand"]'), errorId: 'bandError', message: 'Scegli una fascia oraria preferita.' });
      else if (dateInput.value) {
        const selected = new Date(`${dateInput.value}T12:00:00`);
        if (selected.getDay() === 6 && selectedBand.value !== '10:00–13:00') errors.push({ field: selectedBand, errorId: 'bandError', message: 'Il sabato lo studio riceve solo al mattino.' });
      }
    }

    if (stepNumber === 3) {
      const name = document.getElementById('patientName');
      const phone = document.getElementById('patientPhone');
      const email = document.getElementById('patientEmail');
      const privacy = document.getElementById('privacyConsent');
      const normalizedName = name.value.trim();
      const digits = phone.value.replace(/\D/g, '');
      const namePattern = /^[\p{L}][\p{L}\s'’\-]{1,59}$/u;
      if (!namePattern.test(normalizedName)) errors.push({ field: name, errorId: 'nameError', message: 'Inserisci nome e cognome (da 2 a 60 caratteri).' });
      if (digits.length < 9 || digits.length > 15) errors.push({ field: phone, errorId: 'phoneError', message: 'Inserisci un numero di telefono valido.' });
      if (email.value && !email.checkValidity()) errors.push({ field: email, errorId: 'emailError', message: 'Controlla l’indirizzo email inserito.' });
      if (!privacy.checked) errors.push({ field: privacy, errorId: 'privacyError', message: 'È necessario autorizzare lo studio a ricontattarti.' });
    }

    return showErrors(errors);
  }

  function formatPreferredDate() {
    if (noPreference.checked) return 'Giorno e fascia flessibili';
    const date = new Date(`${dateInput.value}T12:00:00`);
    const day = new Intl.DateTimeFormat('it-IT', { weekday: 'long', day: 'numeric', month: 'long' }).format(date);
    const band = form.querySelector('input[name="timeBand"]:checked')?.value || '';
    return `${day} / ${band}`;
  }

  function updateSummary() {
    document.getElementById('reviewReason').textContent = form.querySelector('input[name="reason"]:checked')?.value || '—';
    document.getElementById('reviewDate').textContent = formatPreferredDate();
    const channel = form.querySelector('input[name="channel"]:checked')?.value || 'Telefonata';
    document.getElementById('reviewContact').textContent = `${document.getElementById('patientName').value.trim()} / ${document.getElementById('patientPhone').value.trim()} / ${channel}`;
  }

  function renderStep(stepNumber, shouldFocus = true) {
    currentStep = stepNumber;
    success.hidden = true;
    steps.forEach(step => { step.hidden = Number(step.dataset.step) !== stepNumber; });
    progressItems.forEach(item => {
      const itemStep = Number(item.dataset.progress);
      item.toggleAttribute('aria-current', itemStep === stepNumber);
      if (itemStep === stepNumber) item.setAttribute('aria-current', 'step');
      item.classList.toggle('is-complete', itemStep < stepNumber);
    });
    if (stepNumber === 4) updateSummary();
    workspace.scrollTop = 0;
    if (shouldFocus) window.setTimeout(() => steps.find(step => Number(step.dataset.step) === stepNumber)?.querySelector('h3')?.focus(), 0);
    announce(`Passaggio ${stepNumber} di 4.`);
  }

  function syncPreference() {
    const flexible = noPreference.checked;
    dateInput.disabled = flexible;
    bandWrap.classList.toggle('is-disabled', flexible);
    bandWrap.querySelectorAll('input').forEach(input => { input.disabled = flexible; });
    if (flexible) {
      document.getElementById('dateError').textContent = '';
      document.getElementById('bandError').textContent = '';
    }
  }

  function resetFlow() {
    form.reset();
    completed = false;
    urgentNotice.hidden = true;
    syncPreference();
    steps.forEach(clearErrors);
    renderStep(1, false);
  }

  function openDialog(trigger) {
    activeTrigger = trigger.closest('.mobile-menu')
      ? document.querySelector('.menu-toggle')
      : trigger;
    if (completed) resetFlow();
    document.body.classList.add('booking-open');
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    window.setTimeout(() => document.getElementById('bookingDialogTitle').focus(), 0);
  }

  function closeDialog() {
    if (typeof dialog.close === 'function' && dialog.open) dialog.close();
    else dialog.removeAttribute('open');
    document.body.classList.remove('booking-open');
    activeTrigger?.focus();
  }

  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-booking-open]');
    if (!trigger) return;
    event.preventDefault();
    openDialog(trigger);
  });

  dialog.querySelector('[data-booking-close]').addEventListener('click', closeDialog);
  dialog.addEventListener('cancel', event => { event.preventDefault(); closeDialog(); });
  dialog.addEventListener('click', event => { if (event.target === dialog) closeDialog(); });

  form.addEventListener('change', event => {
    if (event.target.name === 'reason') urgentNotice.hidden = event.target.value !== 'Dolore o urgenza';
    if (event.target === noPreference) syncPreference();
    if (event.target.getAttribute('aria-invalid') === 'true') event.target.removeAttribute('aria-invalid');
  });

  form.addEventListener('click', event => {
    if (event.target.closest('[data-next]')) {
      if (validateStep(currentStep)) renderStep(Math.min(4, currentStep + 1));
      return;
    }
    if (event.target.closest('[data-back]')) {
      renderStep(Math.max(1, currentStep - 1));
      return;
    }
    const edit = event.target.closest('[data-go-step]');
    if (edit) renderStep(Number(edit.dataset.goStep));
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (currentStep !== 4) {
      if (validateStep(currentStep)) renderStep(Math.min(4, currentStep + 1));
      return;
    }
    updateSummary();
    completed = true;
    steps.forEach(step => { step.hidden = true; });
    progressItems.forEach(item => { item.removeAttribute('aria-current'); item.classList.add('is-complete'); });
    success.hidden = false;
    workspace.scrollTop = 0;
    window.setTimeout(() => document.getElementById('bookingSuccessTitle').focus(), 0);
    announce('Percorso di richiesta completato.');
  });

  dialog.addEventListener('keydown', event => {
    if (event.key === 'Escape' && typeof dialog.showModal !== 'function') closeDialog();
    if (event.key !== 'Tab') return;
    const focusable = [...dialog.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(element => !element.closest('[hidden]'));
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });

  syncPreference();
})();
