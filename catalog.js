'use strict';

{
  const buttonGrid = document.querySelector('.catalog-button-grid');
  const stateOptions = document.querySelector('.catalog-state-options');
  const exampleButtons = [...buttonGrid.querySelectorAll('[data-example]')];
  const feedback = document.querySelector('#catalog-button-feedback');

  stateOptions.addEventListener('click', (event) => {
    const selected = event.target.closest('[data-button-state]');
    if (!selected) return;

    const state = selected.dataset.buttonState;
    buttonGrid.dataset.state = state;
    for (const option of stateOptions.querySelectorAll('button')) {
      option.setAttribute('aria-pressed', String(option === selected));
    }
    for (const example of exampleButtons) example.disabled = state === 'disabled';
    feedback.textContent = '';
  });

  buttonGrid.addEventListener('click', (event) => {
    const activated = event.target.closest('[data-example]');
    if (!activated || activated.disabled) return;
    feedback.textContent = activated.dataset.example + ' example activated.';
  });

  const measurements = [...document.querySelectorAll('[data-measure]')].map((value) => ({
    value,
    source: document.querySelector(value.dataset.source),
    property: value.dataset.measure
  }));
  const formatNumber = new Intl.NumberFormat('en', { maximumFractionDigits: 1 });

  function refreshMeasurements() {
    for (const { value, source, property } of measurements) {
      const measurement = getComputedStyle(source).getPropertyValue(property);
      value.textContent = measurement.endsWith('px')
        ? formatNumber.format(Number.parseFloat(measurement)) + ' px'
        : measurement;
    }
  }

  refreshMeasurements();
  window.addEventListener('resize', refreshMeasurements);
}
