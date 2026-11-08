/* SINTIM Luxury Rides — contact form
   A static site has no server to post to, so submit composes a WhatsApp
   message instead. The form keeps action="mailto:…" as the no-JS path. */

(function () {
  'use strict';

  var form = document.getElementById('contact-form');
  if (!form) return;

  var WA = 'https://wa.me/233241234567?text=';

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = form.elements.name.value.trim();
    var phone = form.elements.phone.value.trim();
    var email = form.elements.email.value.trim();
    var service = form.elements.service;
    var serviceLabel = service.value
      ? service.options[service.selectedIndex].text
      : '';
    var message = form.elements.message.value.trim();

    var parts = ['Hi Sintim,', '', 'Name: ' + name];
    if (phone) parts.push('Phone: ' + phone);
    if (email) parts.push('Email: ' + email);
    if (serviceLabel) parts.push('Service: ' + serviceLabel);
    parts.push('', message);

    var url = WA + encodeURIComponent(parts.join('\n'));

    // 'noopener' in the features string makes window.open return null, which
    // would defeat the popup-block check below — so sever opener afterwards.
    var win = window.open(url, '_blank');
    if (win) {
      win.opener = null;
    } else {
      document.getElementById('form-fallback').hidden = false;
    }
  });
})();
