const winnersGrid = document.getElementById("winnersGrid");
const searchInput = document.getElementById("searchInput");

let winners = [];

// Load winners from JSON
fetch("data/winners.json")
  .then(res => res.json())
  .then(data => {
    winners = data;
    displayWinners(winners);
  });

// Display winners
function displayWinners(list) {
  winnersGrid.innerHTML = "";
  list.forEach(winner => {
    const card = document.createElement("div");
    card.className = "winner-card";

    card.innerHTML = `
      <h3>${winner.country} (${winner.year})</h3>
      <p><strong>Score:</strong> ${winner.score}</p>
      <p><strong>MVP:</strong> ${winner.mvp}</p>
      <img src="assets/images/trophy.png" class="trophy-icon" alt="Trophy" />
    `;
    winnersGrid.appendChild(card);
  });
}

// Filter/search functionality
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  const filtered = winners.filter(
    w => w.country.toLowerCase().includes(query) || w.year.toString().includes(query)
  );
  displayWinners(filtered);
});
