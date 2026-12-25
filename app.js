const GAMES = [
  {
    id: 1,
    title: "Arcada",
    description: "Эта игра - воплощение сложности и азарта. Ставь свои рекорды и побивай их!.",
    version: "1.0",
    size: "15.3 MB",
    cover: "cover-arcada.png",
    downloadUrl: "https://github.com/maxkom253615-debug/game-Files/releases/download/v1.0/Arcada.zip"
  },
  {
    id: 2,
    title: "Казино Меллстрой & 9Б",
    description: "Долгожданная всеми колоборация Меллстроя с 9Б классом! Крути слоты, выигрвай деньги и открывай новых друзей!(игра в разработке, ближе к новому году выйдет бет-версия)",
    version: "0.0",
    size: "—",
    cover: "",
    badge: "Скоро",
    downloadUrl: ""
  }
];

const searchInput = document.getElementById("search");
const gamesContainer = document.getElementById("games");
const counterEl = document.getElementById("counter");
const emptyEl = document.getElementById("empty");

function renderGames(list) {
  gamesContainer.innerHTML = "";

  if (list.length === 0) {
    emptyEl.classList.remove("hidden");
    counterEl.textContent = "0 игр";
    return;
  }

  emptyEl.classList.add("hidden");
  counterEl.textContent = "Найдено: " + list.length;

  list.forEach(function (game) {
    const card = document.createElement("article");
    card.className = "card";

    const hasLink = Boolean(game.downloadUrl);

    const coverHtml = game.cover
      ? '<img src="' + game.cover + '" alt="' + game.title + '">'
      : '🎮';

    const badgeHtml = game.badge
      ? '<span class="badge-soon">' + game.badge + '</span>'
      : '';

    card.innerHTML =
      '<div class="card-cover">' + coverHtml + badgeHtml + '</div>' +
      '<div class="card-body">' +
        '<h2 class="card-title">' + game.title + '</h2>' +
        '<p class="card-desc">' + game.description + '</p>' +
        '<div class="card-meta">' +
          '<span>v' + game.version + '</span>' +
          '<span>' + game.size + '</span>' +
        '</div>' +
        '<a class="download-btn ' + (hasLink ? '' : 'disabled') + '" ' +
           'href="' + (hasLink ? game.downloadUrl : '#') + '" ' +
           (hasLink ? 'target="_blank" rel="noopener"' : '') + '>' +
           (hasLink ? '⬇ Скачать' : 'Ссылка скоро') +
        '</a>' +
      '</div>';

    gamesContainer.appendChild(card);
  });
}

searchInput.addEventListener("input", function () {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = GAMES.filter(function (g) {
    return g.title.toLowerCase().indexOf(query) !== -1 ||
           g.description.toLowerCase().indexOf(query) !== -1;
  });
  renderGames(filtered);
});

renderGames(GAMES);
