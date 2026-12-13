(function () {
  'use strict';
  var site = window.SITE;
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var lang = saved === 'en' ? 'en' : 'ar';

  function el(tag, text) {
    var n = document.createElement(tag);
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function render() {
    var t = site[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.style.setProperty('--accent', site.accent);
    document.title = t.name;

    document.querySelectorAll('[data-k]').forEach(function (n) {
      n.textContent = t[n.getAttribute('data-k')] || '';
    });

    var services = document.getElementById('services');
    services.replaceChildren();
    t.services.forEach(function (s) {
      var card = el('div');
      card.className = 'card';
      card.append(el('h3', s.title), el('p', s.text));
      services.append(card);
    });

    var hours = document.getElementById('hours');
    hours.replaceChildren();
    t.hours.forEach(function (row) {
      var tr = el('tr');
      tr.append(el('td', row[0]), el('td', row[1]));
      hours.append(tr);
    });

    var wa = 'https://wa.me/' + String(site.whatsapp).replace(/\D/g, '') + '?text=' + encodeURIComponent(t.whatsappMessage);
    document.getElementById('cta').href = wa;
    document.getElementById('float').href = wa;
    document.getElementById('map').href = site.mapLink;
    document.getElementById('call').href = 'tel:' + String(site.phone).replace(/[^\d+]/g, '');
    document.getElementById('year').textContent = new Date().getFullYear();
  }

  document.getElementById('lang').addEventListener('click', function () {
    lang = lang === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem('lang', lang); } catch (e) {}
    render();
  });

  render();
})();
