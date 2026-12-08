(function () {
  // chips: only one active at a time
  var chips = document.querySelectorAll('.chip');
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      chips.forEach(function (x) { x.classList.remove('chip_active'); });
      c.classList.add('chip_active');
    });
  });

  // cards: clicking one puts its text into the input box
  var input = document.querySelector('.composer__input');
  document.querySelectorAll('.card').forEach(function (card) {
    card.addEventListener('click', function (e) {
      e.preventDefault();
      input.value = card.textContent.trim();
      input.focus();
    });
  });

  // bottom banner can be closed
  var promo = document.getElementById('promo');
  document.getElementById('promo-close').addEventListener('click', function () {
    promo.classList.add('promo_hidden');
  });

  // left menu: active item follows the click
  var items = document.querySelectorAll('.menu__item');
  items.forEach(function (it) {
    it.addEventListener('click', function (e) {
      e.preventDefault();
      items.forEach(function (x) { x.classList.remove('menu__item_active'); });
      it.classList.add('menu__item_active');
    });
  });

  // ---------- "Show more" popup ----------
  var modal = document.getElementById('modal');
  var search = document.getElementById('modal-search');
  var list = document.getElementById('modal-list');
  var empty = document.getElementById('modal-empty');
  var modalCards = list.querySelectorAll('.card');

  function openModal() {
    modal.classList.remove('modal_hidden');
    search.value = '';
    filter();
    search.focus();
    document.body.classList.add('no-scroll');
  }
  function closeModal() {
    modal.classList.add('modal_hidden');
    document.body.classList.remove('no-scroll');
  }
  function filter() {
    var q = search.value.trim().toLowerCase(), shown = 0;
    modalCards.forEach(function (c) {
      var ok = c.textContent.toLowerCase().indexOf(q) !== -1;
      c.classList.toggle('card_hidden', !ok);
      if (ok) shown++;
    });
    empty.classList.toggle('modal__empty_hidden', shown !== 0);
  }
  document.getElementById('show-more').addEventListener('click', openModal);
  modal.querySelectorAll('[data-close]').forEach(function (b) { b.addEventListener('click', closeModal); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.classList.contains('modal_hidden')) closeModal(); });
  search.addEventListener('input', filter);
  modalCards.forEach(function (card) {
    card.addEventListener('click', function (e) {
      e.preventDefault();
      input.value = card.textContent.trim();
      closeModal();
      input.focus();
    });
  });
})();
