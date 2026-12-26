/* SINTIM Luxury Rides - fleet admin
   Manage vehicles in localStorage. Export/import cars.json for publishing.
   Changes persist in the browser until exported and committed to GitHub. */

(function () {
  'use strict';

  var form = document.getElementById('admin-car-form');
  var carList = document.getElementById('admin-car-list');
  var emptyMsg = document.getElementById('admin-empty');
  var saveBtn = document.getElementById('admin-save-btn');
  var resetBtn = document.getElementById('admin-reset-btn');
  var deleteBtn = document.getElementById('admin-delete-btn');
  var exportBtn = document.getElementById('admin-export-btn');
  var importFile = document.getElementById('admin-import-file');
  var carIdInput = document.getElementById('admin-car-id');

  var STORAGE_KEY = 'sintech_cars';

  /* --- Load cars -------------------------------------------------------- */

  var loadCars = function () {
    var raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        return JSON.parse(raw).cars || [];
      } catch (err) {
        console.error('Invalid stored car data', err);
      }
    }
    return [];
  };

  var saveCars = function (cars) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ cars: cars, updated: new Date().toISOString() }));
  };

  /* --- Render list ------------------------------------------------------ */

  var renderList = function () {
    var cars = loadCars();
    carList.innerHTML = '';

    if (cars.length === 0) {
      if (emptyMsg) emptyMsg.hidden = false;
      return;
    }
    if (emptyMsg) emptyMsg.hidden = true;

    cars.forEach(function (car, index) {
      var item = document.createElement('article');
      item.className = 'admin__car-item reveal-stagger';
      item.innerHTML =
        '<div class="admin__car-info">' +
          '<h3 class="admin__car-name">' + escapeHtml(car.name) + '</h3>' +
          '<p class="admin__car-meta">' + escapeHtml(car.make) + ' &middot; ' + car.year + ' &middot; ' +
          escapeHtml(car.type) + ' &middot; ' + car.seats + ' seats</p>' +
          '<p class="admin__car-pricing">$' + car.rate + '/day &middot; $' + car.price.toLocaleString() + ' to buy</p>' +
        '</div>' +
        '<div class="admin__car-actions">' +
          '<button type="button" class="btn btn--outline admin__edit" data-index="' + index + '">Edit</button>' +
          '<button type="button" class="btn btn--outline admin__delete" data-index="' + index + '" style="color: var(--alert); border-color: var(--alert);">Delete</button>' +
        '</div>';

      carList.appendChild(item);
    });

    // Wire edit/delete buttons
    carList.querySelectorAll('.admin__edit').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-index'), 10);
        loadCarIntoForm(idx);
      });
    });
    carList.querySelectorAll('.admin__delete').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-index'), 10);
        if (confirm('Delete "' + loadCars()[idx].name + '"? This cannot be undone.')) {
          var cars = loadCars();
          cars.splice(idx, 1);
          saveCars(cars);
          resetForm();
          renderList();
        }
      });
    });
  };

  /* --- Form helpers ----------------------------------------------------- */

  var loadCarIntoForm = function (index) {
    var cars = loadCars();
    var car = cars[index];

    carIdInput.value = index;
    document.getElementById('admin-name').value = car.name || '';
    document.getElementById('admin-type').value = car.type || '';
    document.getElementById('admin-make').value = car.make || '';
    document.getElementById('admin-year').value = car.year || '';
    document.getElementById('admin-seats').value = car.seats || '';
    document.getElementById('admin-rate').value = car.rate || '';
    document.getElementById('admin-price').value = car.price || '';
    document.getElementById('admin-image').value = car.image || '';
    document.getElementById('admin-description').value = car.description || '';
    document.getElementById('admin-features').value = (car.features || []).join(', ');

    saveBtn.textContent = 'Update vehicle';
    deleteBtn.hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  var resetForm = function () {
    form.reset();
    carIdInput.value = '';
    saveBtn.textContent = 'Save vehicle';
    deleteBtn.hidden = true;
  };

  var getFormData = function () {
    var featuresRaw = document.getElementById('admin-features').value;
    var features = featuresRaw.split(',').map(function (f) { return f.trim(); }).filter(function (f) { return f; });

    return {
      id: carIdInput.value || 'car-' + Date.now(),
      name: document.getElementById('admin-name').value,
      type: document.getElementById('admin-type').value,
      make: document.getElementById('admin-make').value,
      year: parseInt(document.getElementById('admin-year').value, 10) || 0,
      seats: parseInt(document.getElementById('admin-seats').value, 10) || 0,
      rate: parseInt(document.getElementById('admin-rate').value, 10) || 0,
      price: parseInt(document.getElementById('admin-price').value, 10) || 0,
      image: document.getElementById('admin-image').value,
      description: document.getElementById('admin-description').value,
      features: features
    };
  };

  var escapeHtml = function (text) {
    var div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  };

  /* --- Events ----------------------------------------------------------- */

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var car = getFormData();
    var cars = loadCars();

    if (carIdInput.value !== '') {
      // Update existing
      var idx = parseInt(carIdInput.value, 10);
      cars[idx] = car;
    } else {
      // Add new
      cars.push(car);
    }

    saveCars(cars);
    resetForm();
    renderList();
  });

  resetBtn.addEventListener('click', function (e) {
    e.preventDefault();
    resetForm();
  });

  deleteBtn.hidden = true;
  deleteBtn.addEventListener('click', function () {
    var idx = parseInt(carIdInput.value, 10);
    if (isNaN(idx)) return;
    var cars = loadCars();
    if (confirm('Delete "' + cars[idx].name + '"? This cannot be undone.')) {
      cars.splice(idx, 1);
      saveCars(cars);
      resetForm();
      renderList();
    }
  });

  /* --- Export / Import -------------------------------------------------- */

  exportBtn.addEventListener('click', function () {
    var data = loadCars();
    var exportObj = { cars: data, updated: new Date().toISOString(), version: '1.0' };
    var blob = new Blob([JSON.stringify(exportObj, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'cars.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });

  importFile.addEventListener('change', function () {
    var file = importFile.files[0];
    if (!file) return;

    var reader = new FileReader();
    reader.onload = function (e) {
      try {
        var data = JSON.parse(e.target.result);
        if (!data.cars || !Array.isArray(data.cars)) throw new Error('Invalid format');
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        renderList();
        importFile.value = '';
      } catch (err) {
        alert('Invalid cars.json file: ' + err.message);
      }
    };
    reader.readAsText(file);
  });

  /* --- Init ------------------------------------------------------------- */

  renderList();
})();
