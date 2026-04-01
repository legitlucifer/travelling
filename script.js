/* ===========================
   TRAVEL EXPLORER — script.js
   =========================== */

/* ─────────────────────────────────────
   1. CITY DATA
   ───────────────────────────────────── */
const cityData = {
  mumbai: {
    name: "Mumbai",
    tagline: "The City of Dreams — where every street tells a story.",
    heroImage: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=1600&h=700&q=80",
    spots: [
      {
        name: "Gateway of India",
        type: "Landmark",
        image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "Majestic arch monument built during the British Raj, standing proudly at the edge of the Arabian Sea. The perfect starting point for every Mumbai visit."
      },
      {
        name: "Marine Drive",
        type: "Promenade",
        image: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "A sweeping 3.6 km boulevard along the coast, nicknamed the Queen's Necklace for its glittering lights at night. Ideal for evening strolls."
      },
      {
        name: "Elephanta Caves",
        type: "Heritage Site",
        image: "https://images.unsplash.com/photo-1609766418204-94aae0ecfdfc?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "UNESCO World Heritage rock-cut cave temples dedicated to Lord Shiva, accessible by a scenic ferry ride from the Gateway of India."
      },
      {
        name: "Juhu Beach",
        type: "Beach",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "Mumbai's most popular beach, famous for its street food stalls serving vada pav, bhel puri and pani puri as the sun sets over the sea."
      },
      {
        name: "Chhatrapati Shivaji Terminus",
        type: "Architecture",
        image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "A stunning Victorian Gothic railway station and UNESCO Heritage Site — one of the finest examples of 19th-century architecture in India."
      }
    ]
  },

  goa: {
    name: "Goa",
    tagline: "Golden beaches, warm people, and a lifetime of sunsets.",
    heroImage: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1600&h=700&q=80",
    spots: [
      {
        name: "Baga Beach",
        type: "Beach",
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "One of Goa's busiest and most vibrant beaches, lined with shacks, water sports, and a buzzing nightlife scene that goes well into the early hours."
      },
      {
        name: "Basilica of Bom Jesus",
        type: "Heritage Site",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "A UNESCO World Heritage baroque church housing the remains of St. Francis Xavier — one of the oldest and most revered churches in India."
      },
      {
        name: "Dudhsagar Waterfalls",
        type: "Nature",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "A spectacular four-tiered waterfall cascading 310 metres down the Western Ghats — one of India's tallest, best visited after the monsoon."
      },
      {
        name: "Fort Aguada",
        type: "Landmark",
        image: "https://images.unsplash.com/photo-1477587458883-47145ed6979c?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "A 17th-century Portuguese fort perched on a hilltop offering panoramic views of the Arabian Sea and Sinquerim Beach below."
      },
      {
        name: "Anjuna Flea Market",
        type: "Shopping",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "Every Wednesday, this iconic flea market comes alive with colourful stalls selling handicrafts, spices, jewellery, and vintage Goan memorabilia."
      }
    ]
  },

  delhi: {
    name: "Delhi",
    tagline: "Millennia of history, alive in every lane and monument.",
    heroImage: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1600&h=700&q=80",
    spots: [
      {
        name: "Red Fort",
        type: "Landmark",
        image: "https://images.unsplash.com/photo-1585135497273-1a86b971bdca?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "The iconic 17th-century Mughal fort built by Emperor Shah Jahan, from whose ramparts India's Prime Minister addresses the nation on Independence Day."
      },
      {
        name: "Qutub Minar",
        type: "Heritage Site",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "The world's tallest brick minaret, a 73-metre-high UNESCO World Heritage Site that dates back to the 12th century and the Delhi Sultanate era."
      },
      {
        name: "India Gate",
        type: "Monument",
        image: "https://images.unsplash.com/photo-1592436054440-0dbaad91d3e0?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "A war memorial and national symbol standing at the end of Rajpath, dedicated to 84,000 Indian soldiers — best visited at night when it is illuminated."
      },
      {
        name: "Humayun's Tomb",
        type: "Heritage Site",
        image: "https://images.unsplash.com/photo-1526711657229-e7e080ed7aa1?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "A magnificent Mughal garden-tomb that served as the inspiration for the Taj Mahal. This UNESCO site blends Persian and Indian architectural styles."
      },
      {
        name: "Chandni Chowk",
        type: "Markets & Culture",
        image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "One of the oldest and busiest markets in Old Delhi — a sensory overload of spices, street food, wedding markets, and centuries-old havelis."
      }
    ]
  },

  jaipur: {
    name: "Jaipur",
    tagline: "The Pink City — where royalty is written in every stone.",
    heroImage: "https://images.unsplash.com/photo-1477587458883-47145ed6979c?auto=format&fit=crop&w=1600&h=700&q=80",
    spots: [
      {
        name: "Amber Fort",
        type: "Landmark",
        image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "A majestic fort-palace complex perched on the Aravalli hills, blending Rajput and Mughal architecture with mirror-work halls and elephant rides."
      },
      {
        name: "Hawa Mahal",
        type: "Architecture",
        image: "https://images.unsplash.com/photo-1524613032530-449a5d94c285?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "The Palace of Winds — a five-storey pink sandstone façade with 953 latticed windows designed so royal ladies could observe street festivals unseen."
      },
      {
        name: "City Palace",
        type: "Heritage Site",
        image: "https://images.unsplash.com/photo-1477587458883-47145ed6979c?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "The royal residence of the Maharaja of Jaipur, featuring museums, courtyards, and a stunning collection of textiles, weapons, and royal artefacts."
      },
      {
        name: "Jantar Mantar",
        type: "Science & History",
        image: "https://images.unsplash.com/photo-1598977123118-4e30ba3c4f5b?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "A UNESCO World Heritage astronomical observatory built in 1734 containing the world's largest stone sundial and 19 astronomical instruments."
      },
      {
        name: "Nahargarh Fort",
        type: "Landmark",
        image: "https://images.unsplash.com/photo-1603262110263-9c5b1f9e4b01?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "Overlooking the city from the Aravalli ridge, Nahargarh (Tiger Fort) offers the most spectacular panoramic views of Jaipur, especially at sunset."
      }
    ]
  }
};


