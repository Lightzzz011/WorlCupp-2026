const matchSelect = document.getElementById("matchSelect");
const seatSelect = document.getElementById("seatSelect");
const priceEl = document.getElementById("price");
const bookBtn = document.getElementById("bookBtn");
const bookingsList = document.getElementById("bookingsList");

let matches = [];
const seatPrices = { vip: 200, regular: 100, economy: 50 };

// Load matches from JSON
fetch("data/matches.json")
  .then(res => res.json())
  .then(data => {
    matches = data;
    matches.forEach(match => {
      const option = document.createElement("option");
      option.value = match.id;
      option.text = `${match.team1} vs ${match.team2} - ${match.date}`;
      matchSelect.appendChild(option);
    });
    updatePrice();
    loadBookings();
  });

// Update price when seat type or match changes
seatSelect.addEventListener("change", updatePrice);
matchSelect.addEventListener("change", updatePrice);

function updatePrice() {
  const seatType = seatSelect.value;
  priceEl.textContent = seatPrices[seatType];
}

// Book ticket
bookBtn.addEventListener("click", () => {
  const matchId = parseInt(matchSelect.value);
  const seatType = seatSelect.value;
  const match = matches.find(m => m.id === matchId);
  const price = seatPrices[seatType];

  const booking = { match: `${match.team1} vs ${match.team2}`, seatType, price };
  
  // Save to localStorage
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  bookings.push(booking);
  localStorage.setItem("bookings", JSON.stringify(bookings));

  loadBookings();
  alert(`Ticket booked for ${booking.match} (${seatType.toUpperCase()})`);
});

// Display bookings
function loadBookings() {
  bookingsList.innerHTML = "";
  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  bookings.forEach((b, idx) => {
    const li = document.createElement("li");
    li.textContent = `${b.match} - ${b.seatType.toUpperCase()} - $${b.price}`;
    bookingsList.appendChild(li);
  });
}
