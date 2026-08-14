// Персонализация демо-портфолио для фотографа Саши.
const updateElement = (selector, html) => {
  const element = document.querySelector(selector);
  if (element) element.innerHTML = html;
};

updateElement('.about-copy h2', 'Привет,<br>я <em>Саша.</em>');
updateElement('.about-copy > p:nth-of-type(2)', 'Снимаю людей, бренды и их важные истории уже более 8 лет. Мне близки характер, фактура и честная эмоция — без лишней постановки.');
updateElement('.about-copy > p:nth-of-type(3)', 'Мой стиль — контрастный, живой и уверенный. Я помогу с идеей, соберу кадр и сделаю так, чтобы в нём вы узнали себя.');
updateElement('footer p', '© 2026 Саша Волков · фотограф в Астане');

const aboutPortrait = document.querySelector('.about-image img');
if (aboutPortrait) {
  aboutPortrait.src = 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1100&q=80';
  aboutPortrait.alt = 'Фотограф Саша Волков';
}

const heroPortrait = document.querySelector('.hero-image');
if (heroPortrait) {
  heroPortrait.src = 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=2000&q=85';
  heroPortrait.alt = 'Мужской портрет в студийном свете';
}
