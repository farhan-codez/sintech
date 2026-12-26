/* SINTIM Luxury Rides - car listing
   Reads the hero search's query string, filters the grid, sorts, and
   handles the empty state. Works with no network; degrades to the full
   list if JavaScript is unavailable. */

(function () {
  'use strict';

  var grid = document.getElementById('fleet');
  if (!grid) return;

  var params = new URLSearchParams(window.location.search);
  var service = (params.get('service') || '').toLowerCase();
  var type = (params.get('type') || '').toLowerCase();

  /* Only rent and buy describe a car. Anything else is one of the
     workshop services, so send it to the services page instead. */
  var CAR_SERVICES = { rent: true, buy: true, '': true };
  if (service && !CAR_SERVICES[service]) {
    window.location.replace('services.html#' + encodeURIComponent(service));
    return;
  }

  var intent = service === 'buy' ? 'buy' : 'rent';
  document.body.dataset.intent = intent;

  var note = document.getElementById('intent-note');
  if (note) {
    note.hidden = false;
    note.textContent = intent === 'buy'
      ? 'Showing sale prices'
      : 'Showing daily hire rates';
  }

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.car-card'));
  cards.forEach(function (c, i) { c.dataset.order = String(i); });

  var typeSel = document.getElementById('filter-type');
  var makeSel = document.getElementById('filter-make');
  var sortSel = document.getElementById('filter-sort');
  var count = document.getElementById('result-count');
  var empty = document.getElementById('empty');
  var reset = document.getElementById('reset-filters');

  // Adopt the hero search's vehicle type when it matches an option.
  if (type && typeSel) {
    Array.prototype.some.call(typeSel.options, function (o) {
      if (o.value === type) { typeSel.value = type; return true; }
      return false;
    });
  }

  function compare(a, b, key, dir) {
    return (Number(a.dataset[key]) - Number(b.dataset[key])) * dir;
  }

  function sortCards(mode) {
    var arr = cards.slice();
    if (mode === 'price-asc')       arr.sort(function (a, b) { return compare(a, b, 'price', 1); });
    else if (mode === 'price-desc') arr.sort(function (a, b) { return compare(a, b, 'price', -1); });
    else if (mode === 'rate-asc')   arr.sort(function (a, b) { return compare(a, b, 'rate', 1); });
    else if (mode === 'rate-desc')  arr.sort(function (a, b) { return compare(a, b, 'rate', -1); });
    else                            arr.sort(function (a, b) { return Number(a.dataset.order) - Number(b.dataset.order); });
    arr.forEach(function (c) { grid.appendChild(c); });
  }

  function apply() {
    var t = typeSel ? typeSel.value : '';
    var m = makeSel ? makeSel.value : '';
    var shown = 0;

    cards.forEach(function (c) {
      var ok = (!t || c.dataset.type === t) && (!m || c.dataset.make === m);
      c.hidden = !ok;
      if (ok) shown++;
    });

    if (sortSel) sortCards(sortSel.value);

    if (count) {
      count.innerHTML = '<strong>' + shown + '</strong> ' +
        (shown === 1 ? 'car' : 'cars') + ' available';
    }

    if (empty) empty.hidden = shown !== 0;
    grid.hidden = shown === 0;
  }

  [typeSel, makeSel, sortSel].forEach(function (el) {
    if (el) el.addEventListener('change', apply);
  });

  if (reset) {
    reset.addEventListener('click', function () {
      if (typeSel) typeSel.value = '';
      if (makeSel) makeSel.value = '';
      if (sortSel) sortSel.value = 'featured';
      apply();
    });
  }

  apply();
})();
