const matchesGrid = document.getElementById("matchesGrid");

// Load matches from JSON
fetch("data/matches.json")
  .then(res => res.json())
  .then(matches => {
    matches.forEach(match => {
      const card = document.createElement("div");
      card.className = "match-card";

      const team1 = match.team1;
      const team2 = match.team2;
      const date = new Date(match.date);
      const stage = match.stage;
      const venue = match.venue;

      card.innerHTML = `
        <h3>${team1} vs ${team2}</h3>
        <p><strong>Date:</strong> ${date.toDateString()}</p>
        <p><strong>Stage:</strong> ${stage}</p>
        <p><strong>Venue:</strong> ${venue}</p>
      `;

      // Add live badge if match is today
      const today = new Date();
      if (
        date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear()
      ) {
        const liveBadge = document.createElement("div");
        liveBadge.className = "live-badge";
        liveBadge.textContent = "LIVE";
        card.appendChild(liveBadge);
      }

      matchesGrid.appendChild(card);
    });
  });
