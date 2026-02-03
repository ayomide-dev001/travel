// ===== NAV MENU TOGGLE =====
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
}

// ===== FOOTER YEAR =====
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ===== QUICK SEARCH FORM (HOME) =====
const quickSearchForm = document.getElementById("quickSearchForm");
const quickMessage = document.getElementById("quickMessage");

if (quickSearchForm) {
  quickSearchForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const from = document.getElementById("quickFrom").value.trim();
    const to = document.getElementById("quickTo").value.trim();
    const date = document.getElementById("quickDate").value;
    const travelClass = document.getElementById("quickClass").value;

    if (!from || !to || !date || !travelClass) {
      quickMessage.style.color = "red";
      quickMessage.textContent = "❌ Please fill all fields.";
      return;
    }

    // Save quick search for flights page
    localStorage.setItem(
      "quickSearch",
      JSON.stringify({ from, to, date, travelClass }),
    );

    quickMessage.style.color = "green";
    quickMessage.textContent =
      "✅ Searching flights... Redirecting to Flights page.";

    setTimeout(() => {
      window.location.href = "flights.html";
    }, 1200);
  });
}

// ===== CONTACT FORM (HOME) =====
const contactForm = document.getElementById("contactForm");
const contactMessage = document.getElementById("contactMessage");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!fullName || !email || !message) {
      contactMessage.style.color = "red";
      contactMessage.textContent =
        "❌ Please fill all fields before submitting.";
      return;
    }

    contactMessage.style.color = "green";
    contactMessage.textContent = `✅ Thanks ${fullName}! Your message has been sent.`;

    contactForm.reset();

    setTimeout(() => {
      contactMessage.textContent = "";
    }, 3000);
  });
}

/* ===========================
   FLIGHTS PAGE (DATA + FILTER)
=========================== */

const flightsGrid = document.getElementById("flightsGrid");

const flightsData = [
  {
    route: "Lagos → London",
    classType: "Economy",
    price: 850000,
    img: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1200&q=60",
  },
  {
    route: "Lagos → London",
    classType: "Business",
    price: 1250000,
    img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=60",
  },
  {
    route: "Lagos → Dubai",
    classType: "Economy",
    price: 720000,
    img: "https://images.unsplash.com/photo-1526481280695-3c687fd643ed?auto=format&fit=crop&w=1200&q=60",
  },
  {
    route: "Lagos → Dubai",
    classType: "Business",
    price: 1050000,
    img: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=60",
  },
  {
    route: "Abuja → New York",
    classType: "Economy",
    price: 1250000,
    img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=60",
  },
  {
    route: "Abuja → New York",
    classType: "First Class",
    price: 1900000,
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=60",
  },
  {
    route: "Lagos → Toronto",
    classType: "Economy",
    price: 1400000,
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=60",
  },
  {
    route: "Lagos → Toronto",
    classType: "Business",
    price: 1750000,
    img: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=60",
  },
  {
    route: "Lagos → Paris",
    classType: "Economy",
    price: 900000,
    img: "https://images.unsplash.com/photo-1526779259212-939e64788e3c?auto=format&fit=crop&w=1200&q=60",
  },
  {
    route: "Lagos → Paris",
    classType: "First Class",
    price: 2100000,
    img: "https://images.unsplash.com/photo-1526779259212-939e64788e3c?auto=format&fit=crop&w=1200&q=60",
  },
  {
    route: "Abuja → Dubai",
    classType: "Economy",
    price: 800000,
    img: "https://images.unsplash.com/photo-1526481280695-3c687fd643ed?auto=format&fit=crop&w=1200&q=60",
  },
  {
    route: "Abuja → Dubai",
    classType: "First Class",
    price: 1850000,
    img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=60",
  },
];

function formatMoney(amount) {
  return "₦" + amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function renderFlights(list) {
  if (!flightsGrid) return;

  flightsGrid.innerHTML = "";

  if (list.length === 0) {
    flightsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#6b7280; font-weight:800;">
      No flights found. Try changing your filter.
    </p>`;
    return;
  }

  list.forEach((flight) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${flight.img}" alt="${flight.route}" />
      <div class="card-body">
        <h3>${flight.route}</h3>
        <p><b>${flight.classType}</b> • ${formatMoney(flight.price)}</p>
        <button class="btn small" data-route="${flight.route}" data-class="${flight.classType}" data-price="${flight.price}">
          Book Now
        </button>
      </div>
    `;

    flightsGrid.appendChild(card);
  });

  // Book buttons
  document.querySelectorAll(".card button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const route = btn.getAttribute("data-route");
      const classType = btn.getAttribute("data-class");
      const price = Number(btn.getAttribute("data-price"));

      const booking = {
        route,
        classType,
        price,
        passengers: 1,
        date: new Date().toISOString().slice(0, 10),
        passengerName: "Guest User",
      };

      localStorage.setItem("booking", JSON.stringify(booking));
      window.location.href = "payment.html";
    });
  });
}

// Apply filter
const applyFilterBtn = document.getElementById("applyFilterBtn");
const resetFilterBtn = document.getElementById("resetFilterBtn");

