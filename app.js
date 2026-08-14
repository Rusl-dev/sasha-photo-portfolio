const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const formModal = $('#formModal');
const adminModal = $('#adminModal');
const lightbox = $('#lightbox');

$$('[data-open-form]').forEach(button => button.addEventListener('click', () => formModal.showModal()));
$('#adminOpen').addEventListener('click', () => adminModal.showModal());
$$('.modal-close').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
$$('dialog').forEach(dialog => dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); }));

$$('.filters button').forEach(filter => filter.addEventListener('click', () => {
  $$('.filters button').forEach(button => button.classList.remove('active'));
  filter.classList.add('active');
  $$('.gallery-item').forEach(item => item.classList.toggle('hidden', filter.dataset.filter !== 'all' && item.dataset.category !== filter.dataset.filter));
}));

$$('.gallery-item').forEach(item => item.addEventListener('click', () => {
  $('img', lightbox).src = item.dataset.full;
  $('img', lightbox).alt = $('img', item).alt;
  lightbox.showModal();
}));

$('#bookingForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (form.website.value) return;
  $('.form-message', form).textContent = 'Спасибо! Ваша заявка отправлена. Я свяжусь с вами в ближайшее время.';
  form.reset();
});

$('.menu-toggle').addEventListener('click', () => $('.header').classList.toggle('menu-open'));
$$('.nav a').forEach(link => link.addEventListener('click', () => $('.header').classList.remove('menu-open')));
