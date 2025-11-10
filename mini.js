const hotels = [
  { name: "Taj Palace", city: "Mumbai", price: 6500, img: "https://images.unsplash.com/photo-1566073771259-6a8506099945" },
  { name: "The Oberoi", city: "Delhi", price: 7100, img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde" },
  { name: "Leela Palace", city: "Bangalore", price: 7200, img: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&auto=format&fit=crop " },
  { name: "Marriott", city: "Pune", price: 5600, img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32" },
  { name: "Hyatt Regency", city: "Kolkata", price: 5800, img: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/677308184.jpg?k=ffdb7b90521013e96623934a6bec8894a2f39173abbf7074f6d18518c0fa0ae8&o=" },
  { name: "ITC Grand Chola", city: "Chennai", price: 6300, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjD4MlMirRYKTcvEAVigz2eyoMVFJbCt2Zrg&s" },
  { name: "Trident", city: "Jaipur", price: 6900, img: "https://images.unsplash.com/photo-1590490360182-c33d57733427" },
  { name: "Novotel", city: "Hyderabad", price: 5500, img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d" },
  { name: "Holiday Inn", city: "Goa", price: 5900, img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be" },
  { name: "Radisson Blu", city: "Ahmedabad", price: 5200, img: "https://i0.wp.com/theluxurytravelexpert.com/wp-content/uploads/2023/07/ROYAL-SUITE-AT-HOTEL-PLAZA-ATHENEE.jpg?ssl=1" },
  { name: "JW Marriott", city: "Chandigarh", price: 6600, img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c" },
  { name: "Lalit Ashok", city: "Bangalore", price: 5800, img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b" },
  { name: "The Park", city: "Vizag", price: 5400, img: "https://cdn.luxe.digital/media/20230830105612/most-expensive-hotels-atlantis-the-royal-dubai-luxe-digital-780x520.jpg" },
  { name: "Four Seasons", city: "Mumbai", price: 7900, img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb" },
  { name: "Vivanta", city: "Delhi", price: 6800, img: "https://cdn.luxe.digital/media/20240606052713/most-expensive-hotels-luxe-digital-1-1200x600.jpg" }
];

const grid = document.getElementById("hotelGrid");
const select = document.getElementById("hotelSelect");
const searchInput = document.getElementById("searchHotel");
const sortSelect = document.getElementById("sortHotels");

function loadHotels(data = hotels) {
  grid.innerHTML = "";
  select.innerHTML = "<option value=''>Select Hotel</option>";
  data.forEach(h => {
    const card = document.createElement("div");
    card.className = "hotel-card";
    card.innerHTML = `
      <img src="${h.img}?auto=format&fit=crop&w=800&q=80" alt="${h.name}">
      <h3>${h.name}</h3>
      <p>${h.city}</p>
      <p><b>₹${h.price}/night</b></p>
    `;
    grid.appendChild(card);

    const option = document.createElement("option");
    option.textContent = h.name;
    option.value = h.name;
    select.appendChild(option);
  });
}
loadHotels();

searchInput.addEventListener("input", e => {
  const value = e.target.value.toLowerCase();
  const filtered = hotels.filter(h => h.name.toLowerCase().includes(value) || h.city.toLowerCase().includes(value));
  loadHotels(filtered);
});

sortSelect.addEventListener("change", e => {
  const val = e.target.value;
  let sorted = [...hotels];
  if (val === "name") sorted.sort((a,b) => a.name.localeCompare(b.name));
  if (val === "price") sorted.sort((a,b) => a.price - b.price);
  loadHotels(sorted);
});

document.getElementById("bookingForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const hotel = document.getElementById("hotelSelect").value;
  const msg = document.getElementById("bookingMsg");
  msg.textContent = `Booking confirmed! ${name}, your stay at ${hotel} is successfully booked.`;
  msg.style.color = "#28a745";
  e.target.reset();
});

document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("✅ Your message has been sent successfully!");
  e.target.reset();
});
