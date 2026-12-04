(function () {
  "use strict";

  /* ---------------- Gallery ---------------- */

  const gallery = document.getElementById("gallery");
  const thumbPath = (name) => `assets/photos/thumb/${name}`;
  const fullPath = (name) => `assets/photos/full/${name}`;

  PHOTOS.forEach((name, index) => {
    const btn = document.createElement("button");
    btn.className = "gallery__item";
    btn.type = "button";
    btn.dataset.index = String(index);
    btn.setAttribute("aria-label", `Pokaż zdjęcie ${index + 1} z ${PHOTOS.length}`);

    const img = document.createElement("img");
    img.src = thumbPath(name);
    img.loading = "lazy";
    img.alt = `Zdjęcie mieszkania ${index + 1}`;

    btn.appendChild(img);
    gallery.appendChild(btn);
  });

  /* ---------------- Lightbox ---------------- */

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const btnClose = document.getElementById("lightboxClose");
  const btnPrev = document.getElementById("lightboxPrev");
  const btnNext = document.getElementById("lightboxNext");

  let currentIndex = 0;

  function showPhoto(index) {
    currentIndex = (index + PHOTOS.length) % PHOTOS.length;
    const name = PHOTOS[currentIndex];
    lightboxImg.src = fullPath(name);
    lightboxImg.alt = `Zdjęcie mieszkania ${currentIndex + 1}`;
    lightboxCounter.textContent = `${currentIndex + 1} / ${PHOTOS.length}`;
  }

  function openLightbox(index) {
    showPhoto(index);
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  gallery.addEventListener("click", (event) => {
    const btn = event.target.closest(".gallery__item");
    if (!btn) return;
    openLightbox(Number(btn.dataset.index));
  });

  btnClose.addEventListener("click", closeLightbox);
  btnPrev.addEventListener("click", () => showPhoto(currentIndex - 1));
  btnNext.addEventListener("click", () => showPhoto(currentIndex + 1));

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showPhoto(currentIndex - 1);
    if (event.key === "ArrowRight") showPhoto(currentIndex + 1);
  });

  /* ---------------- Map ---------------- */

  const HOME = { lat: 52.2319054, lng: 21.0135471 };

  const POINTS_OF_INTEREST = [
    {
      name: "Metro Centrum (M1)",
      note: "ok. 3 min pieszo",
      lat: 52.2304781,
      lng: 21.010369,
    },
    {
      name: "Metro Świętokrzyska (M1/M2)",
      note: "ok. 3 min pieszo",
      lat: 52.2347774,
      lng: 21.009138,
    },
    {
      name: "Dworzec Centralny",
      note: "ok. 10 min pieszo",
      lat: 52.2288207,
      lng: 21.00316,
    },
    {
      name: "Złote Tarasy",
      note: "ok. 10 min pieszo",
      lat: 52.2300714,
      lng: 21.0024449,
    },
    {
      name: "Pasaż Wiecha",
      note: "kawiarnie, restauracje, sklepy",
      lat: 52.2317523,
      lng: 21.0114929,
    },
  ];

  function makePin(color, size) {
    const el = document.createElement("div");
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.style.background = color;
    el.style.borderRadius = "50% 50% 50% 0";
    el.style.transform = "rotate(-45deg)";
    el.style.border = "2px solid #fff";
    el.style.boxShadow = "0 2px 6px rgba(0,0,0,.4)";
    return el;
  }

  // Kafelki z OpenFreeMap (darmowe, bez klucza API, bez limitów) zamiast
  // tile.openstreetmap.org, który blokuje ruch spoza zwykłych przeglądarek.
  // Styl "positron" to prosta, płaska mapa bez budynków 3D.
  const map = new maplibregl.Map({
    container: "map",
    style: "https://tiles.openfreemap.org/styles/positron",
    center: [HOME.lng, HOME.lat],
    zoom: 15,
    pitch: 0,
    bearing: 0,
    dragRotate: false,
    pitchWithRotate: false,
    touchPitch: false,
    scrollZoom: false,
  });

  map.addControl(new maplibregl.NavigationControl({ showCompass: false, visualizePitch: false }), "top-right");

  new maplibregl.Marker({ element: makePin("#a9744f", 24), anchor: "bottom" })
    .setLngLat([HOME.lng, HOME.lat])
    .setPopup(
      new maplibregl.Popup({ offset: 24 }).setHTML(
        "<strong>ul. Chmielna 27/31</strong><br>Mieszkanie do wynajęcia"
      )
    )
    .addTo(map)
    .togglePopup();

  POINTS_OF_INTEREST.forEach((poi) => {
    new maplibregl.Marker({ element: makePin("#3b7dd8", 18), anchor: "bottom" })
      .setLngLat([poi.lng, poi.lat])
      .setPopup(
        new maplibregl.Popup({ offset: 18 }).setHTML(`<strong>${poi.name}</strong><br>${poi.note}`)
      )
      .addTo(map);
  });

  const bounds = new maplibregl.LngLatBounds([HOME.lng, HOME.lat], [HOME.lng, HOME.lat]);
  POINTS_OF_INTEREST.forEach((poi) => bounds.extend([poi.lng, poi.lat]));

  map.on("load", () => {
    map.fitBounds(bounds, { padding: 60, duration: 0 });
  });

  map.getCanvas().addEventListener("focus", () => map.scrollZoom.enable());
  map.getCanvas().addEventListener("blur", () => map.scrollZoom.disable());
})();
