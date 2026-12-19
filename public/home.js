(function () {
  const heroVideo = document.querySelector('.mhero video');
  const heroSound = document.getElementById('heroSound');
  const $ = (id) => document.getElementById(id);

  if (heroVideo && heroSound) {
    heroSound.addEventListener('click', () => {
      heroVideo.muted = !heroVideo.muted;
      heroSound.setAttribute('aria-pressed', String(!heroVideo.muted));
      heroSound.textContent = heroVideo.muted ? 'Turn sound on' : 'Turn sound off';
      if (heroVideo.paused) window.EaglebytesMedia.play(heroVideo);
    });
  }

  ready.then(() => {
    const message = $('ok');
    const sendButton = $('send');
    const contactForm = document.querySelector('.formcard');
    let formStarted = false;
    const markFormStarted = () => {
      if (formStarted) return;
      formStarted = true;
      window.EaglebytesAnalytics?.track('form_start');
    };

    contactForm?.addEventListener('input', markFormStarted);
    contactForm?.addEventListener('change', markFormStarted);
    sendButton.onclick = async () => {
      message.className = 'msg';
      message.textContent = '';
      sendButton.disabled = true;
      try {
        await api('/contact', {
          method: 'POST',
          body: {
            name: $('f1').value,
            email: $('f2').value,
            phone: $('f5').value,
            website: $('f6').value,
            website_confirm: $('hp').value,
            budget: $('f3').value,
            timeline: $('f7').value,
            message: $('f4').value,
            services: [...document.querySelectorAll('#chips input:checked')].map((input) => input.value)
          }
        });
        window.EaglebytesAnalytics?.track('form_submit');
        window.EaglebytesAnalytics?.track('generate_lead');
        message.className = 'msg ok';
        message.textContent = 'Thank you. We have your enquiry and will reply within one working day.';
        ['f1', 'f2', 'f5', 'f6', 'f4', 'hp'].forEach((id) => { $(id).value = ''; });
        document.querySelectorAll('#chips input').forEach((input) => { input.checked = false; });
      } catch (error) {
        message.textContent = error.message;
        if (error.status === 503) {
          message.append(' ', h('a', { href: 'mailto:hello@eaglebytes.in' }, 'Email us'));
        }
      }
      sendButton.disabled = false;
    };

    const enquiry = window.EAGLEBYTES_ENQUIRY_CONTEXT ?? new URLSearchParams(location.search).get('enquiry');
    delete window.EAGLEBYTES_ENQUIRY_CONTEXT;
    if (enquiry) $('f4').value = enquiry;
    if (location.hash === '#start' || enquiry) {
      setTimeout(() => $('start').scrollIntoView(), 50);
    }
  });
})();
