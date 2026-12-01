'use strict';

{
  const colorFamilies = [
    {
      label: 'Primary colors',
      role: 'Primary color',
      colors: [
        { key: 'wine', name: 'Wine', hex: '#4A0716', ink: '#F7F1E7', shade: 'Deep burgundy',
          use: 'Use for primary buttons, hero graphics, and dark panels.' },
        { key: 'parchment', name: 'Parchment', hex: '#F7F1E7', ink: '#242424', shade: 'Warm ivory',
          use: 'Use for stationery, warm secondary surfaces, and editorial whitespace.' },
        { key: 'ivory', name: 'Ivory', hex: '#FCF8F1', ink: '#242424', shade: 'Light warm ivory',
          use: 'Use for the main page canvas and light backgrounds for the burgundy wordmark.' }
      ]
    },
    {
      label: 'Accent colors',
      role: 'Accent color',
      colors: [
        { key: 'charcoal', name: 'Charcoal', hex: '#242424', ink: '#F7F1E7', shade: 'Soft near-black',
          use: 'Use for body text, icons, and subtle graphic details.' },
        { key: 'antique-gold', name: 'Antique Gold', hex: '#C69A51', ink: '#242424', shade: 'Muted amber gold',
          use: 'Use sparingly for foil, fine accents, and small highlights.' }
      ]
    },
    {
      label: 'Supporting neutrals',
      role: 'Supporting neutral',
      colors: [
        { key: 'stone', name: 'Stone', hex: '#DAD2C7', ink: '#242424', shade: 'Warm gray-beige',
          use: 'Use for secondary backgrounds and image surrounds.' },
        { key: 'sand', name: 'Sand', hex: '#D3BCA8', ink: '#242424', shade: 'Warm beige',
          use: 'Use for warmer secondary panels, photographic backdrops, and quieter graphics that balance wine and charcoal.' }
      ]
    }
  ].map((family) => ({
    ...family,
    colors: family.colors.map((color) => ({ ...color, role: family.role }))
  }));

  const palette = colorFamilies.flatMap((family) => family.colors);
  const paletteBands = document.querySelector('#palette-bands');
  const stage = document.querySelector('#color-stage');
  const stagePhoto = document.querySelector('#color-stage-photo');
  const stagePicker = document.querySelector('#color-stage-picker');
  const copyButton = document.querySelector('#copy-color-hex');
  const copyStatus = document.querySelector('#copy-status');
  const announcement = document.querySelector('#palette-announcement');
  const fields = Object.fromEntries(
    ['role', 'name', 'shade', 'hex', 'rgb', 'lab', 'use'].map((id) =>
      [id, document.querySelector('#specimen-' + id)])
  );
  const buttons = [];
  let activeColor;

  function paletteButton(color, compact) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = compact ? 'stage-color' : 'palette-color';
    button.dataset.color = color.key;
    button.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-controls', 'color-specimen');
    button.style.setProperty('--sample', color.hex);
    button.style.setProperty('--sample-ink', color.ink);

    if (compact) {
      button.title = color.name;
      button.setAttribute('aria-label', 'Show ' + color.name);
    } else {
      const name = document.createElement('strong');
      const hex = document.createElement('span');
      name.textContent = color.name;
      hex.textContent = color.hex;
      button.append(name, hex);
    }

    button.addEventListener('click', (event) => {
      showColor(color);
      if (compact) return;
      if (event.detail === 0) {
        stagePicker.querySelector('[data-color="' + color.key + '"]').focus({ preventScroll: true });
      }
      const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
      stage.scrollIntoView({ behavior, block: 'start' });
    });
    buttons.push(button);
    return button;
  }

  for (const family of colorFamilies) {
    const band = document.createElement('div');
    band.className = 'palette-band';
    band.setAttribute('role', 'group');
    band.setAttribute('aria-label', family.label);

    const label = document.createElement('p');
    label.className = 'palette-band-label';
    label.textContent = family.label;

    const swatches = document.createElement('div');
    swatches.className = 'palette-band-colors';
    swatches.append(...family.colors.map((color) => paletteButton(color, false)));
    band.append(label, swatches);
    paletteBands.append(band);
  }

  stagePicker.append(...palette.map((color) => paletteButton(color, true)));

  function rgbChannels(hex) {
    return hex.slice(1).match(/../g).map((channel) => Number.parseInt(channel, 16));
  }

  // CSS Color 4 sRGB-to-XYZ matrix combined with its D65-to-D50 adaptation.
  function labD50(rgb) {
    const xyzD50 = [
      [0.4360657469, 0.3851515096, 0.1430784200],
      [0.2224931771, 0.7168870131, 0.0606198098],
      [0.0139239215, 0.0970813242, 0.7140993568]
    ];
    const white = [0.3457 / 0.3585, 1, (1 - 0.3457 - 0.3585) / 0.3585];
    const linear = rgb.map((channel) => channel / 255)
      .map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
    const [x, y, z] = xyzD50.map((row, i) =>
      row.reduce((sum, weight, j) => sum + weight * linear[j], 0) / white[i]
    ).map((value) => value > 216 / 24389 ? Math.cbrt(value) : (value * 24389 / 27 + 16) / 116);

    return [116 * y - 16, 500 * (x - y), 200 * (y - z)]
      .map((value) => (Math.abs(value) < 0.05 ? 0 : value).toFixed(1));
  }

  function updatePhoto(color) {
    const source = 'assets/palette-' + color.key + '.webp';
    if (stagePhoto.getAttribute('src') === source) {
      stagePhoto.classList.remove('is-changing');
      return;
    }

    stagePhoto.classList.add('is-changing');
    const nextPhoto = new Image();
    nextPhoto.src = source;
    nextPhoto.decode().then(() => {
      if (activeColor.key !== color.key) return;
      stagePhoto.src = source;
      stagePhoto.classList.remove('is-changing');
    }).catch(() => {
      if (activeColor.key === color.key) stagePhoto.removeAttribute('src');
    });
  }

  function showColor(color) {
    if (activeColor?.key === color.key) return;
    const hadSelection = Boolean(activeColor);
    activeColor = color;
    stage.dataset.paletteColor = color.key;
    stage.style.setProperty('--specimen', color.hex);
    stage.style.setProperty('--specimen-ink', color.ink);

    const rgb = rgbChannels(color.hex);
    const spec = { ...color, rgb: rgb.join(', '), lab: labD50(rgb).join(', ') };
    for (const [key, field] of Object.entries(fields)) field.textContent = spec[key];
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.color === color.key));
    }
    copyStatus.textContent = '';
    if (hadSelection) announcement.textContent = color.name + ' textures and color values shown.';
    updatePhoto(color);
  }

  copyButton.addEventListener('click', async () => {
    const hex = activeColor.hex;
    const copied = await copyGuideText(hex, copyButton).catch(() => false);
    if (activeColor.hex === hex) copyStatus.textContent = copied ? 'Copied ' + hex : hex;
  });

  showColor(palette[0]);
}
