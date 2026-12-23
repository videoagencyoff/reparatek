// Logique interactive — Réparatek
(function () {
  'use strict';

  const DATA = window.REPARATEK_DATA;
  const STORAGE_KEY = 'reparatek_devis_v1';
  const DEVICE_ICONS = {
    phone: '<svg viewBox="0 0 48 64" fill="none" aria-hidden="true"><rect x="10" y="2.5" width="28" height="59" rx="6" stroke="currentColor" stroke-width="3"/><path d="M20 8h8" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><circle cx="24" cy="55" r="1.8" fill="currentColor"/></svg>',
    tablet: '<svg viewBox="0 0 58 64" fill="none" aria-hidden="true"><rect x="4" y="2.5" width="50" height="59" rx="5" stroke="currentColor" stroke-width="3"/><circle cx="29" cy="56" r="1.8" fill="currentColor"/></svg>'
  };
  const DEVICE_BRAND_MARKS = {
    apple: 'A',
    samsung: 'S',
    google: 'G',
    xiaomi: 'X',
    'other-phone': '+',
    oppo: 'O',
    huawei: 'H',
    oneplus: '1',
    motorola: 'M',
    honor: 'H',
    realme: 'R',
    nothing: 'N',
    sony: 'S',
    vivo: 'V',
    redmi: 'R',
    poco: 'P',
    ipad: 'A',
    'galaxy-tab': 'S',
    'xiaomi-tablet': 'X',
    'redmi-tablet': 'R',
    'lenovo-tablet': 'L',
    'huawei-tablet': 'H',
    'honor-tablet': 'H',
    'amazon-tablet': 'A',
    'surface-tablet': 'M',
    'google-tablet': 'G',
    'oneplus-tablet': '1',
    'other-tablet': '+',
    ios: 'A',
    android: 'A'
  };

  // État applicatif
  const state = {
    wizardStep: 1,
    deviceCategory: 'phone',
    brandId: null,
    modelId: null,
    selectedRepairs: new Set(),
    selectedOptions: new Set(),
    applyBonus: false,
    lastSubmittedQuote: null
  };

  // Icônes SVG minimalistes
  const ICONS = {
    screen: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 18h4"/><path d="M9 7l3 3-2 3 3 2"/></svg>',
    battery: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="18" height="10" rx="2"/><path d="M22 11v2"/><path d="M6 10v4M10 10v4"/></svg>',
    bolt: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
    shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    camera: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    speaker: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>',
    droplet: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.7l5.7 5.7a8 8 0 1 1-11.4 0z"/></svg>',
    tablet: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M12 18h.01"/></svg>',
    refresh: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M8 16H3v5"/></svg>',
    database: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
    wrench: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z"/></svg>',
    search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/></svg>',
    check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
    clock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>'
  };

  // Utilitaires DOM
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message) {
    const toast = $('#toast');
    toast.innerHTML = `${ICONS.check}<span>${escapeHtml(message)}</span>`;
    toast.classList.add('is-visible');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2600);
  }

  function getBrands() {
    return DATA.brandsByCategory[state.deviceCategory] || [];
  }

  function getCurrentBrand() {
    const brands = getBrands();
    return brands.find((b) => b.id === state.brandId) || brands[0];
  }

  function getCurrentModel() {
    const brand = getCurrentBrand();
    if (!brand) return null;
    return brand.models.find((m) => m.id === state.modelId) || brand.models[0];
  }

  function getDisplayDeviceName() {
    if (!state.brandId) return 'Choisissez une marque';
    if (!state.modelId) return 'Choisissez un modèle';

    const model = getCurrentModel();
    const customInput = $('#customModelInput');
    if (model && model.custom && customInput && customInput.value.trim()) {
      return customInput.value.trim();
    }
    return model ? model.name : 'Appareil sélectionné';
  }

  function getDeviceType(modelId) {
    return state.deviceCategory === 'tablet' || /ipad|tab|pad|tablet/i.test(modelId) ? 'tablet' : 'phone';
  }

  function renderDeviceIcon(modelId, brandId) {
    const type = getDeviceType(modelId);
    const mark = DEVICE_BRAND_MARKS[brandId] || '•';
    return `
      <span class="device-choice-image device-choice-icon device-choice-icon--${type}" aria-hidden="true">
        <span class="device-icon-glyph">${DEVICE_ICONS[type]}</span>
        <span class="device-choice-mark">${mark}</span>
      </span>`;
  }

  function formatDuration(totalMin) {
    if (totalMin <= 0) return '0 min';
    if (totalMin < 60) return `${totalMin} min`;
    const hours = Math.floor(totalMin / 60);
    const mins = totalMin % 60;
    return mins > 0 ? `${hours} h ${String(mins).padStart(2, '0')}` : `${hours} h`;
  }

  // Nettoyer les réparations/options incompatibles lors d'un changement de catégorie
  function sanitizeSelections() {
    for (const repairId of Array.from(state.selectedRepairs)) {
      const repair = DATA.repairs.find((r) => r.id === repairId);
      if (!repair || !repair.applicableTo.includes(state.deviceCategory)) {
        state.selectedRepairs.delete(repairId);
      }
    }
    for (const optId of Array.from(state.selectedOptions)) {
      const opt = DATA.options.find((o) => o.id === optId);
      if (!opt) {
        state.selectedOptions.delete(optId);
      } else if (opt.applicableTo && !opt.applicableTo.includes(state.deviceCategory)) {
        state.selectedOptions.delete(optId);
      } else if (opt.hideIfSelected && opt.hideIfSelected.some((rId) => state.selectedRepairs.has(rId))) {
        state.selectedOptions.delete(optId);
      }
    }
  }

  // Calcul complet du devis courant
  function calculateQuote() {
    const model = getCurrentModel();
    const repairs = [];
    for (const id of state.selectedRepairs) {
      const r = DATA.repairs.find((item) => item.id === id);
      if (r && r.applicableTo.includes(state.deviceCategory)) {
        repairs.push({
          ...r,
          price: DATA.computeRepairPrice(r, model)
        });
      }
    }

    const paidRepairs = repairs.filter((r) => r.price > 0);
    const subtotalRepairs = repairs.reduce((sum, r) => sum + r.price, 0);

    // Remise automatique -10 % sur la réparation payante la moins chère dès 2 réparations payantes
    let discount = 0;
    if (paidRepairs.length >= 2) {
      const cheapest = Math.min(...paidRepairs.map((r) => r.price));
      discount = Math.round(cheapest * 0.1);
    }

    const options = [];
    let optionsTotal = 0;
    let durationDelta = 0;
    for (const id of state.selectedOptions) {
      const opt = DATA.options.find((o) => o.id === id);
      if (!opt) continue;
      if (opt.applicableTo && !opt.applicableTo.includes(state.deviceCategory)) continue;
      if (opt.hideIfSelected && opt.hideIfSelected.some((rId) => state.selectedRepairs.has(rId))) continue;
      options.push(opt);
      optionsTotal += opt.price;
      if (opt.durationDelta) durationDelta += opt.durationDelta;
    }

    const rawDuration = repairs.reduce((sum, r) => sum + r.durationMin, 0);
    const totalDuration = repairs.length > 0 ? Math.max(20, rawDuration + durationDelta) : 0;

    const hasHardware = repairs.some((r) => r.catalogCategory === 'phone' || r.catalogCategory === 'tablet');
    const eligibleRepairs = repairs.filter((r) => r.eligibleForBonus && r.price > 0);
    const eligibleSubtotal = eligibleRepairs.reduce((sum, r) => sum + r.price, 0);
    const bonusCfg = DATA.bonusReparation || { amount: 25, minEligibleTotal: 49 };
    const bonusEligible = eligibleRepairs.length > 0 && eligibleSubtotal >= bonusCfg.minEligibleTotal;
    const bonusApplied = bonusEligible && state.applyBonus;
    const bonusAmount = bonusApplied ? Math.min(bonusCfg.amount, Math.max(0, subtotalRepairs - discount)) : 0;

    const warranty = repairs.length === 0
      ? 'Garantie 12 mois'
      : hasHardware
        ? 'Garantie 12 mois'
        : repairs.some((r) => r.id !== 'diagnostic')
          ? 'Garantie 3 mois logiciel'
          : 'Devis sans engagement';

    const total = Math.max(0, subtotalRepairs - discount - bonusAmount + optionsTotal);

    return {
      deviceName: getDisplayDeviceName(),
      category: state.deviceCategory,
      repairs,
      paidCount: paidRepairs.length,
      discount,
      bonusEligible,
      bonusApplied,
      bonusAmount,
      options,
      totalDuration,
      warranty,
      total
    };
  }

  // Rendu : choix visuels de marque et de modèle
  function renderBrandAndModelChoices() {
    const brands = getBrands();
    const currentBrand = getCurrentBrand();
    const currentModel = getCurrentModel();

    $('#brandChoices').innerHTML = brands
      .map((brand) => {
        return `
        <div class="device-choice-item">
          <button type="button" class="device-choice ${brand.id === state.brandId ? 'is-selected' : ''}" data-select-brand="${escapeHtml(brand.id)}" aria-pressed="${brand.id === state.brandId}">
            ${renderDeviceIcon(brand.models[0].id, brand.id)}
            <span class="device-choice-name">${escapeHtml(brand.name)}</span>
          </button>
        </div>`;
      })
      .join('');

    const modelQuery = ($('#modelSearch')?.value || '').trim().toLocaleLowerCase();
    const filteredModels = currentBrand.models.filter((model) => model.name.toLocaleLowerCase().includes(modelQuery));
    $('#modelChoices').innerHTML = filteredModels.length
      ? filteredModels
          .map((model) => {
            return `
              <div class="device-choice-item">
                <button type="button" class="device-choice ${model.id === state.modelId ? 'is-selected' : ''}" data-select-model="${escapeHtml(model.id)}" aria-pressed="${model.id === state.modelId}">
                  ${renderDeviceIcon(model.id, currentBrand.id)}
                  <span class="device-choice-name">${escapeHtml(model.name)}</span>
                </button>
              </div>`;
          })
          .join('')
      : `<p class="catalog-empty">Aucun modèle ne correspond à « ${escapeHtml(modelQuery)} ».</p>`;

    $('#customModelField').hidden = !currentModel.custom;

    $$('.seg-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.deviceCategory === state.deviceCategory);
    });
  }

  // Rendu : grille des réparations sélectionnables dans le devis
  function renderRepairsPicker() {
    const container = $('#repairsPicker');
    const model = getCurrentModel();
    const available = DATA.repairs.filter((r) => r.applicableTo.includes(state.deviceCategory));

    container.innerHTML = available
      .map((repair) => {
        const checked = state.selectedRepairs.has(repair.id);
        const price = DATA.computeRepairPrice(repair, model);
        const priceText = price === 0 ? 'Offert*' : DATA.formatPrice(price);
        return `
          <label class="pick-card ${checked ? 'is-selected' : ''}">
            <input type="checkbox" value="${escapeHtml(repair.id)}" ${checked ? 'checked' : ''} data-pick-repair="${escapeHtml(repair.id)}" />
            <span class="pick-info">
              <strong>${escapeHtml(repair.name)}</strong>
              <span>${escapeHtml(repair.durationLabel)} • ${escapeHtml(repair.warranty)}</span>
            </span>
            <span class="pick-price tabular">${escapeHtml(priceText)}</span>
          </label>
        `;
      })
      .join('');
  }

  // Rendu : options complémentaires
  function renderOptions() {
    const container = $('#optionsList');
    const visible = DATA.options.filter((opt) => {
      if (opt.applicableTo && !opt.applicableTo.includes(state.deviceCategory)) return false;
      if (opt.hideIfSelected && opt.hideIfSelected.some((rId) => state.selectedRepairs.has(rId))) return false;
      return true;
    });

    container.innerHTML = visible
      .map((opt) => {
        const checked = state.selectedOptions.has(opt.id);
        return `
          <label class="opt-row ${checked ? 'is-selected' : ''}">
            <input type="checkbox" value="${escapeHtml(opt.id)}" ${checked ? 'checked' : ''} data-pick-option="${escapeHtml(opt.id)}" />
            <span class="opt-row-info">
              <strong>${escapeHtml(opt.label)}</strong>
              <small>${escapeHtml(opt.desc)}</small>
            </span>
            <span class="opt-row-price tabular">+${DATA.formatPrice(opt.price)}</span>
          </label>
        `;
      })
      .join('');
  }

  // Rendu : carte récapitulative sticky + compteur header
  function renderSummary() {
    const q = calculateQuote();
    $('#summaryDevice').textContent = q.deviceName;

    const itemsBox = $('#summaryItems');
    if (q.repairs.length === 0 && q.options.length === 0) {
      itemsBox.innerHTML = `<div class="summary-empty">Sélectionnez au moins un type de réparation pour calculer votre estimation.</div>`;
    } else {
      const repairLines = q.repairs
        .map(
          (r) => `
          <div class="summary-line">
            <div class="summary-line-left">
              <button type="button" class="line-remove" data-remove-repair="${escapeHtml(r.id)}" aria-label="Retirer ${escapeHtml(r.name)}">×</button>
              <div>
                <span class="summary-line-name">${escapeHtml(r.name)}</span>
                <span class="summary-line-sub">${escapeHtml(r.durationLabel)}</span>
              </div>
            </div>
            <span class="summary-line-price tabular">${r.price === 0 ? 'Offert*' : DATA.formatPrice(r.price)}</span>
          </div>`
        )
        .join('');

      const optionLines = q.options
        .map(
          (o) => `
          <div class="summary-line">
            <div class="summary-line-left">
              <button type="button" class="line-remove" data-remove-option="${escapeHtml(o.id)}" aria-label="Retirer ${escapeHtml(o.label)}">×</button>
              <div>
                <span class="summary-line-name">${escapeHtml(o.label)}</span>
                <span class="summary-line-sub">Option</span>
              </div>
            </div>
            <span class="summary-line-price tabular">+${DATA.formatPrice(o.price)}</span>
          </div>`
        )
        .join('');

      itemsBox.innerHTML = repairLines + optionLines;
    }

    const discountRow = $('#summaryDiscount');
    const bundleHint = $('#bundleHint');
    if (q.discount > 0) {
      discountRow.hidden = false;
      $('#summaryDiscountAmount').textContent = `-${DATA.formatPrice(q.discount)}`;
      bundleHint.hidden = true;
    } else {
      discountRow.hidden = true;
      bundleHint.hidden = q.paidCount === 0 || q.paidCount >= 2;
    }

    // Bonus Réparation (-25 €)
    const bonusRow = $('#bonusRow');
    const bonusToggle = $('#bonusToggle');
    const bonusNote = $('#bonusRowNote');
    const summaryBonus = $('#summaryBonus');
    if (bonusRow && bonusToggle && bonusNote) {
      bonusToggle.disabled = !q.bonusEligible;
      bonusToggle.checked = q.bonusApplied;
      bonusRow.classList.toggle('is-disabled', !q.bonusEligible);
      bonusRow.classList.toggle('is-active', q.bonusApplied);
      if (q.bonusEligible) {
        bonusNote.textContent = 'Réparation matérielle éligible hors garantie constructeur (validé au dépôt).';
      } else {
        bonusNote.textContent = 'Non éligible (réservé aux réparations matérielles téléphone/tablette hors désoxydation et logiciel seul).';
      }
    }
    if (summaryBonus) {
      if (q.bonusAmount > 0) {
        summaryBonus.hidden = false;
        $('#summaryBonusAmount').textContent = `-${DATA.formatPrice(q.bonusAmount)}`;
      } else {
        summaryBonus.hidden = true;
      }
    }

    $('#summaryTotal').textContent = DATA.formatPrice(q.total);
    $('#summaryDuration').textContent = formatDuration(q.totalDuration);
    $('#summaryWarranty').textContent = q.warranty;

    // Compteur header
    const totalCount = q.repairs.length;
    const headerCount = $('#headerQuoteCount');
    if (totalCount > 0) {
      headerCount.hidden = false;
      headerCount.textContent = totalCount;
    } else {
      headerCount.hidden = true;
    }
  }

  // Mise à jour légère des prix/cochages dans le configurateur sans détruire le focus
  function syncRepairsPickerState() {
    const model = getCurrentModel();
    $$('[data-pick-repair]').forEach((input) => {
      const id = input.value;
      const checked = state.selectedRepairs.has(id);
      input.checked = checked;
      const card = input.closest('.pick-card');
      if (!card) return;
      card.classList.toggle('is-selected', checked);
      const repair = DATA.repairs.find((r) => r.id === id);
      const priceEl = card.querySelector('.pick-price');
      if (repair && priceEl) {
        const price = DATA.computeRepairPrice(repair, model);
        priceEl.textContent = price === 0 ? 'Offert*' : DATA.formatPrice(price);
      }
    });
  }

  function renderAllQuoteUI() {
    renderBrandAndModelChoices();
    renderRepairsPicker();
    renderOptions();
    renderSummary();
  }

  // Rendu : FAQ
  function renderFaq() {
    const faqList = $('#faqList');
    if (!faqList || !DATA || !Array.isArray(DATA.faqs)) return;

    faqList.innerHTML = DATA.faqs
      .map(
        (item, idx) => `
        <details class="faq-item" ${idx === 0 ? 'open' : ''}>
          <summary>${escapeHtml(item.q)}</summary>
          <div class="faq-answer">${escapeHtml(item.a)}</div>
        </details>`
      )
      .join('');
  }

  // Persistance des demandes de devis (localStorage)
  function getSavedQuotes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveQuote(record) {
    const list = getSavedQuotes();
    list.unshift(record);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 20)));
    } catch {
      // ignore quota errors
    }
    updateSavedBadge();
  }

  function updateSavedBadge() {
    const count = getSavedQuotes().length;
    const badge = $('#savedQuotesBadge');
    if (count > 0) {
      badge.hidden = false;
      badge.textContent = count;
    } else {
      badge.hidden = true;
    }
  }

  function renderSavedQuotesModal() {
    const list = getSavedQuotes();
    const container = $('#savedQuotesList');
    if (list.length === 0) {
      container.innerHTML = `<p style="color:var(--ink-muted); font-size:14px; padding:12px 0;">Aucune demande de devis enregistrée pour le moment.</p>`;
      return;
    }

    container.innerHTML = list
      .map(
        (item, idx) => `
        <div class="saved-item">
          <div class="saved-item-top">
            <strong>${escapeHtml(item.ref)} — ${escapeHtml(item.deviceName)}</strong>
            <div class="saved-item-actions">
              <span class="mini-badge emerald tabular">${DATA.formatPrice(item.total)}</span>
              <button type="button" class="btn btn-soft btn-sm" data-download-saved-pdf="${idx}" style="padding:5px 10px; font-size:12px;">PDF</button>
            </div>
          </div>
          <div class="saved-item-meta">
            ${escapeHtml(item.repairs.map((r) => r.name).join(', '))}
          </div>
          <div class="saved-item-meta" style="margin-top:4px; color:var(--ink-muted);">
            Demandé le ${escapeHtml(item.createdAtLabel)} • ${escapeHtml(item.clientName)} (${escapeHtml(item.dropoffLabel)})
          </div>
        </div>`
      )
      .join('');
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function showWizardError(message) {
    const error = $('#wizardError');
    error.textContent = message;
    error.hidden = false;
  }

  function areClientDetailsValid() {
    const name = $('#clientName').value.trim();
    const phone = $('#clientPhone').value.trim();
    const email = $('#clientEmail').value.trim();
    return name.length >= 2
      && phone.replace(/\D/g, '').length >= 8
      && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function updateDraftPdfButton() {
    $('#downloadDraftPdfBtn').hidden = state.wizardStep !== 5 || !areClientDetailsValid();
  }

  function goToWizardStep(step) {
    state.wizardStep = Math.max(1, Math.min(5, step));
    $$('.wizard-step').forEach((panel) => {
      const active = Number(panel.dataset.wizardStep) === state.wizardStep;
      panel.hidden = !active;
      panel.setAttribute('aria-hidden', String(!active));
    });
    $$('[data-wizard-indicator]').forEach((indicator) => {
      const number = Number(indicator.dataset.wizardIndicator);
      indicator.classList.toggle('is-current', number === state.wizardStep);
      indicator.classList.toggle('is-complete', number < state.wizardStep);
      if (number === state.wizardStep) {
        indicator.setAttribute('aria-current', 'step');
      } else {
        indicator.removeAttribute('aria-current');
      }
    });

    $('#wizardPreviousBtn').hidden = state.wizardStep === 1;
    $('#wizardNextBtn').hidden = state.wizardStep === 5;
    $('#submitQuoteBtn').hidden = state.wizardStep !== 5;
    updateDraftPdfButton();
    $('#wizardStepLabel').textContent = `Étape ${state.wizardStep} sur 5`;
    $('#wizardError').hidden = true;
  }

  function canAdvanceWizardStep() {
    if (state.wizardStep === 1 && !state.brandId) {
      showWizardError('Sélectionnez une marque pour continuer.');
      return false;
    }

    if (state.wizardStep === 2) {
      if (!state.modelId) {
        showWizardError('Sélectionnez un modèle pour continuer.');
        return false;
      }

      const model = getCurrentModel();
      const input = $('#customModelInput');
      const error = $('#customModelError');
      if (model.custom && !input.value.trim()) {
        error.textContent = 'Précisez le modèle de votre appareil pour continuer.';
        input.classList.add('is-invalid');
        input.focus();
        return false;
      }
      error.textContent = '';
      input.classList.remove('is-invalid');
    }

    if (state.wizardStep === 3 && state.selectedRepairs.size === 0) {
      showWizardError('Sélectionnez au moins une intervention pour continuer.');
      return false;
    }

    return true;
  }

  function navigateWizardStep(step) {
    if (step > state.wizardStep && !canAdvanceWizardStep()) return;
    goToWizardStep(step);
    $('#devis').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function setDeviceCategory(category) {
    state.deviceCategory = category;
    state.brandId = null;
    state.modelId = null;
    $('#modelSearch').value = '';
    $('#customModelInput').value = '';
    sanitizeSelections();
    renderAllQuoteUI();
    goToWizardStep(1);
  }

  function initializeQuotePage() {
    const params = new URLSearchParams(window.location.search);
    const requestedCategory = params.get('category');
    const category = DATA.brandsByCategory[requestedCategory] ? requestedCategory : 'phone';
    const requestedBrand = params.get('brand');
    const requestedModel = params.get('model');
    const requestedRepair = params.get('repair');
    const brand = DATA.brandsByCategory[category].find((item) => item.id === requestedBrand);
    const model = brand && brand.models.find((item) => item.id === requestedModel);
    const repair = DATA.repairs.find((item) => item.id === requestedRepair
      && item.applicableTo.includes(category));

    state.deviceCategory = category;
    state.brandId = model ? brand.id : null;
    state.modelId = model ? model.id : null;
    state.selectedRepairs.clear();
    if (repair && model) state.selectedRepairs.add(repair.id);

    sanitizeSelections();
    renderAllQuoteUI();
    const customModel = params.get('customModel');
    if (model && model.custom && customModel) $('#customModelInput').value = customModel;
    goToWizardStep(repair && model ? 3 : 1);
    updateSavedBadge();
    bindEvents();

    if (window.location.hash === '#mes-devis') {
      renderSavedQuotesModal();
      openModal('savedQuotesModal');
    }
  }

  // Événements globaux
  function bindEvents() {
    $('#wizardPreviousBtn').addEventListener('click', () => {
      navigateWizardStep(state.wizardStep - 1);
    });

    $('#wizardNextBtn').addEventListener('click', () => {
      navigateWizardStep(state.wizardStep + 1);
    });

    // Catégorie appareil dans le devis
    $$('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.deviceCategory;
        setDeviceCategory(cat);
      });
    });

    $('#brandChoices').addEventListener('click', (e) => {
      const choice = e.target.closest('[data-select-brand]');
      if (!choice) return;
      state.brandId = choice.dataset.selectBrand;
      state.modelId = null;
      $('#modelSearch').value = '';
      $('#customModelInput').value = '';
      renderAllQuoteUI();
      navigateWizardStep(2);
    });

    $('#modelSearch').addEventListener('input', () => {
      renderBrandAndModelChoices();
    });

    $('#modelChoices').addEventListener('click', (e) => {
      const choice = e.target.closest('[data-select-model]');
      if (!choice) return;
      state.modelId = choice.dataset.selectModel;
      renderAllQuoteUI();
      if (!getCurrentModel().custom) navigateWizardStep(3);
    });

    $('#customModelInput').addEventListener('input', () => {
      const deviceEl = $('#summaryDevice');
      if (deviceEl) deviceEl.textContent = getDisplayDeviceName();
      $('#customModelError').textContent = '';
      $('#customModelInput').classList.remove('is-invalid');
    });

    // Cases à cocher réparations (mise à jour ciblée, conserve le focus clavier)
    $('#repairsPicker').addEventListener('change', (e) => {
      const input = e.target.closest('[data-pick-repair]');
      if (!input) return;
      if (input.checked) {
        state.selectedRepairs.add(input.value);
      } else {
        state.selectedRepairs.delete(input.value);
      }
      $('#wizardError').hidden = true;
      sanitizeSelections();
      syncRepairsPickerState();
      renderOptions();
      renderSummary();
    });

    // Cases à cocher options (mise à jour ciblée)
    $('#optionsList').addEventListener('change', (e) => {
      const input = e.target.closest('[data-pick-option]');
      if (!input) return;
      if (input.checked) {
        state.selectedOptions.add(input.value);
      } else {
        state.selectedOptions.delete(input.value);
      }
      const row = input.closest('.opt-row');
      if (row) row.classList.toggle('is-selected', input.checked);
      renderSummary();
    });

    // Case Bonus Réparation (-25 €)
    $('#bonusToggle').addEventListener('change', (e) => {
      state.applyBonus = e.target.checked;
      renderSummary();
    });

    // Effacement immédiat des erreurs de saisie
    [
      ['#clientName', '#errName'],
      ['#clientPhone', '#errPhone'],
      ['#clientEmail', '#errEmail']
    ].forEach(([inputSel, errSel]) => {
      $(inputSel).addEventListener('input', () => {
        $(inputSel).classList.remove('is-invalid');
        $(inputSel).removeAttribute('aria-invalid');
        $(errSel).textContent = '';
        updateDraftPdfButton();
      });
    });

    // Suppression depuis le récapitulatif sticky
    $('#summaryItems').addEventListener('click', (e) => {
      const rBtn = e.target.closest('[data-remove-repair]');
      if (rBtn) {
        state.selectedRepairs.delete(rBtn.dataset.removeRepair);
        sanitizeSelections();
        syncRepairsPickerState();
        renderOptions();
        renderSummary();
        return;
      }
      const oBtn = e.target.closest('[data-remove-option]');
      if (oBtn) {
        state.selectedOptions.delete(oBtn.dataset.removeOption);
        renderOptions();
        renderSummary();
      }
    });

    // Vider la sélection
    $('#clearQuoteBtn').addEventListener('click', () => {
      state.selectedRepairs.clear();
      state.selectedOptions.clear();
      state.applyBonus = false;
      syncRepairsPickerState();
      renderOptions();
      renderSummary();
      showToast('Devis réinitialisé');
    });

    // Soumission du formulaire de devis
    $('#quoteForm').addEventListener('submit', (e) => {
      e.preventDefault();

      const quote = calculateQuote();
      if (quote.repairs.length === 0) {
        goToWizardStep(3);
        showWizardError('Sélectionnez au moins une intervention avant d’envoyer votre demande.');
        $('#devis').scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }

      const nameInput = $('#clientName');
      const phoneInput = $('#clientPhone');
      const emailInput = $('#clientEmail');

      const nameVal = nameInput.value.trim();
      const phoneVal = phoneInput.value.trim();
      const emailVal = emailInput.value.trim();

      let hasError = false;
      const setErr = (input, errId, msg) => {
        const errEl = $(errId);
        if (msg) {
          input.classList.add('is-invalid');
          input.setAttribute('aria-invalid', 'true');
          errEl.textContent = msg;
          hasError = true;
        } else {
          input.classList.remove('is-invalid');
          input.removeAttribute('aria-invalid');
          errEl.textContent = '';
        }
      };

      setErr(nameInput, '#errName', !nameVal ? 'Ce champ est obligatoire.' : nameVal.length < 2 ? 'Indiquez votre nom complet.' : '');
      setErr(phoneInput, '#errPhone', !phoneVal ? 'Ce champ est obligatoire.' : phoneVal.replace(/\D/g, '').length < 8 ? 'Numéro de téléphone invalide.' : '');
      setErr(emailInput, '#errEmail', !emailVal ? 'Ce champ est obligatoire.' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal) ? 'Adresse email invalide.' : '');
      updateDraftPdfButton();

      if (hasError) {
        showWizardError('Merci de vérifier les coordonnées demandées.');
        const firstInvalid = $('#quoteForm .is-invalid');
        if (firstInvalid) {
          firstInvalid.scrollIntoView({ behavior: 'auto', block: 'center' });
          firstInvalid.focus({ preventScroll: true });
        }
        return;
      }

      const dropoffSelect = $('#dropoffMode');
      const dropoffLabel = dropoffSelect.options[dropoffSelect.selectedIndex].text;
      const notes = $('#clientNotes').value.trim();

      const now = new Date();
      const refNum = `RPT-${now.getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
      const record = {
        ref: refNum,
        createdAtLabel: now.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' }),
        clientName: nameVal,
        clientPhone: phoneVal,
        clientEmail: emailVal,
        dropoffLabel,
        notes,
        ...quote
      };

      state.lastSubmittedQuote = record;
      saveQuote(record);
      populateSuccessModal(record);
      openModal('quoteSuccessModal');
    });

    // Modales
    $$('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });

    $$('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        $$('.modal-backdrop.is-open').forEach((m) => closeModal(m.id));
      }
    });

    // Historique devis
    const openHistory = () => {
      renderSavedQuotesModal();
      openModal('savedQuotesModal');
      $('#mobileNav').classList.remove('is-open');
    };
    $('#openSavedQuotesBtn').addEventListener('click', openHistory);
    $('#mobileSavedQuotesBtn').addEventListener('click', openHistory);

    $('#clearSavedQuotesBtn').addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      updateSavedBadge();
      renderSavedQuotesModal();
      showToast('Historique effacé');
    });

    // Télécharger le devis courant en PDF (sans obliger à soumettre)
    function buildQuotePayloadFromForm(refOverride) {
      const q = calculateQuote();
      const dropoffSelect = $('#dropoffMode');
      const now = new Date();
      return {
        ref: refOverride || `RPT-${now.getFullYear()}-EST-${String(Math.floor(100 + Math.random() * 900))}`,
        createdAtLabel: now.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' }),
        clientName: $('#clientName').value.trim(),
        clientPhone: $('#clientPhone').value.trim(),
        clientEmail: $('#clientEmail').value.trim(),
        dropoffLabel: dropoffSelect.options[dropoffSelect.selectedIndex].text,
        notes: $('#clientNotes').value.trim(),
        ...q
      };
    }

    function triggerPdfDownload(quoteObj) {
      if (!window.REPARATEK_PDF) {
        showToast('Module PDF indisponible');
        return;
      }
      window.REPARATEK_PDF.downloadQuotePdf(quoteObj)
        .then((filename) => showToast(`PDF téléchargé : ${filename}`))
        .catch((error) => {
          console.error('Échec de la génération du PDF Réparatek.', error);
          showToast('Impossible de générer le PDF. Réessayez.');
        });
    }

    $('#downloadDraftPdfBtn').addEventListener('click', () => {
      const q = calculateQuote();
      if (q.repairs.length === 0) {
        const targetStep = !state.brandId ? 1 : !state.modelId ? 2 : 3;
        goToWizardStep(targetStep);
        showWizardError('Choisissez votre appareil et au moins une intervention pour télécharger l’estimation.');
        $('#devis').scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      triggerPdfDownload(buildQuotePayloadFromForm());
    });

    // Télécharger le PDF depuis la modale de confirmation
    $('#downloadModalPdfBtn').addEventListener('click', () => {
      if (!state.lastSubmittedQuote) return;
      triggerPdfDownload(state.lastSubmittedQuote);
    });

    // Télécharger le PDF depuis l'historique "Mes devis"
    $('#savedQuotesList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-download-saved-pdf]');
      if (!btn) return;
      const list = getSavedQuotes();
      const item = list[Number(btn.dataset.downloadSavedPdf)];
      if (item) triggerPdfDownload(item);
    });

    // Imprimer / Copier
    $('#printQuoteBtn').addEventListener('click', () => window.print());
    $('#copyQuoteBtn').addEventListener('click', async () => {
      const q = state.lastSubmittedQuote;
      if (!q) return;
      const lines = [
        `Devis Réparatek — ${q.ref}`,
        `Client : ${q.clientName} (${q.clientPhone} / ${q.clientEmail})`,
        `Appareil : ${q.deviceName}`,
        `Mode : ${q.dropoffLabel}`,
        'Interventions :',
        ...q.repairs.map((r) => `  - ${r.name} : ${r.price === 0 ? 'Offert*' : DATA.formatPrice(r.price)}`),
        ...q.options.map((o) => `  - [Option] ${o.label} : +${DATA.formatPrice(o.price)}`),
        ...(q.discount > 0 ? [`Remise multi-réparations : -${DATA.formatPrice(q.discount)}`] : []),
        ...(q.bonusAmount > 0 ? [`Bonus Réparation (éligible*) : -${DATA.formatPrice(q.bonusAmount)}`] : []),
        `Total estimé TTC : ${DATA.formatPrice(q.total)}`,
        `Durée estimée : ${formatDuration(q.totalDuration)} • ${q.warranty}`
      ];
      try {
        await navigator.clipboard.writeText(lines.join('\n'));
        showToast('Récapitulatif copié !');
      } catch {
        showToast('Copie non disponible sur ce navigateur');
      }
    });

    // Menu mobile
    const mobileBtn = $('#mobileMenuBtn');
    const mobileNav = $('#mobileNav');
    let mobileBackdrop = $('.mobile-nav-backdrop');
    if (!mobileBackdrop) {
      mobileBackdrop = document.createElement('div');
      mobileBackdrop.className = 'mobile-nav-backdrop';
      mobileBackdrop.setAttribute('aria-hidden', 'true');
      document.body.appendChild(mobileBackdrop);
    }
    const closeMenuOnOutsideClick = (event) => {
      if (!mobileBtn.contains(event.target) && !mobileNav.contains(event.target)) {
        mobileNav.classList.remove('is-open');
        mobileBackdrop.classList.remove('is-open');
        mobileBtn.classList.remove('is-open');
        document.body.classList.remove('mobile-menu-open');
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileBtn.setAttribute('aria-label', 'Ouvrir le menu');
      }
    };
    mobileBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('is-open');
      mobileBackdrop.classList.toggle('is-open', isOpen);
      mobileBtn.classList.toggle('is-open', isOpen);
      document.body.classList.toggle('mobile-menu-open', isOpen);
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
      mobileBtn.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
    });
    document.addEventListener('click', closeMenuOnOutsideClick);
    $$('a', mobileNav).forEach((a) => {
      a.addEventListener('click', () => {
        mobileNav.classList.remove('is-open');
        mobileBackdrop.classList.remove('is-open');
        mobileBtn.classList.remove('is-open');
        document.body.classList.remove('mobile-menu-open');
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileBtn.setAttribute('aria-label', 'Ouvrir le menu');
      });
    });
    mobileBackdrop.addEventListener('click', closeMenuOnOutsideClick);
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        mobileNav.classList.remove('is-open');
        mobileBackdrop.classList.remove('is-open');
        mobileBtn.classList.remove('is-open');
        document.body.classList.remove('mobile-menu-open');
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileBtn.setAttribute('aria-label', 'Ouvrir le menu');
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1190) {
        mobileNav.classList.remove('is-open');
        mobileBackdrop.classList.remove('is-open');
        mobileBtn.classList.remove('is-open');
        document.body.classList.remove('mobile-menu-open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function populateSuccessModal(q) {
    $('#modalClientName').textContent = q.clientName;
    $('#modalQuoteRef').textContent = q.ref;

    const rows = [
      `<div class="recap-row"><span>Appareil</span><strong>${escapeHtml(q.deviceName)}</strong></div>`,
      `<div class="recap-row"><span>Prise en charge</span><span>${escapeHtml(q.dropoffLabel)}</span></div>`,
      ...q.repairs.map(
        (r) =>
          `<div class="recap-row"><span>${escapeHtml(r.name)}</span><strong class="tabular">${r.price === 0 ? 'Offert*' : DATA.formatPrice(r.price)}</strong></div>`
      ),
      ...q.options.map(
        (o) => `<div class="recap-row"><span>Option : ${escapeHtml(o.label)}</span><span class="tabular">+${DATA.formatPrice(o.price)}</span></div>`
      ),
      ...(q.discount > 0
        ? `<div class="recap-row" style="color:var(--emerald);"><span>Remise multi-réparations (-10 %)</span><strong class="tabular">-${DATA.formatPrice(q.discount)}</strong></div>`
        : ''),
      ...(q.bonusAmount > 0
        ? `<div class="recap-row" style="color:var(--emerald);"><span>Bonus Réparation (éligible*)</span><strong class="tabular">-${DATA.formatPrice(q.bonusAmount)}</strong></div>`
        : ''),
      `<div class="recap-row recap-total"><span>Total estimé TTC</span><span class="tabular">${DATA.formatPrice(q.total)}</span></div>`,
      `<div class="recap-row" style="font-size:12.5px; color:var(--ink-muted);"><span>Durée estimée : ${escapeHtml(formatDuration(q.totalDuration))}</span><span>${escapeHtml(q.warranty)}</span></div>`
    ];
    $('#modalRecapBox').innerHTML = rows.join('');
  }

  // Initialisation
  if ($('#quoteForm')) {
    initializeQuotePage();
  } else {
    state.selectedRepairs.clear();
    renderFaq();
  }
})();
