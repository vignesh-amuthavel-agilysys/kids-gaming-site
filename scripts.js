// Kids Gaming Site JS
// Fetch branding, theme, and games data, then populate DOM

async function fetchJSON(path) {
  const res = await fetch(path);
  return res.json();
}

async function loadBranding() {
  const branding = await fetchJSON('data/branding.json');
  document.getElementById('logo').src = branding.logo;
  document.getElementById('slogan').textContent = branding.slogan;
  document.getElementById('contact').textContent = branding.contact;
  // TODO: student exercise - populate social links
}

async function loadTheme() {
  const theme = await fetchJSON('data/theme.json');
  for (const [key, value] of Object.entries(theme.colors)) {
    document.documentElement.style.setProperty(`--${key}`, value);
  }
  document.documentElement.style.setProperty('--font-main', theme.font);
}

async function loadGames() {
  const games = await fetchJSON('data/games.json');
  document.getElementById('site-title').textContent = games.title;
  document.getElementById('site-tagline').textContent = games.tagline;
  document.getElementById('countdown').textContent = `Countdown: ${games.countdown}`;
  const gamesList = document.getElementById('games-list');
  gamesList.innerHTML = '';
  games.games.forEach(game => {
    const card = document.createElement('div');
    card.className = 'game-card';
    card.tabIndex = 0;
    card.innerHTML = `<h2>${game.name}</h2><p>${game.description}</p>`;
    gamesList.appendChild(card);
  });
  // TODO: student exercise - add game launch buttons
}

window.addEventListener('DOMContentLoaded', async () => {
  await loadBranding();
  await loadTheme();
  await loadGames();
});
// TODO: student exercise - add countdown timer logic