/* ─────────────────────────────────────
   2. INIT ON DOM READY
   ───────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  initNavToggle();
  initSearchPage();
  initCityPage();
});


/* ─────────────────────────────────────
   3. HAMBURGER NAV TOGGLE
   ───────────────────────────────────── */
function initNavToggle() {
  const hamburger = document.getElementById("hamburger");
  const navLinks  = document.getElementById("navLinks");
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("open");
      navLinks.classList.remove("open");
    });
  });
}


/* ─────────────────────────────────────
   4. DESTINATIONS SEARCH
   ───────────────────────────────────── */
function initSearchPage() {
  const searchInput = document.getElementById("searchInput");
  if (!searchInput) return;
  searchInput.addEventListener("input", filterDestinations);
}

function filterDestinations() {
  const query    = document.getElementById("searchInput").value.toLowerCase().trim();
  const cards    = document.querySelectorAll(".dest-card");
  const noResult = document.getElementById("no-results");
  let visible    = 0;

  cards.forEach(card => {
    const cityKey = card.getAttribute("data-city") || "";
    const heading = card.querySelector("h3")?.textContent.toLowerCase() || "";
    const desc    = card.querySelector("p")?.textContent.toLowerCase() || "";
    const match   = !query || cityKey.includes(query) || heading.includes(query) || desc.includes(query);
    card.style.display = match ? "" : "none";
    if (match) visible++;
  });

  if (noResult) noResult.style.display = (visible === 0) ? "block" : "none";
}


/* ─────────────────────────────────────
   5. CITY PAGE
   ───────────────────────────────────── */
function initCityPage() {
  const spotsGrid = document.getElementById("spotsGrid");
  if (!spotsGrid) return;

  const params  = new URLSearchParams(window.location.search);
  const cityKey = (params.get("city") || "").toLowerCase();
  const city    = cityData[cityKey];

  if (!city) {
    document.getElementById("cityName").textContent = "City Not Found";
    spotsGrid.innerHTML = `<p style="color:var(--clr-muted)">We could not find data for this city. <a href="destinations.html" style="color:var(--clr-accent)">Browse all destinations →</a></p>`;
    return;
  }

  /* Hero */
  const hero = document.getElementById("cityHero");
  if (hero) {
    hero.style.backgroundImage    = `linear-gradient(180deg,rgba(13,17,23,0.15) 0%,rgba(13,17,23,0.88) 100%),url('${city.heroImage}')`;
    hero.style.backgroundSize     = "cover";
    hero.style.backgroundPosition = "center center";
    hero.style.backgroundRepeat   = "no-repeat";
  }

  document.getElementById("cityName").textContent    = city.name;
  document.getElementById("cityTagline").textContent = city.tagline;
  document.title = `${city.name} — Travel Explorer`;

  const spotsTitle = document.getElementById("spotsTitle");
  if (spotsTitle) spotsTitle.textContent = `Best Spots in ${city.name}`;

  /* Spot cards */
  spotsGrid.innerHTML = city.spots.map(spot => `
    <div class="spot-card">
      <div class="spot-card-img-wrap">
        <img
          class="spot-card-img"
          src="${spot.image}"
          alt="${spot.name}"
          loading="lazy"
          onerror="this.parentElement.classList.add('img-error');this.style.display='none';"
        />
      </div>

      <div class="spot-card-body">
        <span class="spot-type">${spot.type}</span>
        <h3>${spot.name}</h3>
        <p>${spot.desc}</p>
      </div>
    </div>
  `).join("");
}


/* ─────────────────────────────────────
   6. CONTACT FORM VALIDATION
   ───────────────────────────────────── */
function submitForm() {
  const name    = document.getElementById("name");
  const email   = document.getElementById("email");
  const message = document.getElementById("message");
  const success = document.getElementById("formSuccess");
  let valid = true;

  ["nameError","emailError","messageError"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = "none";
  });
  if (success) success.style.display = "none";

  if (!name || name.value.trim().length < 2)              { showError("nameError");    valid = false; }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { showError("emailError");   valid = false; }
  if (!message || message.value.trim().length < 10)       { showError("messageError"); valid = false; }

  if (valid) {
    name.value = ""; email.value = ""; message.value = "";
    if (success) success.style.display = "block";
  }
}

function showError(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = "block";
}
