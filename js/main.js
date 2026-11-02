/* ==========================================================
   Portofolio – interaksi halaman
   ========================================================== */
(function () {
  'use strict';

  var header = document.getElementById('header');
  var nav = document.getElementById('nav');
  var navToggle = document.getElementById('navToggle');
  var navLinks = nav.querySelectorAll('a[href^="#"]');

  /* ---------- Animasi masuk hero (sekali saat halaman dibuka) ---------- */
  window.addEventListener('load', function () {
    document.body.classList.add('is-loaded');
  });

  /* ---------- Tahun otomatis di footer ---------- */
  var tahun = document.getElementById('tahun');
  if (tahun) tahun.textContent = new Date().getFullYear();

  /* ---------- Bayangan header saat halaman digulir ---------- */
  function updateHeader() {
    header.classList.toggle('scrolled', window.scrollY > 8);
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* ---------- Menu di layar kecil ---------- */
  function setMenu(open) {
    nav.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  }

  navToggle.addEventListener('click', function () {
    setMenu(!nav.classList.contains('open'));
  });

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () { setMenu(false); });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      navToggle.focus();
    }
  });

  /* ---------- Tandai menu sesuai bagian yang sedang dilihat ---------- */
  var sections = Array.prototype.map.call(navLinks, function (link) {
    return document.querySelector(link.getAttribute('href'));
  });

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(function (section) {
      if (section) observer.observe(section);
    });
  }

  /* ---------- Formulir kontak ---------- */
  var form = document.getElementById('contactForm');
  var status = document.getElementById('formStatus');

  var rules = {
    nama: function (v) {
      return v.trim().length >= 2 ? '' : 'Tulis nama Anda.';
    },
    email: function (v) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Tulis alamat email yang valid, contoh: nama@email.com.';
    },
    pesan: function (v) {
      return v.trim().length >= 10 ? '' : 'Tulis pesan minimal 10 karakter.';
    }
  };

  function validateField(name) {
    var input = form.elements[name];
    var message = rules[name](input.value);
    var wrapper = input.closest('.field');
    wrapper.classList.toggle('invalid', message !== '');
    input.setAttribute('aria-invalid', message !== '' ? 'true' : 'false');
    document.getElementById(name + 'Error').textContent = message;
    return message === '';
  }

  Object.keys(rules).forEach(function (name) {
    form.elements[name].addEventListener('blur', function () { validateField(name); });
    form.elements[name].addEventListener('input', function () {
      if (form.elements[name].closest('.field').classList.contains('invalid')) validateField(name);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.textContent = '';

    var allValid = Object.keys(rules).map(validateField).every(Boolean);
    if (!allValid) {
      status.textContent = 'Periksa kolom yang ditandai, lalu kirim lagi.';
      return;
    }

    /* Membuka aplikasi email dengan pesan yang sudah terisi.
       Alamat tujuan diatur pada atribut data-email di index.html. */
    var tujuan = form.getAttribute('data-email');
    var subjek = 'Pesan dari portofolio: ' + form.elements.nama.value.trim();
    var isi = form.elements.pesan.value.trim() +
      '\n\n— ' + form.elements.nama.value.trim() +
      ' (' + form.elements.email.value.trim() + ')';

    window.location.href = 'mailto:' + tujuan +
      '?subject=' + encodeURIComponent(subjek) +
      '&body=' + encodeURIComponent(isi);

    status.textContent = 'Aplikasi email Anda akan terbuka dengan pesan yang sudah terisi.';
    form.reset();
  });
})();
