// Données tarifaires & catalogue — Réparatek
// Prix exprimés en EUR TTC (hors frais d'envoi éventuels).

window.REPARATEK_DATA = {
  bonusReparation: {
    amount: 25,
    minEligibleTotal: 49,
    label: 'Bonus Réparation (-25 €)',
    note: 'Sous réserve d’éligibilité (réparation matérielle hors garantie constructeur).'
  },

  deviceCategories: [
    { id: 'phone', label: 'Téléphone', shortLabel: 'Téléphone' },
    { id: 'tablet', label: 'Tablette', shortLabel: 'Tablette' },
    { id: 'software', label: 'Logiciel & réinitialisation', shortLabel: 'Logiciel seul' }
  ],

  brandsByCategory: {
    phone: [
      {
        id: 'apple',
        name: 'Apple iPhone',
        models: [
          { id: 'iphone-17-pro-max', name: 'iPhone 17 Pro Max', mult: 2.0, softMult: 1.0 },
          { id: 'iphone-17-pro', name: 'iPhone 17 Pro', mult: 1.9, softMult: 1.0 },
          { id: 'iphone-17', name: 'iPhone 17', mult: 1.65, softMult: 1.0 },
          { id: 'iphone-air', name: 'iPhone Air', mult: 1.5, softMult: 1.0 },
          { id: 'iphone-16-pro-max', name: 'iPhone 16 Pro Max', mult: 1.75, softMult: 1.0 },
          { id: 'iphone-16-pro', name: 'iPhone 16 Pro', mult: 1.65, softMult: 1.0 },
          { id: 'iphone-16-plus', name: 'iPhone 16 Plus', mult: 1.5, softMult: 1.0 },
          { id: 'iphone-16', name: 'iPhone 16', mult: 1.4, softMult: 1.0 },
          { id: 'iphone-16e', name: 'iPhone 16e', mult: 1.15, softMult: 1.0 },
          { id: 'iphone-15-pro-max', name: 'iPhone 15 Pro Max', mult: 1.58, softMult: 1.0 },
          { id: 'iphone-15-pro', name: 'iPhone 15 Pro', mult: 1.48, softMult: 1.0 },
          { id: 'iphone-15-plus', name: 'iPhone 15 Plus', mult: 1.35, softMult: 1.0 },
          { id: 'iphone-15', name: 'iPhone 15', mult: 1.25, softMult: 1.0 },
          { id: 'iphone-14-pro-max', name: 'iPhone 14 Pro Max', mult: 1.42, softMult: 1.0 },
          { id: 'iphone-14-pro', name: 'iPhone 14 Pro', mult: 1.32, softMult: 1.0 },
          { id: 'iphone-14-plus', name: 'iPhone 14 Plus', mult: 1.2, softMult: 1.0 },
          { id: 'iphone-14', name: 'iPhone 14', mult: 1.12, softMult: 1.0 },
          { id: 'iphone-13-pro', name: 'iPhone 13 Pro', mult: 1.2, softMult: 1.0 },
          { id: 'iphone-13-pro-max', name: 'iPhone 13 Pro Max', mult: 1.3, softMult: 1.0 },
          { id: 'iphone-13', name: 'iPhone 13', mult: 1.0, softMult: 1.0 },
          { id: 'iphone-13-mini', name: 'iPhone 13 mini', mult: 0.9, softMult: 1.0 },
          { id: 'iphone-se-2022', name: 'iPhone SE (3e génération, 2022)', mult: 0.75, softMult: 1.0 },
          { id: 'iphone-12-pro-max', name: 'iPhone 12 Pro Max', mult: 1.1, softMult: 1.0 },
          { id: 'iphone-12-pro', name: 'iPhone 12 Pro', mult: 1.0, softMult: 1.0 },
          { id: 'iphone-12', name: 'iPhone 12', mult: 0.9, softMult: 1.0 },
          { id: 'iphone-12-mini', name: 'iPhone 12 mini', mult: 0.82, softMult: 1.0 },
          { id: 'iphone-se-2020', name: 'iPhone SE (2e génération, 2020)', mult: 0.7, softMult: 1.0 },
          { id: 'iphone-11-pro-max', name: 'iPhone 11 Pro Max', mult: 1.0, softMult: 1.0 },
          { id: 'iphone-11-pro', name: 'iPhone 11 Pro', mult: 0.9, softMult: 1.0 },
          { id: 'iphone-11', name: 'iPhone 11', mult: 0.8, softMult: 1.0 },
          { id: 'iphone-xs-max', name: 'iPhone XS Max', mult: 0.9, softMult: 1.0 },
          { id: 'iphone-xs', name: 'iPhone XS', mult: 0.82, softMult: 1.0 },
          { id: 'iphone-xr', name: 'iPhone XR', mult: 0.75, softMult: 1.0 },
          { id: 'iphone-x', name: 'iPhone X', mult: 0.78, softMult: 1.0 },
          { id: 'iphone-8-plus', name: 'iPhone 8 Plus', mult: 0.7, softMult: 1.0 },
          { id: 'iphone-8', name: 'iPhone 8', mult: 0.62, softMult: 1.0 },
          { id: 'iphone-other', name: 'Autre modèle iPhone (à préciser)', mult: 1.05, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'samsung',
        name: 'Samsung Galaxy',
        models: [
          { id: 's25-ultra', name: 'Galaxy S25 Ultra', mult: 1.7, softMult: 1.0 },
          { id: 's25-plus', name: 'Galaxy S25+', mult: 1.5, softMult: 1.0 },
          { id: 's25', name: 'Galaxy S25', mult: 1.4, softMult: 1.0 },
          { id: 's25-fe', name: 'Galaxy S25 FE', mult: 1.1, softMult: 1.0 },
          { id: 's24-ultra', name: 'Galaxy S24 Ultra', mult: 1.55, softMult: 1.0 },
          { id: 's24-plus', name: 'Galaxy S24+', mult: 1.4, softMult: 1.0 },
          { id: 's24', name: 'Galaxy S24', mult: 1.32, softMult: 1.0 },
          { id: 's24-fe', name: 'Galaxy S24 FE', mult: 1.0, softMult: 1.0 },
          { id: 's23-ultra', name: 'Galaxy S23 Ultra', mult: 1.4, softMult: 1.0 },
          { id: 's23-plus', name: 'Galaxy S23+', mult: 1.25, softMult: 1.0 },
          { id: 's23', name: 'Galaxy S23', mult: 1.15, softMult: 1.0 },
          { id: 's23-fe', name: 'Galaxy S23 FE', mult: 0.95, softMult: 1.0 },
          { id: 's22-ultra', name: 'Galaxy S22 Ultra', mult: 1.3, softMult: 1.0 },
          { id: 's22-plus', name: 'Galaxy S22+', mult: 1.1, softMult: 1.0 },
          { id: 's22', name: 'Galaxy S22', mult: 1.0, softMult: 1.0 },
          { id: 's21-ultra', name: 'Galaxy S21 Ultra', mult: 1.2, softMult: 1.0 },
          { id: 's21-plus', name: 'Galaxy S21+', mult: 1.0, softMult: 1.0 },
          { id: 's21', name: 'Galaxy S21', mult: 0.9, softMult: 1.0 },
          { id: 's21-fe', name: 'Galaxy S21 FE', mult: 0.82, softMult: 1.0 },
          { id: 's20-ultra', name: 'Galaxy S20 Ultra', mult: 1.15, softMult: 1.0 },
          { id: 's20-plus', name: 'Galaxy S20+', mult: 0.98, softMult: 1.0 },
          { id: 's20', name: 'Galaxy S20', mult: 0.9, softMult: 1.0 },
          { id: 's20-fe', name: 'Galaxy S20 FE', mult: 0.78, softMult: 1.0 },
          { id: 'z-fold-7', name: 'Galaxy Z Fold7', mult: 2.0, softMult: 1.0 },
          { id: 'z-flip-7', name: 'Galaxy Z Flip7', mult: 1.75, softMult: 1.0 },
          { id: 'z-fold-6', name: 'Galaxy Z Fold6', mult: 1.9, softMult: 1.0 },
          { id: 'z-flip-6', name: 'Galaxy Z Flip6', mult: 1.65, softMult: 1.0 },
          { id: 'z-fold-5', name: 'Galaxy Z Fold5', mult: 1.8, softMult: 1.0 },
          { id: 'z-flip-5', name: 'Galaxy Z Flip5', mult: 1.5, softMult: 1.0 },
          { id: 'z-fold-4', name: 'Galaxy Z Fold4', mult: 1.65, softMult: 1.0 },
          { id: 'z-flip-4', name: 'Galaxy Z Flip4', mult: 1.35, softMult: 1.0 },
          { id: 'galaxy-a56', name: 'Galaxy A56', mult: 0.95, softMult: 1.0 },
          { id: 'galaxy-a55', name: 'Galaxy A55', mult: 0.9, softMult: 1.0 },
          { id: 'galaxy-a54', name: 'Galaxy A54', mult: 0.85, softMult: 1.0 },
          { id: 'galaxy-a36', name: 'Galaxy A36', mult: 0.82, softMult: 1.0 },
          { id: 'galaxy-a35', name: 'Galaxy A35', mult: 0.8, softMult: 1.0 },
          { id: 'galaxy-a34', name: 'Galaxy A34', mult: 0.75, softMult: 1.0 },
          { id: 'galaxy-a26', name: 'Galaxy A26', mult: 0.72, softMult: 1.0 },
          { id: 'galaxy-a25', name: 'Galaxy A25', mult: 0.7, softMult: 1.0 },
          { id: 'galaxy-a16', name: 'Galaxy A16', mult: 0.65, softMult: 1.0 },
          { id: 'galaxy-a15', name: 'Galaxy A15', mult: 0.62, softMult: 1.0 },
          { id: 'galaxy-a14', name: 'Galaxy A14', mult: 0.6, softMult: 1.0 },
          { id: 'samsung-other', name: 'Autre modèle Samsung (à préciser)', mult: 0.95, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'google',
        name: 'Google Pixel',
        models: [
          { id: 'pixel-10-pro-xl', name: 'Pixel 10 Pro XL', mult: 1.55, softMult: 1.0 },
          { id: 'pixel-10-pro', name: 'Pixel 10 Pro', mult: 1.45, softMult: 1.0 },
          { id: 'pixel-10', name: 'Pixel 10', mult: 1.3, softMult: 1.0 },
          { id: 'pixel-9-pro-xl', name: 'Pixel 9 Pro XL', mult: 1.5, softMult: 1.0 },
          { id: 'pixel-9-pro', name: 'Pixel 9 Pro', mult: 1.4, softMult: 1.0 },
          { id: 'pixel-9', name: 'Pixel 9', mult: 1.35, softMult: 1.0 },
          { id: 'pixel-9a', name: 'Pixel 9a', mult: 1.0, softMult: 1.0 },
          { id: 'pixel-8-pro', name: 'Pixel 8 Pro', mult: 1.3, softMult: 1.0 },
          { id: 'pixel-8', name: 'Pixel 8', mult: 1.15, softMult: 1.0 },
          { id: 'pixel-8a', name: 'Pixel 8a', mult: 0.95, softMult: 1.0 },
          { id: 'pixel-7-pro', name: 'Pixel 7 Pro', mult: 1.1, softMult: 1.0 },
          { id: 'pixel-7', name: 'Pixel 7', mult: 0.95, softMult: 1.0 },
          { id: 'pixel-7a', name: 'Pixel 7a', mult: 0.85, softMult: 1.0 },
          { id: 'pixel-6-pro', name: 'Pixel 6 Pro', mult: 1.0, softMult: 1.0 },
          { id: 'pixel-6', name: 'Pixel 6', mult: 0.85, softMult: 1.0 },
          { id: 'pixel-6a', name: 'Pixel 6a', mult: 0.75, softMult: 1.0 },
          { id: 'pixel-fold', name: 'Pixel Fold', mult: 1.8, softMult: 1.0 },
          { id: 'pixel-9-pro-fold', name: 'Pixel 9 Pro Fold', mult: 1.9, softMult: 1.0 },
          { id: 'pixel-other', name: 'Autre modèle Pixel (à préciser)', mult: 1.0, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'xiaomi',
        name: 'Xiaomi',
        models: [
          { id: 'xiaomi-15-ultra', name: 'Xiaomi 15 Ultra', mult: 1.7, softMult: 1.0 },
          { id: 'xiaomi-15-pro', name: 'Xiaomi 15 Pro', mult: 1.5, softMult: 1.0 },
          { id: 'xiaomi-15', name: 'Xiaomi 15', mult: 1.35, softMult: 1.0 },
          { id: 'xiaomi-15t-pro', name: 'Xiaomi 15T Pro', mult: 1.25, softMult: 1.0 },
          { id: 'xiaomi-15t', name: 'Xiaomi 15T', mult: 1.1, softMult: 1.0 },
          { id: 'xiaomi-14-ultra', name: 'Xiaomi 14 Ultra', mult: 1.55, softMult: 1.0 },
          { id: 'xiaomi-14-pro', name: 'Xiaomi 14 Pro', mult: 1.35, softMult: 1.0 },
          { id: 'xiaomi-14', name: 'Xiaomi 14', mult: 1.08, softMult: 1.0 },
          { id: 'xiaomi-14t-pro', name: 'Xiaomi 14T Pro', mult: 1.15, softMult: 1.0 },
          { id: 'xiaomi-14t', name: 'Xiaomi 14T', mult: 1.0, softMult: 1.0 },
          { id: 'xiaomi-13-ultra', name: 'Xiaomi 13 Ultra', mult: 1.4, softMult: 1.0 },
          { id: 'xiaomi-13-pro', name: 'Xiaomi 13 Pro', mult: 1.25, softMult: 1.0 },
          { id: 'xiaomi-13', name: 'Xiaomi 13', mult: 1.05, softMult: 1.0 },
          { id: 'xiaomi-13t-pro', name: 'Xiaomi 13T Pro', mult: 1.0, softMult: 1.0 },
          { id: 'xiaomi-13t', name: 'Xiaomi 13T', mult: 0.9, softMult: 1.0 },
          { id: 'xiaomi-12-pro', name: 'Xiaomi 12 Pro', mult: 1.1, softMult: 1.0 },
          { id: 'xiaomi-12', name: 'Xiaomi 12', mult: 0.95, softMult: 1.0 },
          { id: 'xiaomi-other', name: 'Autre modèle Xiaomi (à préciser)', mult: 0.95, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'redmi',
        name: 'Redmi',
        models: [
          { id: 'redmi-note-15-pro-plus', name: 'Redmi Note 15 Pro+', mult: 1.0, softMult: 1.0 },
          { id: 'redmi-note-15-pro', name: 'Redmi Note 15 Pro', mult: 0.9, softMult: 1.0 },
          { id: 'redmi-note-15', name: 'Redmi Note 15', mult: 0.78, softMult: 1.0 },
          { id: 'redmi-note-14-pro-plus', name: 'Redmi Note 14 Pro+', mult: 0.98, softMult: 1.0 },
          { id: 'redmi-note-14-pro', name: 'Redmi Note 14 Pro', mult: 0.88, softMult: 1.0 },
          { id: 'redmi-note-14', name: 'Redmi Note 14', mult: 0.75, softMult: 1.0 },
          { id: 'redmi-13', name: 'Redmi Note 13 Pro', mult: 0.82, softMult: 1.0 },
          { id: 'redmi-note-13', name: 'Redmi Note 13', mult: 0.7, softMult: 1.0 },
          { id: 'redmi-12', name: 'Redmi Note 12 Pro', mult: 0.75, softMult: 1.0 },
          { id: 'redmi-note-12', name: 'Redmi Note 12', mult: 0.68, softMult: 1.0 },
          { id: 'redmi-other', name: 'Autre modèle Redmi (à préciser)', mult: 0.82, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'poco',
        name: 'POCO',
        models: [
          { id: 'poco-f7-ultra', name: 'POCO F7 Ultra', mult: 1.35, softMult: 1.0 },
          { id: 'poco-f7-pro', name: 'POCO F7 Pro', mult: 1.15, softMult: 1.0 },
          { id: 'poco-f7', name: 'POCO F7', mult: 1.0, softMult: 1.0 },
          { id: 'poco-f6-pro', name: 'POCO F6 Pro', mult: 1.15, softMult: 1.0 },
          { id: 'poco-f6', name: 'POCO F6', mult: 1.0, softMult: 1.0 },
          { id: 'poco-f5', name: 'POCO F5', mult: 0.9, softMult: 1.0 },
          { id: 'poco-x7-pro', name: 'POCO X7 Pro', mult: 0.95, softMult: 1.0 },
          { id: 'poco-x7', name: 'POCO X7', mult: 0.8, softMult: 1.0 },
          { id: 'poco-x6-pro', name: 'POCO X6 Pro', mult: 0.9, softMult: 1.0 },
          { id: 'poco-x6', name: 'POCO X6', mult: 0.78, softMult: 1.0 },
          { id: 'poco-x5', name: 'POCO X5', mult: 0.7, softMult: 1.0 },
          { id: 'poco-other', name: 'Autre modèle POCO (à préciser)', mult: 0.82, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'oppo',
        name: 'OPPO',
        models: [
          { id: 'oppo-find-x8-pro', name: 'Find X8 Pro', mult: 1.55, softMult: 1.0 },
          { id: 'oppo-find-x8', name: 'Find X8', mult: 1.35, softMult: 1.0 },
          { id: 'oppo-find-x7-ultra', name: 'Find X7 Ultra', mult: 1.45, softMult: 1.0 },
          { id: 'oppo-find-x7', name: 'Find X7', mult: 1.25, softMult: 1.0 },
          { id: 'oppo-find-x6-pro', name: 'Find X6 Pro', mult: 1.35, softMult: 1.0 },
          { id: 'oppo-find-x5-pro', name: 'Find X5 Pro', mult: 1.2, softMult: 1.0 },
          { id: 'oppo-find-x5', name: 'Find X5', mult: 1.0, softMult: 1.0 },
          { id: 'oppo-reno-14-pro', name: 'Reno14 Pro', mult: 1.1, softMult: 1.0 },
          { id: 'oppo-reno-14', name: 'Reno14', mult: 0.95, softMult: 1.0 },
          { id: 'oppo-reno-13-pro', name: 'Reno13 Pro', mult: 1.05, softMult: 1.0 },
          { id: 'oppo-reno-13', name: 'Reno13', mult: 0.9, softMult: 1.0 },
          { id: 'oppo-reno-12-pro', name: 'Reno12 Pro', mult: 1.0, softMult: 1.0 },
          { id: 'oppo-reno-12', name: 'Reno12', mult: 0.88, softMult: 1.0 },
          { id: 'oppo-reno-11', name: 'Reno11', mult: 0.85, softMult: 1.0 },
          { id: 'oppo-reno-10', name: 'Reno10', mult: 0.8, softMult: 1.0 },
          { id: 'oppo-a98', name: 'OPPO A98', mult: 0.78, softMult: 1.0 },
          { id: 'oppo-a78', name: 'OPPO A78', mult: 0.68, softMult: 1.0 },
          { id: 'oppo-other', name: 'Autre modèle OPPO (à préciser)', mult: 0.92, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'huawei',
        name: 'Huawei',
        models: [
          { id: 'huawei-pura-80-pro', name: 'Pura 80 Pro', mult: 1.55, softMult: 1.0 },
          { id: 'huawei-pura-80', name: 'Pura 80', mult: 1.35, softMult: 1.0 },
          { id: 'huawei-pura-70-pro', name: 'Pura 70 Pro', mult: 1.45, softMult: 1.0 },
          { id: 'huawei-pura-70', name: 'Pura 70', mult: 1.25, softMult: 1.0 },
          { id: 'huawei-p60-pro', name: 'P60 Pro', mult: 1.35, softMult: 1.0 },
          { id: 'huawei-p60', name: 'P60', mult: 1.15, softMult: 1.0 },
          { id: 'huawei-p50-pro', name: 'P50 Pro', mult: 1.2, softMult: 1.0 },
          { id: 'huawei-p50', name: 'P50', mult: 1.0, softMult: 1.0 },
          { id: 'huawei-mate-70-pro', name: 'Mate 70 Pro', mult: 1.45, softMult: 1.0 },
          { id: 'huawei-mate-70', name: 'Mate 70', mult: 1.25, softMult: 1.0 },
          { id: 'huawei-mate-60-pro', name: 'Mate 60 Pro', mult: 1.35, softMult: 1.0 },
          { id: 'huawei-mate-60', name: 'Mate 60', mult: 1.15, softMult: 1.0 },
          { id: 'huawei-mate-50-pro', name: 'Mate 50 Pro', mult: 1.15, softMult: 1.0 },
          { id: 'huawei-mate-50', name: 'Mate 50', mult: 1.05, softMult: 1.0 },
          { id: 'huawei-nova-13-pro', name: 'Nova 13 Pro', mult: 1.0, softMult: 1.0 },
          { id: 'huawei-nova-13', name: 'Nova 13', mult: 0.95, softMult: 1.0 },
          { id: 'huawei-nova-12-pro', name: 'Nova 12 Pro', mult: 0.95, softMult: 1.0 },
          { id: 'huawei-nova-12', name: 'Nova 12', mult: 0.9, softMult: 1.0 },
          { id: 'huawei-other', name: 'Autre modèle Huawei (à préciser)', mult: 0.95, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'oneplus',
        name: 'OnePlus',
        models: [
          { id: 'oneplus-13', name: 'OnePlus 13', mult: 1.45, softMult: 1.0 },
          { id: 'oneplus-13r', name: 'OnePlus 13R', mult: 1.15, softMult: 1.0 },
          { id: 'oneplus-12', name: 'OnePlus 12', mult: 1.35, softMult: 1.0 },
          { id: 'oneplus-12r', name: 'OnePlus 12R', mult: 1.05, softMult: 1.0 },
          { id: 'oneplus-11', name: 'OnePlus 11', mult: 1.2, softMult: 1.0 },
          { id: 'oneplus-nord-4', name: 'OnePlus Nord 4', mult: 0.95, softMult: 1.0 },
          { id: 'oneplus-nord-3', name: 'OnePlus Nord 3', mult: 0.9, softMult: 1.0 },
          { id: 'oneplus-nord-ce4', name: 'OnePlus Nord CE4', mult: 0.75, softMult: 1.0 },
          { id: 'oneplus-other', name: 'Autre modèle OnePlus (à préciser)', mult: 0.95, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'motorola',
        name: 'Motorola',
        models: [
          { id: 'motorola-edge-60-pro', name: 'Motorola Edge 60 Pro', mult: 1.05, softMult: 1.0 },
          { id: 'motorola-edge-60', name: 'Motorola Edge 60', mult: 0.9, softMult: 1.0 },
          { id: 'motorola-edge-50-ultra', name: 'Motorola Edge 50 Ultra', mult: 1.15, softMult: 1.0 },
          { id: 'motorola-edge-50-pro', name: 'Motorola Edge 50 Pro', mult: 1.0, softMult: 1.0 },
          { id: 'motorola-edge-50-neo', name: 'Motorola Edge 50 Neo', mult: 0.82, softMult: 1.0 },
          { id: 'motorola-razr-60-ultra', name: 'Motorola Razr 60 Ultra', mult: 1.5, softMult: 1.0 },
          { id: 'motorola-razr-50-ultra', name: 'Motorola Razr 50 Ultra', mult: 1.4, softMult: 1.0 },
          { id: 'motorola-razr-50', name: 'Motorola Razr 50', mult: 1.2, softMult: 1.0 },
          { id: 'motorola-moto-g85', name: 'Moto G85', mult: 0.72, softMult: 1.0 },
          { id: 'motorola-moto-g75', name: 'Moto G75', mult: 0.7, softMult: 1.0 },
          { id: 'motorola-other', name: 'Autre modèle Motorola (à préciser)', mult: 0.85, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'honor',
        name: 'HONOR',
        models: [
          { id: 'honor-magic7-pro', name: 'HONOR Magic7 Pro', mult: 1.45, softMult: 1.0 },
          { id: 'honor-magic7-lite', name: 'HONOR Magic7 Lite', mult: 0.9, softMult: 1.0 },
          { id: 'honor-magic-v3', name: 'HONOR Magic V3', mult: 1.8, softMult: 1.0 },
          { id: 'honor-magic6-pro', name: 'HONOR Magic6 Pro', mult: 1.35, softMult: 1.0 },
          { id: 'honor-400-pro', name: 'HONOR 400 Pro', mult: 1.15, softMult: 1.0 },
          { id: 'honor-400', name: 'HONOR 400', mult: 0.95, softMult: 1.0 },
          { id: 'honor-200-pro', name: 'HONOR 200 Pro', mult: 1.05, softMult: 1.0 },
          { id: 'honor-200', name: 'HONOR 200', mult: 0.9, softMult: 1.0 },
          { id: 'honor-x9c', name: 'HONOR X9c', mult: 0.78, softMult: 1.0 },
          { id: 'honor-other', name: 'Autre modèle HONOR (à préciser)', mult: 0.9, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'realme',
        name: 'realme',
        models: [
          { id: 'realme-gt-7-pro', name: 'realme GT 7 Pro', mult: 1.25, softMult: 1.0 },
          { id: 'realme-gt-6', name: 'realme GT 6', mult: 1.05, softMult: 1.0 },
          { id: 'realme-gt-6t', name: 'realme GT 6T', mult: 0.9, softMult: 1.0 },
          { id: 'realme-14-pro-plus', name: 'realme 14 Pro+', mult: 0.95, softMult: 1.0 },
          { id: 'realme-14-pro', name: 'realme 14 Pro', mult: 0.85, softMult: 1.0 },
          { id: 'realme-13-pro-plus', name: 'realme 13 Pro+', mult: 0.95, softMult: 1.0 },
          { id: 'realme-12-pro-plus', name: 'realme 12 Pro+', mult: 0.9, softMult: 1.0 },
          { id: 'realme-12-pro', name: 'realme 12 Pro', mult: 0.8, softMult: 1.0 },
          { id: 'realme-c75', name: 'realme C75', mult: 0.65, softMult: 1.0 },
          { id: 'realme-other', name: 'Autre modèle realme (à préciser)', mult: 0.82, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'nothing',
        name: 'Nothing',
        models: [
          { id: 'nothing-phone-3', name: 'Nothing Phone (3)', mult: 1.3, softMult: 1.0 },
          { id: 'nothing-phone-3a-pro', name: 'Nothing Phone (3a) Pro', mult: 1.0, softMult: 1.0 },
          { id: 'nothing-phone-3a', name: 'Nothing Phone (3a)', mult: 0.88, softMult: 1.0 },
          { id: 'nothing-phone-2a-plus', name: 'Nothing Phone (2a) Plus', mult: 0.9, softMult: 1.0 },
          { id: 'nothing-phone-2a', name: 'Nothing Phone (2a)', mult: 0.82, softMult: 1.0 },
          { id: 'nothing-phone-2', name: 'Nothing Phone (2)', mult: 1.05, softMult: 1.0 },
          { id: 'nothing-phone-1', name: 'Nothing Phone (1)', mult: 0.85, softMult: 1.0 },
          { id: 'nothing-other', name: 'Autre modèle Nothing (à préciser)', mult: 0.9, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'sony',
        name: 'Sony Xperia',
        models: [
          { id: 'sony-xperia-1-vii', name: 'Xperia 1 VII', mult: 1.5, softMult: 1.0 },
          { id: 'sony-xperia-1-vi', name: 'Xperia 1 VI', mult: 1.4, softMult: 1.0 },
          { id: 'sony-xperia-1-v', name: 'Xperia 1 V', mult: 1.3, softMult: 1.0 },
          { id: 'sony-xperia-5-v', name: 'Xperia 5 V', mult: 1.2, softMult: 1.0 },
          { id: 'sony-xperia-10-vi', name: 'Xperia 10 VI', mult: 0.85, softMult: 1.0 },
          { id: 'sony-xperia-10-v', name: 'Xperia 10 V', mult: 0.8, softMult: 1.0 },
          { id: 'sony-other', name: 'Autre modèle Sony Xperia (à préciser)', mult: 0.95, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'vivo',
        name: 'vivo',
        models: [
          { id: 'vivo-x200-pro', name: 'vivo X200 Pro', mult: 1.4, softMult: 1.0 },
          { id: 'vivo-x200', name: 'vivo X200', mult: 1.2, softMult: 1.0 },
          { id: 'vivo-v50', name: 'vivo V50', mult: 0.95, softMult: 1.0 },
          { id: 'vivo-v40-pro', name: 'vivo V40 Pro', mult: 1.0, softMult: 1.0 },
          { id: 'vivo-v40', name: 'vivo V40', mult: 0.85, softMult: 1.0 },
          { id: 'vivo-y200', name: 'vivo Y200', mult: 0.7, softMult: 1.0 },
          { id: 'vivo-other', name: 'Autre modèle vivo (à préciser)', mult: 0.85, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'other-phone',
        name: 'Autre marque',
        models: [
          { id: 'phone-generic', name: 'Autre marque / modèle (à préciser)', mult: 0.95, softMult: 1.0, custom: true }
        ]
      }
    ],

    tablet: [
      {
        id: 'ipad',
        name: 'Apple iPad',
        models: [
          { id: 'ipad-pro-m5-13', name: 'iPad Pro 13" (M5)', mult: 1.8, softMult: 1.0 },
          { id: 'ipad-pro-m5-11', name: 'iPad Pro 11" (M5)', mult: 1.65, softMult: 1.0 },
          { id: 'ipad-pro-13', name: 'iPad Pro 13" (M4)', mult: 1.65, softMult: 1.0 },
          { id: 'ipad-pro-11', name: 'iPad Pro 11" (M4)', mult: 1.4, softMult: 1.0 },
          { id: 'ipad-pro-m2-12', name: 'iPad Pro 12,9" (M2)', mult: 1.5, softMult: 1.0 },
          { id: 'ipad-pro-m2-11', name: 'iPad Pro 11" (M2)', mult: 1.3, softMult: 1.0 },
          { id: 'ipad-pro-m1-12', name: 'iPad Pro 12,9" (M1)', mult: 1.4, softMult: 1.0 },
          { id: 'ipad-pro-m1-11', name: 'iPad Pro 11" (M1)', mult: 1.2, softMult: 1.0 },
          { id: 'ipad-air-m3-13', name: 'iPad Air 13" (M3)', mult: 1.35, softMult: 1.0 },
          { id: 'ipad-air-m3-11', name: 'iPad Air 11" (M3)', mult: 1.2, softMult: 1.0 },
          { id: 'ipad-air-m2-13', name: 'iPad Air 13" (M2)', mult: 1.3, softMult: 1.0 },
          { id: 'ipad-air-m2-11', name: 'iPad Air 11" (M2)', mult: 1.15, softMult: 1.0 },
          { id: 'ipad-air-m1', name: 'iPad Air (M1)', mult: 1.1, softMult: 1.0 },
          { id: 'ipad-air-5', name: 'iPad Air (5e génération)', mult: 1.05, softMult: 1.0 },
          { id: 'ipad-air-4', name: 'iPad Air (4e génération)', mult: 0.95, softMult: 1.0 },
          { id: 'ipad-a16', name: 'iPad (A16, 11e génération)', mult: 1.0, softMult: 1.0 },
          { id: 'ipad-10', name: 'iPad (10e génération)', mult: 0.95, softMult: 1.0 },
          { id: 'ipad-9', name: 'iPad (9e génération)', mult: 0.85, softMult: 1.0 },
          { id: 'ipad-8', name: 'iPad (8e génération)', mult: 0.78, softMult: 1.0 },
          { id: 'ipad-mini-a17', name: 'iPad mini (A17 Pro)', mult: 1.2, softMult: 1.0 },
          { id: 'ipad-mini', name: 'iPad mini (6e génération)', mult: 1.08, softMult: 1.0 },
          { id: 'ipad-mini-5', name: 'iPad mini (5e génération)', mult: 0.92, softMult: 1.0 },
          { id: 'ipad-other', name: 'Autre modèle iPad (à préciser)', mult: 1.1, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'galaxy-tab',
        name: 'Samsung Galaxy Tab',
        models: [
          { id: 'tab-s10-ultra', name: 'Galaxy Tab S10 Ultra', mult: 1.6, softMult: 1.0 },
          { id: 'tab-s10-plus', name: 'Galaxy Tab S10+', mult: 1.45, softMult: 1.0 },
          { id: 'tab-s10-fe-plus', name: 'Galaxy Tab S10 FE+', mult: 1.2, softMult: 1.0 },
          { id: 'tab-s10-fe', name: 'Galaxy Tab S10 FE', mult: 1.1, softMult: 1.0 },
          { id: 'tab-s9-ultra', name: 'Galaxy Tab S9 Ultra', mult: 1.55, softMult: 1.0 },
          { id: 'tab-s9-plus', name: 'Galaxy Tab S9+', mult: 1.45, softMult: 1.0 },
          { id: 'tab-s9', name: 'Galaxy Tab S9', mult: 1.35, softMult: 1.0 },
          { id: 'tab-s9-fe-plus', name: 'Galaxy Tab S9 FE+', mult: 1.1, softMult: 1.0 },
          { id: 'tab-s9-fe', name: 'Galaxy Tab S9 FE', mult: 1.0, softMult: 1.0 },
          { id: 'tab-s8-ultra', name: 'Galaxy Tab S8 Ultra', mult: 1.45, softMult: 1.0 },
          { id: 'tab-s8-plus', name: 'Galaxy Tab S8+', mult: 1.3, softMult: 1.0 },
          { id: 'tab-s8', name: 'Galaxy Tab S8', mult: 1.2, softMult: 1.0 },
          { id: 'tab-s7-plus', name: 'Galaxy Tab S7+', mult: 1.2, softMult: 1.0 },
          { id: 'tab-s7', name: 'Galaxy Tab S7', mult: 1.05, softMult: 1.0 },
          { id: 'tab-a9-plus', name: 'Galaxy Tab A9+', mult: 0.85, softMult: 1.0 },
          { id: 'tab-a9', name: 'Galaxy Tab A9', mult: 0.75, softMult: 1.0 },
          { id: 'tab-a8', name: 'Galaxy Tab A8', mult: 0.72, softMult: 1.0 },
          { id: 'tab-a7', name: 'Galaxy Tab A7', mult: 0.65, softMult: 1.0 },
          { id: 'tab-active5', name: 'Galaxy Tab Active5', mult: 1.0, softMult: 1.0 },
          { id: 'tab-other', name: 'Autre Galaxy Tab (à préciser)', mult: 0.95, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'xiaomi-tablet',
        name: 'Xiaomi Pad',
        models: [
          { id: 'xiaomi-pad-7-pro', name: 'Xiaomi Pad 7 Pro', mult: 1.25, softMult: 1.0 },
          { id: 'xiaomi-pad-7', name: 'Xiaomi Pad 7', mult: 1.05, softMult: 1.0 },
          { id: 'xiaomi-pad-6s-pro', name: 'Xiaomi Pad 6S Pro 12.4"', mult: 1.2, softMult: 1.0 },
          { id: 'xiaomi-pad-6-pro', name: 'Xiaomi Pad 6 Pro', mult: 1.1, softMult: 1.0 },
          { id: 'xiaomi-pad', name: 'Xiaomi Pad 6', mult: 0.95, softMult: 1.0 },
          { id: 'xiaomi-pad-5-pro', name: 'Xiaomi Pad 5 Pro', mult: 1.0, softMult: 1.0 },
          { id: 'xiaomi-pad-5', name: 'Xiaomi Pad 5', mult: 0.85, softMult: 1.0 },
          { id: 'xiaomi-tablet-other', name: 'Autre modèle Xiaomi Pad (à préciser)', mult: 0.92, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'redmi-tablet',
        name: 'Redmi Pad',
        models: [
          { id: 'redmi-pad-pro', name: 'Redmi Pad Pro', mult: 0.95, softMult: 1.0 },
          { id: 'redmi-pad-se-8', name: 'Redmi Pad SE 8.7"', mult: 0.7, softMult: 1.0 },
          { id: 'redmi-pad-se', name: 'Redmi Pad SE', mult: 0.78, softMult: 1.0 },
          { id: 'redmi-pad', name: 'Redmi Pad', mult: 0.82, softMult: 1.0 },
          { id: 'redmi-tablet-other', name: 'Autre modèle Redmi Pad (à préciser)', mult: 0.92, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'lenovo-tablet',
        name: 'Lenovo',
        models: [
          { id: 'lenovo-tab-p12', name: 'Lenovo Tab P12', mult: 1.0, softMult: 1.0 },
          { id: 'lenovo-tab-p11-pro', name: 'Lenovo Tab P11 Pro', mult: 1.05, softMult: 1.0 },
          { id: 'lenovo-tab-p11', name: 'Lenovo Tab P11', mult: 0.9, softMult: 1.0 },
          { id: 'lenovo-tab-m11', name: 'Lenovo Tab M11', mult: 0.8, softMult: 1.0 },
          { id: 'lenovo-tab-m10-plus', name: 'Lenovo Tab M10 Plus (3e gén.)', mult: 0.82, softMult: 1.0 },
          { id: 'lenovo-tab-m10', name: 'Lenovo Tab M10 (3e gén.)', mult: 0.72, softMult: 1.0 },
          { id: 'lenovo-legion-y700', name: 'Lenovo Legion Tab / Y700', mult: 1.0, softMult: 1.0 },
          { id: 'lenovo-tab', name: 'Autre Lenovo Tab (à préciser)', mult: 0.8, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'huawei-tablet',
        name: 'Huawei MatePad',
        models: [
          { id: 'huawei-matepad-pro-13-2', name: 'Huawei MatePad Pro 13.2"', mult: 1.4, softMult: 1.0 },
          { id: 'huawei-matepad-pro-12-2', name: 'Huawei MatePad Pro 12.2"', mult: 1.3, softMult: 1.0 },
          { id: 'huawei-matepad-11-5-s', name: 'Huawei MatePad 11.5" S', mult: 1.05, softMult: 1.0 },
          { id: 'huawei-matepad-11-5', name: 'Huawei MatePad 11.5"', mult: 0.95, softMult: 1.0 },
          { id: 'huawei-matepad-se-11', name: 'Huawei MatePad SE 11"', mult: 0.78, softMult: 1.0 },
          { id: 'huawei-tablet-other', name: 'Autre modèle Huawei MatePad (à préciser)', mult: 0.9, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'honor-tablet',
        name: 'HONOR Pad',
        models: [
          { id: 'honor-magicpad-2', name: 'HONOR MagicPad 2', mult: 1.2, softMult: 1.0 },
          { id: 'honor-pad-9', name: 'HONOR Pad 9', mult: 0.95, softMult: 1.0 },
          { id: 'honor-pad-x9a', name: 'HONOR Pad X9a', mult: 0.78, softMult: 1.0 },
          { id: 'honor-pad-x9', name: 'HONOR Pad X9', mult: 0.75, softMult: 1.0 },
          { id: 'honor-tablet-other', name: 'Autre modèle HONOR Pad (à préciser)', mult: 0.85, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'amazon-tablet',
        name: 'Amazon Fire',
        models: [
          { id: 'fire-max-11', name: 'Amazon Fire Max 11', mult: 0.85, softMult: 1.0 },
          { id: 'fire-hd-10-2023', name: 'Amazon Fire HD 10 (2023)', mult: 0.72, softMult: 1.0 },
          { id: 'fire-hd-10-2021', name: 'Amazon Fire HD 10 (2021)', mult: 0.65, softMult: 1.0 },
          { id: 'fire-hd-8-2024', name: 'Amazon Fire HD 8 (2024)', mult: 0.62, softMult: 1.0 },
          { id: 'fire-tablet-other', name: 'Autre modèle Amazon Fire (à préciser)', mult: 0.7, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'surface-tablet',
        name: 'Microsoft Surface',
        models: [
          { id: 'surface-pro-11', name: 'Surface Pro (11e édition)', mult: 1.5, softMult: 1.0 },
          { id: 'surface-pro-10', name: 'Surface Pro 10', mult: 1.45, softMult: 1.0 },
          { id: 'surface-pro-9', name: 'Surface Pro 9', mult: 1.35, softMult: 1.0 },
          { id: 'surface-go-4', name: 'Surface Go 4', mult: 0.95, softMult: 1.0 },
          { id: 'surface-go-3', name: 'Surface Go 3', mult: 0.85, softMult: 1.0 },
          { id: 'surface-tablet-other', name: 'Autre modèle Surface (à préciser)', mult: 1.0, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'google-tablet',
        name: 'Google Pixel Tablet',
        models: [
          { id: 'google-pixel-tablet', name: 'Google Pixel Tablet', mult: 1.0, softMult: 1.0 },
          { id: 'google-tablet-other', name: 'Autre tablette Google (à préciser)', mult: 1.0, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'oneplus-tablet',
        name: 'OnePlus Pad',
        models: [
          { id: 'oneplus-pad-2', name: 'OnePlus Pad 2', mult: 1.15, softMult: 1.0 },
          { id: 'oneplus-pad', name: 'OnePlus Pad', mult: 1.0, softMult: 1.0 },
          { id: 'oneplus-pad-go', name: 'OnePlus Pad Go', mult: 0.8, softMult: 1.0 },
          { id: 'oneplus-tablet-other', name: 'Autre modèle OnePlus Pad (à préciser)', mult: 0.9, softMult: 1.0, custom: true }
        ]
      },
      {
        id: 'other-tablet',
        name: 'Autre marque',
        models: [
          { id: 'tablet-generic', name: 'Autre tablette (à préciser)', mult: 0.95, softMult: 1.0, custom: true }
        ]
      }
    ],

    software: [
      {
        id: 'ios',
        name: 'Apple (iOS / iPadOS)',
        models: [
          { id: 'soft-iphone', name: 'iPhone (tous modèles)', mult: 1.0, softMult: 1.0 },
          { id: 'soft-ipad', name: 'iPad (tous modèles)', mult: 1.0, softMult: 1.0 }
        ]
      },
      {
        id: 'android',
        name: 'Android (Samsung, Google, Xiaomi…)',
        models: [
          { id: 'soft-android-phone', name: 'Smartphone Android', mult: 1.0, softMult: 1.0 },
          { id: 'soft-android-tab', name: 'Tablette Android', mult: 1.0, softMult: 1.0 }
        ]
      }
    ]
  },

  repairs: [
    // --- TÉLÉPHONES ---
    {
      id: 'screen-phone',
      name: 'Remplacement écran (OLED / LCD)',
      shortDesc: 'Vitre fissurée, tactile inactif, lignes vertes ou écran noir.',
      catalogCategory: 'phone',
      applicableTo: ['phone'],
      basePrice: 109.90,
      minCatalogPrice: 69.90,
      fixedPrice: false,
      scaleFactor: 1.0,
      durationMin: 50,
      durationLabel: '50 min',
      warranty: 'Garantie 12 mois',
      badge: 'Le plus demandé',
      eligibleForBonus: true,
      icon: 'screen',
      includes: ['Écran qualité origine certifiée', 'Joint d’étanchéité neuf', 'Calibration tactile & True Tone']
    },
    {
      id: 'battery-phone',
      name: 'Remplacement de batterie',
      shortDesc: 'Autonomie réduite, coupures soudaines ou batterie gonflée.',
      catalogCategory: 'phone',
      applicableTo: ['phone'],
      basePrice: 59.90,
      minCatalogPrice: 49.90,
      fixedPrice: false,
      scaleFactor: 0.35,
      durationMin: 35,
      durationLabel: '35 min',
      warranty: 'Garantie 12 mois',
      badge: null,
      eligibleForBonus: true,
      icon: 'battery',
      includes: ['Batterie neuve haute capacité', 'Test cycle & ampérage', 'Recyclage de l’ancienne cellule']
    },
    {
      id: 'charge-phone',
      name: 'Connecteur de charge',
      shortDesc: 'Charge intermittente, câble qui ne tient plus ou port USB-C / Lightning HS.',
      catalogCategory: 'phone',
      applicableTo: ['phone'],
      basePrice: 65.90,
      minCatalogPrice: 55.90,
      fixedPrice: false,
      scaleFactor: 0.3,
      durationMin: 50,
      durationLabel: '50 min',
      warranty: 'Garantie 12 mois',
      badge: null,
      eligibleForBonus: true,
      icon: 'bolt',
      includes: ['Nettoyage complet du port', 'Remplacement nappe de charge', 'Contrôle charge rapide']
    },
    {
      id: 'backglass-phone',
      name: 'Vitre arrière / châssis',
      shortDesc: 'Dos en verre brisé ou coque arrière déformée.',
      catalogCategory: 'phone',
      applicableTo: ['phone'],
      basePrice: 89.90,
      minCatalogPrice: 65.90,
      fixedPrice: false,
      scaleFactor: 0.6,
      durationMin: 90,
      durationLabel: '1 h 30',
      warranty: 'Garantie 12 mois',
      badge: null,
      eligibleForBonus: true,
      icon: 'shield',
      includes: ['Vitre arrière laser ou châssis', 'Compatibilité charge sans fil vérifiée', 'Finition alignée origine']
    },
    {
      id: 'camera-phone',
      name: 'Caméra arrière ou avant',
      shortDesc: 'Photos floues, lentille fissurée ou capteur qui tremble.',
      catalogCategory: 'phone',
      applicableTo: ['phone'],
      basePrice: 79.90,
      minCatalogPrice: 59.90,
      fixedPrice: false,
      scaleFactor: 0.55,
      durationMin: 50,
      durationLabel: '50 min',
      warranty: 'Garantie 12 mois',
      badge: null,
      eligibleForBonus: true,
      icon: 'camera',
      includes: ['Module photo certifié', 'Nettoyage optique interne', 'Test autofocus & stabilisation']
    },
    {
      id: 'audio-phone',
      name: 'Haut-parleur, micro ou bouton',
      shortDesc: 'Son faible, grésillements, micro coupé ou bouton latéral bloqué.',
      catalogCategory: 'phone',
      applicableTo: ['phone'],
      basePrice: 55.90,
      minCatalogPrice: 49.90,
      fixedPrice: false,
      scaleFactor: 0.2,
      durationMin: 50,
      durationLabel: '50 min',
      warranty: 'Garantie 12 mois',
      badge: null,
      eligibleForBonus: true,
      icon: 'speaker',
      includes: ['Remplacement composant défectueux', 'Nettoyage des grilles', 'Test d’appel complet']
    },
    {
      id: 'water-phone',
      name: 'Désoxydation / contact liquide',
      shortDesc: 'Appareil tombé dans l’eau, la pluie ou exposé à l’humidité.',
      catalogCategory: 'phone',
      applicableTo: ['phone', 'tablet'],
      basePrice: 69.90,
      minCatalogPrice: 69.90,
      fixedPrice: true,
      scaleFactor: 0,
      durationMin: 90,
      durationLabel: '1 h 30',
      warranty: 'Intervention prioritaire',
      badge: 'Urgence',
      eligibleForBonus: false,
      icon: 'droplet',
      includes: ['Démontage & bain ultrasons', 'Traitement anti-corrosion carte mère', 'Bilan complet des composants']
    },

    // --- TABLETTES ---
    {
      id: 'screen-tablet',
      name: 'Écran ou vitre tactile tablette',
      shortDesc: 'Vitre cassée, défaut tactile ou dalle LCD/OLED endommagée sur iPad / Tab.',
      catalogCategory: 'tablet',
      applicableTo: ['tablet'],
      basePrice: 139.90,
      minCatalogPrice: 99.90,
      fixedPrice: false,
      scaleFactor: 1.0,
      durationMin: 120,
      durationLabel: '2 h',
      warranty: 'Garantie 12 mois',
      badge: 'Populaire',
      eligibleForBonus: true,
      icon: 'tablet',
      includes: ['Dalle / vitre haute précision', 'Pose étanche sous presse', 'Test stylet & multi-touch']
    },
    {
      id: 'battery-tablet',
      name: 'Remplacement batterie tablette',
      shortDesc: 'Décharge rapide, tablette qui ne s’allume que branchée.',
      catalogCategory: 'tablet',
      applicableTo: ['tablet'],
      basePrice: 89.90,
      minCatalogPrice: 75.90,
      fixedPrice: false,
      scaleFactor: 0.35,
      durationMin: 90,
      durationLabel: '1 h 30',
      warranty: 'Garantie 12 mois',
      badge: null,
      eligibleForBonus: true,
      icon: 'battery',
      includes: ['Batterie certifiée longue durée', 'Contrôle tension & chauffe', 'Recyclage éco-responsable']
    },
    {
      id: 'charge-tablet',
      name: 'Port de charge tablette',
      shortDesc: 'Connecteur USB-C ou Lightning tordu, oxydé ou inopérant.',
      catalogCategory: 'tablet',
      applicableTo: ['tablet'],
      basePrice: 85.90,
      minCatalogPrice: 75.90,
      fixedPrice: false,
      scaleFactor: 0.25,
      durationMin: 60,
      durationLabel: '1 h',
      warranty: 'Garantie 12 mois',
      badge: null,
      eligibleForBonus: true,
      icon: 'bolt',
      includes: ['Remplacement port ou micro-soudure', 'Test charge secteur & données', 'Garantie pièce & main-d’œuvre']
    },

    // --- RÉINITIALISATION & LOGICIEL ---
    {
      id: 'factory-reset',
      name: 'Réinitialisation usine complète',
      shortDesc: 'Remise à zéro propre avant revente, oubli de code ou blocage système.',
      catalogCategory: 'software',
      applicableTo: ['phone', 'tablet', 'software'],
      basePrice: 39.90,
      minCatalogPrice: 39.90,
      fixedPrice: true,
      scaleFactor: 0,
      durationMin: 25,
      durationLabel: '25 min',
      warranty: 'Garantie 3 mois logiciel',
      badge: 'Rapide',
      icon: 'refresh',
      includes: ['Effacement certifié & mise à jour OS', 'Redémarrage propre sans bugs', 'Vérification compte propriétaire']
    },
    {
      id: 'data-transfer',
      name: 'Sauvegarde & transfert de données',
      shortDesc: 'Migration sécurisée de photos, contacts, WhatsApp et applis vers un nouvel appareil.',
      catalogCategory: 'software',
      applicableTo: ['phone', 'tablet', 'software'],
      basePrice: 45.90,
      minCatalogPrice: 45.90,
      fixedPrice: true,
      scaleFactor: 0,
      durationMin: 60,
      durationLabel: '1 h',
      warranty: 'Confidentialité RGPD',
      badge: null,
      icon: 'database',
      includes: ['Sauvegarde intégrale chiffrée', 'Transfert iOS ↔ Android possible', 'Suppression temporaire post-remise']
    },
    {
      id: 'unlock-bugs',
      name: 'Dépannage logiciel, bugs & virus',
      shortDesc: 'Appareil très lent, publicités intrusives, plantages ou mise à jour bloquée.',
      catalogCategory: 'software',
      applicableTo: ['phone', 'tablet', 'software'],
      basePrice: 49.90,
      minCatalogPrice: 49.90,
      fixedPrice: true,
      scaleFactor: 0,
      durationMin: 60,
      durationLabel: '1 h',
      warranty: 'Garantie 3 mois logiciel',
      badge: null,
      icon: 'wrench',
      includes: ['Nettoyage malwares & adwares', 'Réinstallation firmware officiel', 'Optimisation mémoire & batterie']
    },
    {
      id: 'diagnostic',
      name: 'Diagnostic complet de panne',
      shortDesc: 'Vous ne savez pas exactement ce qui est cassé ? Nous identifions la panne avec vous.',
      catalogCategory: 'software',
      applicableTo: ['phone', 'tablet', 'software'],
      basePrice: 0,
      minCatalogPrice: 0,
      fixedPrice: true,
      scaleFactor: 0,
      durationMin: 25,
      durationLabel: '25 min',
      warranty: 'Devis sans engagement',
      badge: 'Offert*',
      icon: 'search',
      includes: ['25 points de contrôle matériel & logiciel', 'Rapport clair avec tarif exact', 'Gratuit si réparation (sinon 25 €)']
    }
  ],

  options: [
    {
      id: 'express',
      label: 'Intervention Express (prioritaire < 1 h)',
      desc: 'Votre appareil passe immédiatement en tête d’établi.',
      price: 19.90,
      durationDelta: -15
    },
    {
      id: 'tempered-glass',
      label: 'Protection écran verre trempé HD posée',
      desc: 'Pose sans bulle incluse pour protéger durablement votre écran.',
      price: 15.90,
      applicableTo: ['phone', 'tablet']
    },
    {
      id: 'backup-safe',
      label: 'Sauvegarde préventive de vos données',
      desc: 'Archive temporaire sécurisée avant notre intervention matérielle.',
      price: 25.90,
      hideIfSelected: ['data-transfer']
    }
  ],

  faqs: [
    {
      q: 'Le prix affiché dans le devis est-il définitif ?',
      a: 'Oui, le tarif calculé correspond à la pièce certifiée et à la main-d’œuvre TTC. Si un diagnostic en atelier révèle une panne supplémentaire (par exemple après un contact liquide), nous vous appelons toujours avant d’engager le moindre frais additionnel.'
    },
    {
      q: 'Mes photos et données sont-elles effacées lors d’une réparation ?',
      a: 'Non pour les réparations matérielles (écran, batterie, connecteur, caméra) : vos données restent intactes. Pour une réinitialisation usine, nous recommandons une sauvegarde préalable ou notre option dédiée. Tout accès est strictement limité aux tests techniques (politique RGPD).'
    },
    {
      q: 'Quelle est la durée de la garantie Réparatek ?',
      a: 'Toutes nos réparations matérielles sont garanties 12 mois pièces et main-d’œuvre (hors nouvelle casse ou oxydation). Les interventions logicielles et réinitialisations bénéficient d’une garantie de 3 mois.'
    },
    {
      q: 'Pouvez-vous réinitialiser un appareil bloqué ou destiné à la revente ?',
      a: 'Oui, nous effectuons la remise à zéro complète et la mise à jour du système sous 30 minutes. Pour des raisons légales et de sécurité, un justificatif d’achat ou la confirmation du compte propriétaire est requis pour lever une protection anti-vol (iCloud / FRP).'
    },
    {
      q: 'Combien de temps dure une intervention en moyenne ?',
      a: 'Une batterie prend environ 35 min, une réinitialisation 25 min, un écran de smartphone 50 min, et une tablette entre 1 h et 2 h selon l’intervention. L’option Express permet un passage prioritaire à l’atelier.'
    },
    {
      q: 'Comment fonctionne le Bonus Réparation de -25 € ?',
      a: 'Les réparations matérielles éligibles (écran, batterie, connecteur de charge, caméra, vitre arrière, audio) sur un téléphone ou une tablette hors garantie constructeur peuvent bénéficier d’une déduction immédiate de 25 € TTC. Les interventions logicielles seules, réinitialisations, désoxydations et diagnostics seuls ne sont pas éligibles. L’éligibilité finale est confirmée en atelier lors du dépôt.'
    },
    {
      q: 'Que se passe-t-il si mon appareil n’est finalement pas réparable ?',
      a: 'Aucune facturation de réparation. Seul un diagnostic hors prise en charge (25 €) s’applique si vous ne poursuivez pas. Nous vous aidons également à récupérer vos données lorsque cela reste techniquement possible.'
    },
    {
      q: 'Mon modèle n’apparaît pas dans la liste : puis-je demander une réparation ?',
      a: 'Oui. Choisissez « Autre modèle » dans le devis et indiquez la référence exacte de votre appareil. Le tarif affiché reste indicatif jusqu’à la vérification du modèle et des pièces disponibles.'
    },
    {
      q: 'Le devis en ligne confirme-t-il un rendez-vous ?',
      a: 'Non. Le devis en ligne fournit une estimation sans engagement, mais ne réserve pas de créneau. Appelez-nous au 06 62 50 96 94 pour vérifier les disponibilités avant de vous déplacer.'
    },
    {
      q: 'Comment préparer mon appareil avant une réparation ?',
      a: 'Si l’appareil fonctionne encore, sauvegardez vos données importantes avant le dépôt. Retirez votre carte SIM et vos accessoires, sauf si l’atelier vous demande de les apporter pour effectuer un test.'
    },
    {
      q: 'Le tarif affiché garantit-il que la réparation est possible ?',
      a: 'Le tarif est une estimation calculée à partir du modèle et de l’intervention sélectionnés. La faisabilité et le prix final peuvent dépendre de l’état de l’appareil et des pièces disponibles ; toute intervention supplémentaire nécessite votre accord.'
    }
  ],

  // Calcul unitaire arrondi aux 5€ puis affiché avec des centimes variés
  computeRepairPrice(repair, model) {
    if (!repair || repair.basePrice === 0) return 0;
    if (repair.fixedPrice || !model) return repair.basePrice;
    const mult = model.mult ?? 1.0;
    const factor = repair.scaleFactor ?? 1.0;
    // Interpolation linéaire douce pour que les batteries/connecteurs ne s'envolent pas
    const effectiveMult = 1 + (mult - 1) * factor;
    const raw = repair.basePrice * effectiveMult;
    const rounded = Math.round(raw / 5) * 5;
    return Math.max(repair.minCatalogPrice || 39.90, rounded + 0.90);
  },

  formatPrice(amount) {
    if (amount === 0) return '0 €';
    return `${amount.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
  }
};
