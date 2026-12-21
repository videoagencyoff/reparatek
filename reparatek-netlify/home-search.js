'use strict';

(() => {
  const form = document.querySelector('#homeSearchForm');
  if (!form) return;

  const catalogue = window.REPARATEK_DATA;
  if (!catalogue || !catalogue.brandsByCategory || !Array.isArray(catalogue.repairs)) {
    throw new Error('Le catalogue des appareils et interventions est indisponible pour la recherche.');
  }

  const deviceType = form.elements.namedItem('deviceType');
  const brand = form.elements.namedItem('brand');
  const model = form.elements.namedItem('model');
  const intervention = form.elements.namedItem('intervention');

  const populateModels = () => {
    const selectedBrand = catalogue.brandsByCategory[deviceType.value]
      .find((item) => item.id === brand.value);

    model.replaceChildren(new Option('Choisir un modèle', ''));
    model.disabled = !selectedBrand;
    if (!selectedBrand) return;

    selectedBrand.models.forEach((item) => {
      model.add(new Option(item.name, item.id));
    });
  };

  const populateInterventions = () => {
    const repairs = catalogue.repairs
      .filter((item) => item.applicableTo.includes(deviceType.value));

    intervention.replaceChildren(new Option('Choisir une intervention', ''));
    repairs.forEach((item) => intervention.add(new Option(item.name, item.id)));
    intervention.add(new Option('Reprise de mon appareil', 'reprise'));
  };

  const populateBrands = () => {
    const brands = catalogue.brandsByCategory[deviceType.value];
    if (!Array.isArray(brands)) {
      throw new Error(`Type d’appareil inconnu : ${deviceType.value}`);
    }

    brand.replaceChildren(new Option('Choisir une marque', ''));
    brands.forEach((item) => brand.add(new Option(item.name, item.id)));
    populateModels();
    populateInterventions();
  };

  deviceType.addEventListener('change', populateBrands);
  brand.addEventListener('change', populateModels);
  populateBrands();

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const selectedModel = catalogue.brandsByCategory[deviceType.value]
      .find((item) => item.id === brand.value)
      .models.find((item) => item.id === model.value);
    const params = new URLSearchParams({
      deviceType: deviceType.value,
      brand: brand.value,
      model: selectedModel.name
    });

    if (intervention.value === 'reprise') {
      window.location.href = `reprise.html?${params.toString()}`;
      return;
    }

    params.set('category', deviceType.value);
    params.set('model', model.value);
    params.set('repair', intervention.value);
    if (selectedModel.custom) params.set('customModel', selectedModel.name);
    window.location.href = `devis.html?${params.toString()}#devis`;
  });
})();