function applyFilter() {
  const searchRoute =
    document.getElementById("searchRoute")?.value.trim().toLowerCase() || "";
  const classFilter = document.getElementById("classFilter")?.value || "All";
  const maxPrice = Number(document.getElementById("maxPrice")?.value || 0);

  let filtered = flightsData;

  if (searchRoute) {
    filtered = filtered.filter((f) =>
      f.route.toLowerCase().includes(searchRoute),
    );
  }

  if (classFilter !== "All") {
    filtered = filtered.filter((f) => f.classType === classFilter);
  }

  if (maxPrice > 0) {
    filtered = filtered.filter((f) => f.price <= maxPrice);
  }

  renderFlights(filtered);
}

if (applyFilterBtn) applyFilterBtn.addEventListener("click", applyFilter);

if (resetFilterBtn) {
  resetFilterBtn.addEventListener("click", () => {
    document.getElementById("searchRoute").value = "";
    document.getElementById("classFilter").value = "All";
    document.getElementById("maxPrice").value = "";
    renderFlights(flightsData);
  });
}

// Auto-fill from quick search
const quickSearch = localStorage.getItem("quickSearch");
if (quickSearch && flightsGrid) {
  const qs = JSON.parse(quickSearch);
  document.getElementById("searchRoute").value = `${qs.from} → ${qs.to}`;
  document.getElementById("classFilter").value = qs.travelClass;
  applyFilter();
  localStorage.removeItem("quickSearch");
} else if (flightsGrid) {
  renderFlights(flightsData);
}

/* ===========================
   PAYMENT PAGE
=========================== */
const sumRoute = document.getElementById("sumRoute");
const sumClass = document.getElementById("sumClass");
const sumPassengers = document.getElementById("sumPassengers");
const sumDate = document.getElementById("sumDate");
const sumTotal = document.getElementById("sumTotal");

const paymentForm = document.getElementById("paymentForm");
const paymentMessage = document.getElementById("paymentMessage");

const bookingData = localStorage.getItem("booking");

if (bookingData && sumRoute) {
  const booking = JSON.parse(bookingData);

  sumRoute.textContent = booking.route;
  sumClass.textContent = booking.classType;
  sumPassengers.textContent = booking.passengers;
  sumDate.textContent = booking.date;
  sumTotal.textContent = formatMoney(booking.price * booking.passengers);
}

if (paymentForm) {
  paymentForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const cardName = document.getElementById("cardName").value.trim();
    const cardNumber = document.getElementById("cardNumber").value.trim();
    const expiry = document.getElementById("expiry").value.trim();
    const cvv = document.getElementById("cvv").value.trim();

    if (!cardName || !cardNumber || !expiry || !cvv) {
      paymentMessage.style.color = "red";
      paymentMessage.textContent = "❌ Please fill all card details.";
      return;
    }

    if (!bookingData) {
      paymentMessage.style.color = "red";
      paymentMessage.textContent =
        "❌ No booking found. Please book a flight first.";
      return;
    }

    const booking = JSON.parse(bookingData);

    // Add passenger name from payment
    booking.passengerName = cardName;
    booking.ticketId = "SJ-" + Math.floor(100000 + Math.random() * 900000);
    booking.paid = true;

    localStorage.setItem("booking", JSON.stringify(booking));

    paymentMessage.style.color = "green";
    paymentMessage.textContent =
      "✅ Payment successful! Redirecting to ticket...";

    setTimeout(() => {
      window.location.href = "ticket.html";
    }, 1500);
  });
}

/* ===========================
   TICKET PAGE
=========================== */
const tPassenger = document.getElementById("tPassenger");
const tClass = document.getElementById("tClass");
const tPassengers = document.getElementById("tPassengers");
const tRoute = document.getElementById("tRoute");
const tDate = document.getElementById("tDate");
const tTotal = document.getElementById("tTotal");
const ticketId = document.getElementById("ticketId");
const ticketMessage = document.getElementById("ticketMessage");

if (ticketId) {
  const booking = localStorage.getItem("booking");

  if (!booking) {
    ticketMessage.style.color = "red";
    ticketMessage.textContent =
      "❌ No ticket found. Please book a flight first.";
  } else {
    const b = JSON.parse(booking);

    if (!b.paid) {
      ticketMessage.style.color = "red";
      ticketMessage.textContent =
        "❌ Payment not completed. Please pay to generate ticket.";
    } else {
      ticketId.textContent = b.ticketId || "SJ-000000";
      tPassenger.textContent = b.passengerName || "Guest User";
      tClass.textContent = b.classType;
      tPassengers.textContent = b.passengers;
      tRoute.textContent = b.route;
      tDate.textContent = b.date;
      tTotal.textContent = formatMoney(b.price * b.passengers);
    }
  }
}

// Print Ticket
const printTicketBtn = document.getElementById("printTicketBtn");
if (printTicketBtn) {
  printTicketBtn.addEventListener("click", () => {
    window.print();
  });
}
