'use strict';

(() => {
  const form = document.querySelector('#contactForm');
  if (!form) return;

  const status = document.querySelector('#contactStatus');
  const fields = {
    name: document.querySelector('#contactName'),
    email: document.querySelector('#contactEmail'),
    phone: document.querySelector('#contactPhone'),
    subject: document.querySelector('#contactSubject'),
    message: document.querySelector('#contactMessage')
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const body = [
      `Nom : ${fields.name.value.trim()}`,
      `E-mail : ${fields.email.value.trim()}`,
      `Téléphone : ${fields.phone.value.trim() || 'Non renseigné'}`,
      '',
      fields.message.value.trim()
    ].join('\n');
    const subject = `Contact Réparatek : ${fields.subject.value.trim()}`;
    const query = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    status.textContent = 'Votre messagerie va s’ouvrir avec le message prérempli. Vérifiez-le puis appuyez sur « Envoyer ».';
    window.location.href = `mailto:reparateklorient@gmail.com?${query}`;
  });
})();
