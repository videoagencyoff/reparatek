'use strict';

(() => {
  const form = document.querySelector('#refurbRequestForm');
  if (!form) return;

  const status = document.querySelector('#refurbRequestStatus');
  const fields = {
    brand: form.elements.namedItem('brand'),
    model: form.elements.namedItem('model'),
    capacity: form.elements.namedItem('capacity'),
    firstName: form.elements.namedItem('firstName'),
    lastName: form.elements.namedItem('lastName')
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const value = (field) => field.value.trim();
    const fullName = `${value(fields.firstName)} ${value(fields.lastName)}`;
    const subject = `Demande d’achat d’un appareil reconditionné : ${value(fields.brand)} ${value(fields.model)}`;
    const body = [
      'Demande d’achat d’un appareil reconditionné',
      `Prénom et nom : ${fullName}`,
      `Marque souhaitée : ${value(fields.brand)}`,
      `Modèle souhaité : ${value(fields.model)}`,
      `Capacité souhaitée : ${value(fields.capacity)}`
    ].join('\n');

    status.textContent = 'Votre messagerie va s’ouvrir avec la demande préremplie. Vérifiez-la puis appuyez sur « Envoyer ».';
    window.location.href = `mailto:reparateklorient@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();
