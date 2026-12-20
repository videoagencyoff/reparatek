// Générateur PDF 1.4 vectoriel pur (zéro dépendance, encodage WinAnsi FR)
// Produit un vrai fichier devis-reparatek-*.pdf téléchargeable instantanément.
(function () {
  'use strict';

  const WINANSI_MAP = {
    0x20ac: 0x80, // €
    0x201a: 0x82,
    0x201e: 0x84,
    0x2026: 0x85, // …
    0x2020: 0x86,
    0x2021: 0x87,
    0x02c6: 0x88,
    0x2030: 0x89,
    0x0160: 0x8a,
    0x2039: 0x8b,
    0x0152: 0x8c, // Œ
    0x2018: 0x91, // ‘
    0x2019: 0x92, // ’
    0x201c: 0x93, // “
    0x201d: 0x94, // ”
    0x2022: 0x95, // •
    0x2013: 0x96, // –
    0x2014: 0x97, // —
    0x02dc: 0x98,
    0x2122: 0x99,
    0x0161: 0x9a,
    0x203a: 0x9b,
    0x0153: 0x9c, // œ
    0x0178: 0x9f,
    0x00a0: 0x20, // espace insécable
    0x202f: 0x20, // espace fine insécable
    0x2194: 0x2d  // ↔ fallback
  };

  function encodePdfString(input) {
    const str = String(input == null ? '' : input);
    let out = '(';
    for (let i = 0; i < str.length; i++) {
      let code = str.charCodeAt(i);
      if (WINANSI_MAP[code] !== undefined) {
        code = WINANSI_MAP[code];
      } else if (code > 0xff) {
        code = 0x3f; // '?'
      }
      if (code === 0x28 || code === 0x29 || code === 0x5c) {
        out += '\\' + String.fromCharCode(code);
      } else if (code < 0x20 || code > 0x7e) {
        out += '\\' + code.toString(8).padStart(3, '0');
      } else {
        out += String.fromCharCode(code);
      }
    }
    return out + ')';
  }

  function stringToBytes(str) {
    const bytes = new Uint8Array(str.length);
    for (let i = 0; i < str.length; i++) {
      bytes[i] = str.charCodeAt(i) & 0xff;
    }
    return bytes;
  }

  function fmtEuro(val) {
    if (val === 0) return 'Offert*';
    const num = Math.round(Number(val) || 0);
    // Format français avec espace standard compatible PDF
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' \u20AC';
  }

  function estimateTextWidth(text, size, isBold) {
    // Approximation généreuse pour aligner proprement à droite avec Helvetica
    const factor = isBold ? 0.56 : 0.51;
    let w = 0;
    const s = String(text || '');
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (ch === ' ') w += 0.28;
      else if ('ilI1.,:;\'|!'.includes(ch)) w += 0.26;
      else if ('mwMW@%€'.includes(ch) || ch === '\u20AC') w += 0.78;
      else if (ch >= 'A' && ch <= 'Z') w += 0.64;
      else w += factor;
    }
    return w * size;
  }

  function wrapText(text, maxChars) {
    const words = String(text || '').trim().split(/\s+/).filter(Boolean);
    const lines = [];
    let current = '';
    for (const word of words) {
      if (!current) {
        current = word;
      } else if ((current + ' ' + word).length <= maxChars) {
        current += ' ' + word;
      } else {
        lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function formatDuration(totalMin) {
    const m = Number(totalMin) || 0;
    if (m <= 0) return 'À confirmer';
    if (m < 60) return `${m} min`;
    const h = Math.floor(m / 60);
    const rem = m % 60;
    return rem > 0 ? `${h} h ${String(rem).padStart(2, '0')}` : `${h} h`;
  }

  function buildQuotePdfBytes(quote) {
    // Dimensions A4 en points (72 pt/in)
    const W = 595.28;
    const H = 841.89;
    const M = 46; // Marge gauche/droite
    const CW = W - M * 2;
    const cmds = [];

    const setFill = (r, g, b) => cmds.push(`${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} rg`);
    const setStroke = (r, g, b) => cmds.push(`${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} RG`);
    const rectFill = (x, y, w, h) => cmds.push(`${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re f`);
    const rectStroke = (x, y, w, h, lw = 0.75) => {
      cmds.push(`${lw.toFixed(2)} w ${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re S`);
    };
    const line = (x1, y1, x2, y2, lw = 0.75) => {
      cmds.push(`${lw.toFixed(2)} w ${x1.toFixed(2)} ${y1.toFixed(2)} m ${x2.toFixed(2)} ${y2.toFixed(2)} l S`);
    };
    const text = (str, x, y, size = 10, font = 'F1') => {
      cmds.push(`BT /${font} ${size.toFixed(1)} Tf ${x.toFixed(2)} ${y.toFixed(2)} Td ${encodePdfString(str)} Tj ET`);
    };
    const textRight = (str, rightX, y, size = 10, font = 'F1') => {
      const w = estimateTextWidth(str, size, font === 'F2');
      text(str, Math.max(M, rightX - w), y, size, font);
    };

    // Palette Réparatek
    const C_PRIMARY = [0.043, 0.373, 1.0];      // #0B5FFF
    const C_INK = [0.059, 0.090, 0.165];        // #0F172A
    const C_SEC = [0.200, 0.255, 0.333];        // #334155
    const C_MUTED = [0.392, 0.455, 0.545];      // #64748B
    const C_BORDER = [0.886, 0.910, 0.941];     // #E2E8F0
    const C_SUBTLE = [0.945, 0.957, 0.976];     // #F1F4F9
    const C_EMERALD = [0.051, 0.580, 0.408];    // #0D9468
    const C_EMERALD_BG = [0.925, 0.992, 0.961]; // #ECFDF5

    // Bandeau supérieur
    setFill(...C_PRIMARY);
    rectFill(0, H - 108, W, 108);

    // Logo / Nom de marque
    setFill(1, 1, 1);
    text('Réparatek.', M, H - 52, 24, 'F2');
    setFill(0.84, 0.90, 1.0);
    text('Réparation téléphones, tablettes & réinitialisation', M, H - 72, 10.5, 'F1');

    // Badge DEVIS à droite
    setFill(1, 1, 1);
    textRight('DEVIS ESTIMATIF', W - M, H - 48, 16, 'F2');
    setFill(0.84, 0.90, 1.0);
    textRight(`Réf. : ${quote.ref || 'ESTIMATION'}`, W - M, H - 66, 10, 'F1');
    textRight(`Date : ${quote.createdAtLabel || new Date().toLocaleDateString('fr-FR')}`, W - M, H - 81, 10, 'F1');

    let y = H - 142;

    // Deux colonnes : Atelier / Client
    const colW = (CW - 18) / 2;

    // Carte Atelier
    setFill(...C_SUBTLE);
    rectFill(M, y - 74, colW, 84);
    setStroke(...C_BORDER);
    rectStroke(M, y - 74, colW, 84, 0.8);

    setFill(...C_PRIMARY);
    text('ATELIER RÉPARATEK', M + 14, y - 6, 8.5, 'F2');
    setFill(...C_INK);
    text('Réparatek Atelier Express', M + 14, y - 22, 10.5, 'F2');
    setFill(...C_SEC);
    text('12 rue de l’Embellie, 56100 Lorient', M + 14, y - 37, 9.5, 'F1');
    text('Tél. : 06 62 50 96 94', M + 14, y - 51, 9.5, 'F1');
    text('Lun–Sam : 9h30–19h00', M + 14, y - 64, 9.0, 'F1');

    // Carte Client
    const cx = M + colW + 18;
    setFill(1, 1, 1);
    rectFill(cx, y - 74, colW, 84);
    setStroke(...C_BORDER);
    rectStroke(cx, y - 74, colW, 84, 0.8);

    setFill(...C_PRIMARY);
    text('CLIENT & PRISE EN CHARGE', cx + 14, y - 6, 8.5, 'F2');
    setFill(...C_INK);
    text(quote.clientName || 'Client (estimation rapide)', cx + 14, y - 22, 10.5, 'F2');
    setFill(...C_SEC);
    const contactLine = [quote.clientPhone, quote.clientEmail].filter(Boolean).join('  •  ');
    text(contactLine || 'Coordonnées à compléter lors du dépôt', cx + 14, y - 37, 9.0, 'F1');
    text(`Mode : ${quote.dropoffLabel || 'Dépôt à l’atelier (Réparatek)'}`, cx + 14, y - 51, 9.5, 'F1');
    text('Validité du devis : 30 jours', cx + 14, y - 64, 9.0, 'F1');

    y -= 104;

    // Bandeau Appareil concerné
    setFill(0.933, 0.957, 1.0);
    rectFill(M, y - 26, CW, 36);
    setStroke(0.75, 0.84, 1.0);
    rectStroke(M, y - 26, CW, 36, 0.8);
    setFill(...C_PRIMARY);
    text('APPAREIL', M + 14, y - 12, 8.5, 'F2');
    setFill(...C_INK);
    text(quote.deviceName || 'Appareil sélectionné', M + 74, y - 12, 11.5, 'F2');
    setFill(...C_SEC);
    textRight(`Durée estimée : ${formatDuration(quote.totalDuration)}`, W - M - 14, y - 12, 9.5, 'F1');

    y -= 58;

    // En-tête du tableau
    setFill(...C_INK);
    rectFill(M, y - 8, CW, 24);
    setFill(1, 1, 1);
    text('DÉSIGNATION DE L’INTERVENTION', M + 12, y, 8.8, 'F2');
    text('DÉLAI', M + 320, y, 8.8, 'F2');
    textRight('PRIX TTC', W - M - 12, y, 8.8, 'F2');

    y -= 28;

    const repairs = Array.isArray(quote.repairs) ? quote.repairs : [];
    const options = Array.isArray(quote.options) ? quote.options : [];
    const rows = [
      ...repairs.map((r) => ({
        title: r.name,
        sub: r.warranty || '',
        delay: r.durationLabel || '-',
        price: r.price === 0 ? 'Offert*' : fmtEuro(r.price)
      })),
      ...options.map((o) => ({
        title: `Option : ${o.label}`,
        sub: o.desc || 'Option complémentaire',
        delay: o.durationDelta ? `${o.durationDelta} min` : 'Inclus',
        price: `+${fmtEuro(o.price)}`
      }))
    ];

    if (rows.length === 0) {
      setFill(...C_MUTED);
      text('Aucune intervention sélectionnée.', M + 12, y, 10, 'F1');
      y -= 26;
    } else {
      rows.forEach((row, idx) => {
        const rowH = row.sub ? 36 : 26;
        if (idx % 2 === 1) {
          setFill(...C_SUBTLE);
          rectFill(M, y - rowH + 16, CW, rowH);
        }
        setFill(...C_INK);
        text(row.title.slice(0, 58), M + 12, y, 10, 'F2');
        if (row.sub) {
          setFill(...C_MUTED);
          text(row.sub.slice(0, 72), M + 12, y - 13, 8.3, 'F1');
        }
        setFill(...C_SEC);
        text(row.delay, M + 320, y, 9.2, 'F1');
        setFill(...C_INK);
        textRight(row.price, W - M - 12, y, 10, 'F2');

        setStroke(...C_BORDER);
        line(M, y - rowH + 16, W - M, y - rowH + 16, 0.5);
        y -= rowH;
      });
    }

    y -= 10;

    // Bloc remises éventuelles (multi-réparations / Bonus Réparation)
    if (quote.discount > 0) {
      setFill(...C_EMERALD_BG);
      rectFill(M, y - 10, CW, 24);
      setFill(...C_EMERALD);
      text('Remise multi-réparations (-10 % sur la prestation la moins chère)', M + 12, y - 2, 9.2, 'F2');
      textRight(`-${fmtEuro(quote.discount)}`, W - M - 12, y - 2, 9.8, 'F2');
      y -= 28;
    }

    if (quote.bonusAmount > 0) {
      setFill(...C_EMERALD_BG);
      rectFill(M, y - 10, CW, 24);
      setFill(...C_EMERALD);
      text('Bonus Réparation (éligible*, hors garantie constructeur)', M + 12, y - 2, 9.2, 'F2');
      textRight(`-${fmtEuro(quote.bonusAmount)}`, W - M - 12, y - 2, 9.8, 'F2');
      y -= 28;
    }

    y -= 6;

    // Encadré Total TTC
    setFill(...C_INK);
    rectFill(M + CW - 245, y - 34, 245, 52);
    setFill(0.75, 0.84, 1.0);
    text('TOTAL ESTIMÉ TTC', M + CW - 230, y - 2, 8.8, 'F2');
    setFill(1, 1, 1);
    textRight(fmtEuro(quote.total), W - M - 14, y - 22, 18, 'F2');

    // Garantie & durée à gauche du total
    setFill(...C_INK);
    text('Inclus avec votre intervention', M, y, 9.5, 'F2');
    setFill(...C_SEC);
    text(`• ${quote.warranty || 'Garantie 12 mois'}`, M, y - 15, 9.0, 'F1');
    text('• 25 points de contrôle avant restitution', M, y - 28, 9.0, 'F1');
    text('• Aucune facturation sans accord préalable', M, y - 41, 9.0, 'F1');

    y -= 72;

    // Notes client éventuelles
    if (quote.notes && String(quote.notes).trim()) {
      const noteLines = wrapText(quote.notes, 86).slice(0, 4);
      const boxH = 26 + noteLines.length * 13;
      setFill(...C_SUBTLE);
      rectFill(M, y - boxH + 14, CW, boxH);
      setStroke(...C_BORDER);
      rectStroke(M, y - boxH + 14, CW, boxH, 0.7);
      setFill(...C_PRIMARY);
      text('REMARQUES DU CLIENT', M + 12, y, 8.2, 'F2');
      setFill(...C_SEC);
      noteLines.forEach((ln, i) => {
        text(ln, M + 12, y - 14 - i * 13, 9.0, 'F1');
      });
      y -= boxH + 14;
    }

    // Conditions & pied de page
    const footY = 92;
    setStroke(...C_BORDER);
    line(M, footY + 26, W - M, footY + 26, 0.8);
    setFill(...C_MUTED);
    text(
      '* Diagnostic offert pour toute réparation effectuée (25 \u20AC TTC en cas de refus après diagnostic complet).',
      M,
      footY + 12,
      8.0,
      'F1'
    );
    text(
      '* Le Bonus Réparation (-25 \u20AC) est confirmé en atelier sous réserve d’éligibilité (matériel hors garantie constructeur).',
      M,
      footY,
      8.0,
      'F1'
    );
    text(
      'Devis sans engagement — aucun paiement en ligne requis. Vos données personnelles sont traitées conformément au RGPD.',
      M,
      footY - 14,
      8.0,
      'F1'
    );
    setFill(...C_INK);
    text('Réparatek', M, footY - 34, 8.8, 'F2');
    setFill(...C_MUTED);
    text('• 12 rue de l’Embellie, 56100 Lorient • 06 62 50 96 94', M + 48, footY - 34, 8.0, 'F1');

    // Assemblage PDF 1.4 avec table xref exacte en octets
    const streamStr = cmds.join('\n');
    const streamBytesLen = streamStr.length;

    const objects = [
      '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
      '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
      `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W.toFixed(2)} ${H.toFixed(2)}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n`,
      '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n',
      '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n',
      `6 0 obj\n<< /Length ${streamBytesLen} >>\nstream\n${streamStr}\nendstream\nendobj\n`
    ];

    let pdf = '%PDF-1.4\n%\xE2\xE3\xCF\xD3\n';
    const offsets = [0];
    for (const obj of objects) {
      offsets.push(pdf.length);
      pdf += obj;
    }

    const xrefOffset = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n`;
    pdf += '0000000000 65535 f \n';
    for (let i = 1; i <= objects.length; i++) {
      pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
    }
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

    return stringToBytes(pdf);
  }

  function downloadQuotePdf(quote) {
    const bytes = buildQuotePdfBytes(quote);
    const blob = new Blob([bytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const safeRef = String(quote.ref || 'estimation')
      .replace(/[^a-zA-Z0-9_-]/g, '-')
      .toLowerCase();
    const filename = `devis-reparatek-${safeRef}.pdf`;

    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();

    setTimeout(() => URL.revokeObjectURL(url), 4000);
    return filename;
  }

  window.REPARATEK_PDF = {
    buildQuotePdfBytes,
    downloadQuotePdf
  };
})();
