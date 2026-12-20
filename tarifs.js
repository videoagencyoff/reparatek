(function () {
  'use strict';

  const DATA = window.REPARATEK_DATA;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const grid = $('#catalogGrid');
  const search = $('#catalogSearch');
  let filter = 'all';

  const icons = {
    screen: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 18h4"/></svg>',
    battery: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="7" width="18" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    camera: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    speaker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M16 9a5 5 0 0 1 0 6M19 5a10 10 0 0 1 0 14"/></svg>',
    droplet: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.7 5.7 5.7a8 8 0 1 1-11.4 0z"/></svg>',
    tablet: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M12 18h.01"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.5 9A7 7 0 0 1 18 6l2 2M4 16l2 2a7 7 0 0 0 12.5-3"/></svg>',
    database: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>'
  };
  const checkIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m20 6-11 11-5-5"/></svg>';
  const clockIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>';

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderCatalog() {
    const query = search.value.trim().toLocaleLowerCase();
    const repairs = DATA.repairs.filter((repair) => {
      if (filter !== 'all' && repair.catalogCategory !== filter) return false;
      const searchable = `${repair.name} ${repair.shortDesc} ${repair.includes.join(' ')} ${repair.warranty}`.toLocaleLowerCase();
      return searchable.includes(query);
    });

    if (!repairs.length) {
      grid.innerHTML = '<div class="catalog-empty"><strong>Aucune intervention ne correspond à votre recherche.</strong></div>';
      return;
    }

    grid.innerHTML = repairs.map((repair) => {
      const price = repair.minCatalogPrice === 0 ? 'Offert*' : DATA.formatPrice(repair.minCatalogPrice);
      const priceLabel = repair.minCatalogPrice === 0 ? 'si réparation' : repair.fixedPrice ? 'tarif fixe' : 'à partir de';
      const category = repair.catalogCategory || repair.applicableTo[0];
      const params = new URLSearchParams({ category, repair: repair.id });
      const badgeClass = repair.badge === 'Urgence' ? 'amber' : 'emerald';

      return `
        <article class="repair-card">
          <div class="repair-card-top">
            <div class="repair-icon" aria-hidden="true">${icons[repair.icon] || icons.search}</div>
            <div class="repair-meta">
              <div class="repair-title-row">
                <h3>${escapeHtml(repair.name)}</h3>
                ${repair.badge ? `<span class="mini-badge ${badgeClass}">${escapeHtml(repair.badge)}</span>` : ''}
                ${repair.eligibleForBonus ? '<span class="mini-badge emerald">Bonus -25 €*</span>' : ''}
              </div>
              <p>${escapeHtml(repair.shortDesc)}</p>
            </div>
          </div>
          <div class="repair-includes">
            ${repair.includes.map((item) => `<span>${checkIcon}${escapeHtml(item)}</span>`).join('')}
          </div>
          <div class="repair-card-bottom">
            <div class="repair-specs">
              <span>${clockIcon}${escapeHtml(repair.durationLabel)}</span>
              <span>${escapeHtml(repair.warranty)}</span>
            </div>
            <div class="repair-price-cta">
              <div class="repair-price">
                <small>${priceLabel}</small>
                <strong class="tabular">${price}</strong>
              </div>
              <a class="btn btn-primary btn-sm" href="devis.html?${params.toString()}">Faire un devis</a>
            </div>
          </div>
        </article>`;
    }).join('');
  }

  $$('.tab-btn').forEach((button) => {
    button.addEventListener('click', () => {
      filter = button.dataset.filter;
      $$('.tab-btn').forEach((tab) => {
        const selected = tab === button;
        tab.classList.toggle('is-active', selected);
        tab.setAttribute('aria-selected', String(selected));
      });
      renderCatalog();
    });
  });
  search.addEventListener('input', renderCatalog);

  const mobileButton = $('#mobileMenuBtn');
  const mobileNav = $('#mobileNav');
  mobileButton.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('is-open');
    mobileButton.setAttribute('aria-expanded', String(isOpen));
  });
  $$('a', mobileNav).forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('is-open');
      mobileButton.setAttribute('aria-expanded', 'false');
    });
  });

  renderCatalog();
})();
