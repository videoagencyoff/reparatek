'use strict';

(() => {
  const form = document.querySelector('#tradeinForm');
  if (!form) return;

  const catalogue = window.REPARATEK_DATA;
  if (!catalogue || !catalogue.brandsByCategory) {
    throw new Error('Le catalogue des appareils est indisponible pour le formulaire de reprise.');
  }

  const deviceType = form.elements.namedItem('deviceType');
  const brand = form.elements.namedItem('brand');
  const brandOtherField = document.querySelector('#otherBrandField');
  const brandOther = form.elements.namedItem('brandOther');
  const model = form.elements.namedItem('model');
  const modelOptions = document.querySelector('#deviceModelOptions');
  const result = document.querySelector('#tradeinResult');
  const summary = document.querySelector('#tradeinSummary');
  const copyButton = document.querySelector('#copyTradeinSummary');
  const copyStatus = document.querySelector('#tradeinCopyStatus');

  const populateBrands = () => {
    const brands = catalogue.brandsByCategory[deviceType.value];
    if (!Array.isArray(brands)) {
      throw new Error(`Catégorie d’appareil inconnue : ${deviceType.value}`);
    }

    brand.replaceChildren(new Option('Choisir une marque', ''));
    brands.forEach((item) => brand.add(new Option(item.name, item.id)));
    brandOtherField.hidden = true;
    brandOther.required = false;
    brandOther.value = '';
    model.value = '';
    modelOptions.replaceChildren();
  };

  const updateModels = () => {
    const selectedBrand = catalogue.brandsByCategory[deviceType.value]
      .find((item) => item.id === brand.value);
    const usesOtherBrand = Boolean(selectedBrand && selectedBrand.id.startsWith('other-'));

    brandOtherField.hidden = !usesOtherBrand;
    brandOther.required = usesOtherBrand;
    if (!usesOtherBrand) brandOther.value = '';
    modelOptions.replaceChildren();
    if (!selectedBrand) return;

    selectedBrand.models.forEach((item) => {
      modelOptions.append(new Option(item.name, item.name));
    });
  };

  deviceType.addEventListener('change', populateBrands);
  brand.addEventListener('change', updateModels);
  populateBrands();

  const params = new URLSearchParams(window.location.search);
  const requestedDeviceType = params.get('deviceType');
  if (requestedDeviceType === 'phone' || requestedDeviceType === 'tablet') {
    deviceType.value = requestedDeviceType;
    populateBrands();
  }
  const requestedBrand = params.get('brand');
  if (catalogue.brandsByCategory[deviceType.value].some((item) => item.id === requestedBrand)) {
    brand.value = requestedBrand;
    updateModels();
    model.value = params.get('model') || '';
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const selectedBrand = catalogue.brandsByCategory[deviceType.value]
      .find((item) => item.id === brand.value);
    const brandName = selectedBrand.id.startsWith('other-')
      ? brandOther.value.trim()
      : selectedBrand.name;
    const value = (name) => form.elements.namedItem(name).value.trim();
    const selectLabel = (name) => {
      const field = form.elements.namedItem(name);
      return field.options[field.selectedIndex].textContent;
    };

    summary.value = [
      'Demande de reprise Réparatek',
      `Nom : ${value('fullName')}`,
      `Téléphone : ${value('phone')}`,
      `E-mail : ${value('email') || 'non renseigné'}`,
      `Type d’appareil : ${selectLabel('deviceType')}`,
      `Marque : ${brandName}`,
      `Modèle : ${value('model')}`,
      `État de l’écran : ${selectLabel('screenCondition')}`,
      `État extérieur : ${selectLabel('bodyCondition')}`,
      `Fonctionnement : ${selectLabel('workingCondition')}`,
      `Batterie : ${selectLabel('batteryCondition')}`,
      `Compte propriétaire : ${selectLabel('accountCondition')}`,
      `Accessoires : ${selectLabel('accessories')}`,
      `Précisions : ${value('details') || 'aucune'}`
    ].join('\n');

    result.hidden = false;
    copyStatus.textContent = '';
    result.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  copyButton.addEventListener('click', async () => {
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        summary.focus();
        summary.select();
        copyStatus.textContent = 'Copie automatique indisponible : le récapitulatif est sélectionné, copiez-le manuellement.';
        return;
      }

      await navigator.clipboard.writeText(summary.value);
      copyStatus.textContent = 'Récapitulatif copié.';
    } catch (error) {
      console.error('Impossible de copier le récapitulatif de reprise.', error);
      summary.focus();
      summary.select();
      copyStatus.textContent = 'Copie automatique impossible : le récapitulatif est sélectionné, copiez-le manuellement.';
    }
  });
})();
