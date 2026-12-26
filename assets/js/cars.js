/* SINTIM Luxury Rides - car listing
   Reads car data from assets/data/cars.json, renders the grid,
   filters, sorts, and handles the empty state.
   With JavaScript disabled, cars.html shows a static fallback grid. */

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

  var cars = [];
  var render = function () {
    var t = typeSel ? typeSel.value : '';
    var m = makeSel ? makeSel.value : '';

    var filtered = cars.filter(function (c) {
      return (!t || c.type === t) && (!m || c.make === m);
    });

    // Sort
    var mode = sortSel ? sortSel.value : 'featured';
    var sorted = filtered.slice();
    if (mode === 'price-asc')       sorted.sort(function (a, b) { return a.price - b.price; });
    else if (mode === 'price-desc') sorted.sort(function (a, b) { return b.price - a.price; });
    else if (mode === 'rate-asc')   sorted.sort(function (a, b) { return a.rate - b.rate; });
    else if (mode === 'rate-desc')  sorted.sort(function (a, b) { return b.rate - a.rate; });
    // featured = original JSON order

    // Render
    grid.innerHTML = '';
    var shown = 0;
    sorted.forEach(function (c, i) {
      var card = document.createElement('article');
      card.className = 'car-card reveal-stagger';
      card.dataset.type = c.type;
      card.dataset.make = c.make;
      card.dataset.rate = c.rate;
      card.dataset.price = c.price;
      card.dataset.order = String(i);

      var priceHTML = '<p class="car-card__price">from $' + c.rate + ' <span>/ day</span></p>' +
        '<p class="car-card__buy">or $' + c.price.toLocaleString() + ' to buy</p>';

      card.innerHTML =
        '<div class="car-card__media">' +
          '<img src="' + c.image + '" alt="' + c.name + '" loading="lazy" width="400" height="300">' +
        '</div>' +
        '<div class="car-card__body">' +
          '<h2 class="car-card__name">' + c.name + '</h2>' +
          '<p class="car-card__spec">' + c.year + ' &middot; ' + c.transmission + ' &middot; ' + c.seats + ' seats</p>' +
          priceHTML +
          '<a class="link-arrow car-card__cta" href="car-' + c.id + '.html">View details<span aria-hidden="true">-</span></a>' +
        '</div>';

      grid.appendChild(card);
      shown++;
    });

    if (count) {
      count.innerHTML = '<strong>' + shown + '</strong> ' +
        (shown === 1 ? 'car' : 'cars') + ' available';
    }

    if (empty) empty.hidden = shown !== 0;
    grid.hidden = shown === 0;
  };

  var load = function () {
    fetch('assets/data/cars.json')
      .then(function (response) {
        if (!response.ok) throw new Error('Failed to load car data');
        return response.json();
      })
      .then(function (data) {
        cars = data.cars || [];
        // Populate make filter options from data
        if (makeSel) {
          var makes = [];
          cars.forEach(function (c) {
            if (makes.indexOf(c.make) === -1) makes.push(c.make);
          });
          makes.sort().forEach(function (make) {
            var opt = document.createElement('option');
            opt.value = make;
            opt.textContent = make;
            makeSel.appendChild(opt);
          });
        }
        render();
      })
      .catch(function (err) {
        console.error(err);
        if (empty) empty.hidden = false;
        if (grid) grid.hidden = true;
        if (count) count.textContent = 'Unable to load fleet.';
      });
  };

  [typeSel, makeSel, sortSel].forEach(function (el) {
    if (el) el.addEventListener('change', render);
  });

  if (reset) {
    reset.addEventListener('click', function () {
      if (typeSel) typeSel.value = '';
      if (makeSel) makeSel.value = '';
      if (sortSel) sortSel.value = 'featured';
      render();
    });
  }

  load();
})();
