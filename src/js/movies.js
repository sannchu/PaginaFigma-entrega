document.addEventListener("DOMContentLoaded", () => {
  const addIcon = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>';
  const savedIcon = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4.2 4.2L19 6.8"></path></svg>';
  const menuIcon = '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.5"></circle><circle cx="12" cy="12" r="1.5"></circle><circle cx="19" cy="12" r="1.5"></circle></svg>';
  const cards = Array.from(document.querySelectorAll(".movie-card"));
  const library = document.querySelector("[data-library-movies]");
  const menu = document.getElementById("movie-actions-menu");
  const featuredSave = document.querySelector("[data-featured-save]");
  let activeTrigger = null;
  // Sonido al añadir a Mi lista (si el navegador bloquea el audio, se ignora).
  // <audio id="audio-gota"> del HTML: MP3 por defecto y OGG de respaldo.
  const dropSound = document.getElementById("audio-gota");
  if (dropSound) sonidoApp.registrar(dropSound);
  const playDrop = () => { if (!dropSound) return; dropSound.currentTime = 0; dropSound.play().catch(() => {}); };

  function closeMenu(returnFocus = false) {
    menu.hidden = true;
    if (activeTrigger) {
      activeTrigger.setAttribute("aria-expanded", "false");
      if (returnFocus) activeTrigger.focus();
    }
    activeTrigger = null;
  }

  function openMenu(button, keyboard = false) {
    if (activeTrigger === button && !menu.hidden) {
      closeMenu(true);
      return;
    }
    closeMenu();
    activeTrigger = button;
    button.setAttribute("aria-expanded", "true");
    menu.hidden = false;
    const bounds = button.getBoundingClientRect();
    const left = Math.max(8, Math.min(bounds.right - menu.offsetWidth, window.innerWidth - menu.offsetWidth - 8));
    const top = Math.max(8, Math.min(bounds.top - menu.offsetHeight - 6, window.innerHeight - menu.offsetHeight - 8));
    menu.style.left = `${left}px`;
    menu.style.top = `${top}px`;
    if (keyboard) menu.querySelector("button").focus();
  }

  cards.forEach(card => {
    const image = card.querySelector(".movie-poster");
    const poster = document.createElement("div");
    poster.className = "movie-poster-wrap";
    // Se mueve el <picture> completo (si existe) para no perder las fuentes WebP.
    const media = image.closest("picture") ?? image;
    media.before(poster);
    poster.append(media);

    const isNew = Boolean(card.closest("#nuevas"));
    if (isNew) {
      const badge = document.createElement("span");
      badge.className = "movie-badge movie-badge-new";
      badge.textContent = "Nuevo";
      badge.setAttribute("aria-hidden", "true");
      poster.append(badge);
    }

    const save = document.createElement("button");
    save.type = "button";
    save.className = "movie-list-toggle";
    const titleText = card.querySelector("h3").textContent.trim();
    const initiallySaved = Boolean(library);
    save.classList.toggle("is-saved", initiallySaved);
    save.innerHTML = initiallySaved ? savedIcon : addIcon;
    save.setAttribute("aria-pressed", String(initiallySaved));
    save.setAttribute("aria-label", `${initiallySaved ? "Quitar" : "Marcar"} ${titleText}`);
    save.addEventListener("click", () => {
      const checked = save.classList.toggle("is-saved");
      if (checked) playDrop();
      save.innerHTML = checked ? savedIcon : addIcon;
      save.setAttribute("aria-pressed", String(checked));
      save.setAttribute("aria-label", `${checked ? "Desmarcar" : "Marcar"} ${titleText}`);
      if (library && !checked) {
        card.closest(".library-card-item").remove();
      }
    });
    poster.append(save);

    const title = card.querySelector("h3");
    const titleRow = document.createElement("div");
    titleRow.className = "movie-title-row";
    title.before(titleRow);
    titleRow.append(title);
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "movie-menu-toggle";
    trigger.innerHTML = menuIcon;
    trigger.setAttribute("aria-label", `Más opciones para ${title.textContent}`);
    trigger.setAttribute("aria-haspopup", "menu");
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-controls", "movie-actions-menu");
    trigger.addEventListener("click", event => openMenu(trigger, event.detail === 0));
    titleRow.append(trigger);
  });

  menu.addEventListener("keydown", event => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const items = Array.from(menu.querySelectorAll("button"));
    const index = items.indexOf(document.activeElement);
    items[(index + (event.key === "ArrowDown" ? 1 : items.length - 1)) % items.length].focus();
  });
  document.addEventListener("click", event => {
    if (!menu.hidden && !menu.contains(event.target) && !event.target.closest(".movie-menu-toggle")) closeMenu();
  });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && !menu.hidden) closeMenu(true); });
  window.addEventListener("resize", () => closeMenu());
  window.addEventListener("scroll", () => closeMenu(), true);
  featuredSave?.setAttribute("aria-pressed", "false");
  featuredSave?.addEventListener("click", () => {
    const checked = featuredSave.getAttribute("aria-pressed") !== "true";
    if (checked) playDrop();
    featuredSave.setAttribute("aria-pressed", String(checked));
    featuredSave.textContent = checked ? "✓ En mi lista" : "+ Mi lista";
  });

  // --- Botón play/pausa del vídeo de portada ---
  const heroVideo = document.querySelector(".featured-video");
  const heroToggle = document.querySelector("[data-featured-playpause]");
  if (heroVideo && heroToggle) {
    const sync = () => {
      const playing = !heroVideo.paused;
      heroToggle.classList.toggle("is-paused", !playing);
      heroToggle.setAttribute("aria-label", playing ? "Pausar vídeo de portada" : "Reproducir vídeo de portada");
    };
    heroVideo.addEventListener("play", sync);
    heroVideo.addEventListener("pause", sync);
    heroToggle.addEventListener("click", () => {
      if (heroVideo.paused) heroVideo.play().catch(() => {}); else heroVideo.pause();
    });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) heroVideo.pause();
    else heroVideo.play().catch(() => {});
    sync();
  }

  // --- Tráiler en ventana modal ---
  const trailers = {
    cars: { title: "Cars", file: "motos-carrera-720p", poster: "motos-portada" },
    "spider-man: no way home": { title: "Spider-Man: No Way Home", file: "libelula-720p", poster: "superheroe-libelula" }
  };
  const modalEl = document.createElement("div");
  modalEl.className = "modal fade trailer-modal";
  modalEl.id = "trailerModal";
  modalEl.tabIndex = -1;
  modalEl.setAttribute("aria-labelledby", "trailerModalLabel");
  modalEl.setAttribute("aria-hidden", "true");
  modalEl.innerHTML = `<div class="modal-dialog modal-lg modal-dialog-centered"><div class="modal-content">
    <div class="modal-header"><h2 class="modal-title fs-5" id="trailerModalLabel">Tráiler</h2><button class="btn-close" type="button" data-bs-dismiss="modal" aria-label="Cerrar"></button></div>
    <div class="modal-body"></div></div></div>`;
  document.body.append(modalEl);
  const modalBody = modalEl.querySelector(".modal-body");
  const modalTitle = modalEl.querySelector(".modal-title");

  function openTrailer(titleText) {
    const data = trailers[titleText.trim().toLowerCase()];
    modalTitle.textContent = data ? `Tráiler: ${data.title}` : titleText;
    if (data) {
      modalBody.innerHTML = `<video class="w-100 h-auto rounded" controls autoplay playsinline preload="metadata" poster="../media/img/${data.poster}.webp" width="1280" height="720">
        <source src="../media/video/${data.file}.webm" type="video/webm">
        <source src="../media/video/${data.file}.mp4" type="video/mp4">
        <p>Tu navegador no reproduce vídeo.</p></video>`;
      sonidoApp.registrar(modalBody.querySelector("video"));
    } else {
      modalBody.innerHTML = "<p class=\"mb-0\">Esta película todavía no tiene tráiler disponible.</p>";
    }
    bootstrap.Modal.getOrCreateInstance(modalEl).show();
  }
  modalEl.addEventListener("hidden.bs.modal", () => { modalBody.innerHTML = ""; });

  // Ficha de la película: póster y valoración/género de la propia tarjeta.
  function openDetails(card) {
    modalTitle.textContent = card.querySelector("h3").textContent;
    modalBody.innerHTML = "<div class=\"row g-3 align-items-start\"><div class=\"col-5\"></div><div class=\"col-7\"><p class=\"fs-5 mb-0\"></p></div></div>";
    modalBody.querySelector(".col-5").append(card.querySelector("picture").cloneNode(true));
    modalBody.querySelector("p").innerHTML = card.querySelector(".movie-card-copy p").innerHTML;
    bootstrap.Modal.getOrCreateInstance(modalEl).show();
  }

  document.querySelector("[data-featured-trailer]")?.addEventListener("click", () => openTrailer("Cars"));
  const menuAction = (selector, action) => menu.querySelector(selector)?.addEventListener("click", () => {
    const card = activeTrigger?.closest(".movie-card");
    closeMenu();
    if (card) action(card);
  });
  menuAction("[data-menu-details]", openDetails);
  menuAction("[data-menu-trailer]", card => openTrailer(card.querySelector("h3").textContent));

  document.querySelectorAll(".movie-section").forEach(section => {
    const row = section.querySelector(".movie-grid");
    const previous = section.querySelector("[data-carousel-prev]");
    const next = section.querySelector("[data-carousel-next]");
    const update = () => {
      previous.disabled = row.scrollLeft <= 1;
      next.disabled = row.scrollLeft + row.clientWidth >= row.scrollWidth - 1;
    };
    const move = direction => row.scrollBy({ left: direction * Math.max(row.clientWidth * 0.8, 160), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    previous.addEventListener("click", () => move(-1));
    next.addEventListener("click", () => move(1));
    row.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  });

});
