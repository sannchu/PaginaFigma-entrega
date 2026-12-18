// Sonido de la aplicación: un único interruptor (botón de la cabecera) silencia o activa
// todos los audios y vídeos con sonido. La preferencia se guarda en el navegador.
const sonidoApp = (() => {
  const clave = "movieapp.silenciado";
  const registrados = new Set();
  let silenciado = false;
  try { silenciado = localStorage.getItem(clave) === "1"; } catch { /* sin almacenamiento: empieza con sonido */ }

  const iconoActivo = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>';
  const iconoSilencio = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/></svg>';

  // La portada va siempre en silencio (es decorativa): no se toca.
  const aplicar = () => {
    document.querySelectorAll("audio, video:not(.featured-video)").forEach(medio => { medio.muted = silenciado; });
    registrados.forEach(medio => { medio.muted = silenciado; });
  };

  const boton = document.getElementById("sound-toggle");
  const pintar = () => {
    if (!boton) return;
    const texto = silenciado ? "Activar los sonidos" : "Silenciar los sonidos";
    boton.innerHTML = silenciado ? iconoSilencio : iconoActivo;
    boton.setAttribute("aria-pressed", String(silenciado));
    boton.setAttribute("aria-label", texto);
    boton.title = texto;
  };

  boton?.addEventListener("click", () => {
    silenciado = !silenciado;
    try { localStorage.setItem(clave, silenciado ? "1" : "0"); } catch { /* el cambio vale para esta visita */ }
    aplicar();
    pintar();
  });
  pintar();

  // Los <audio> están en el HTML (con sus <source>); el audio o vídeo que se manejan desde JS
  // se registran aquí para obedecer al interruptor.
  const registrar = (medio) => { registrados.add(medio); medio.muted = silenciado; return medio; };

  return { registrar };
})();

document.addEventListener("DOMContentLoaded", () => {
  document.addEventListener("keydown", (event) => {
    if (event.key === "Tab") document.documentElement.classList.add("using-keyboard");
  });
  document.addEventListener("pointerdown", () => {
    document.documentElement.classList.remove("using-keyboard");
  });
  const page = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const loginForm = document.getElementById("login-form");
  const loginModal = document.getElementById("loginModal");
  const contactForm = document.getElementById("contact-form");
  const filterToggle = document.querySelector(".filter-toggle");
  const filterOptions = document.getElementById("filter-options");
  filterToggle?.addEventListener("click", () => {
    const open = filterToggle.getAttribute("aria-expanded") !== "true";
    filterToggle.setAttribute("aria-expanded", String(open));
    filterOptions.classList.toggle("is-collapsed", !open);
  });
  const themeKey = "movieapp.theme";

  let savedTheme = page.dataset.defaultTheme === "light" ? "light" : "dark";
  try {
    const preference = window.localStorage.getItem(themeKey);
    if (preference === "light" || preference === "dark") savedTheme = preference;
  } catch {
    // La página sigue funcionando si el navegador bloquea el almacenamiento local.
  }

  function setTheme(theme) {
    page.setAttribute("data-bs-theme", theme);
    if (themeToggle) {
      if (themeToggle.classList.contains("theme-toggle")) {
        themeToggle.innerHTML = theme === "dark"
          ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42M6.35 17.65l-1.42 1.42"/></svg>'
          : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5Z"/></svg>';
      } else {
        themeToggle.textContent = theme === "dark" ? "Modo claro" : "Modo oscuro";
      }
      themeToggle.title = theme === "dark" ? "Cambiar al modo claro" : "Cambiar al modo oscuro";
      themeToggle.setAttribute("aria-label", `Cambiar al modo ${theme === "dark" ? "claro" : "oscuro"}`);
      themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    }
  }

  setTheme(savedTheme);

  themeToggle?.addEventListener("click", () => {
    const nextTheme = page.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    try {
      window.localStorage.setItem(themeKey, nextTheme);
    } catch {
      // El cambio visual se conserva durante esta visita aunque no haya almacenamiento.
    }
  });

  loginForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    loginForm.classList.add("was-validated");

    if (!loginForm.checkValidity()) {
      return;
    }

    bootstrap.Modal.getOrCreateInstance(loginModal).hide();
  });

  loginModal?.addEventListener("hidden.bs.modal", () => {
    loginForm.reset();
    loginForm.classList.remove("was-validated");
  });

  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    contactForm.classList.add("was-validated");

    if (contactForm.checkValidity()) {
      window.alert("¡Formulario enviado con éxito!");
    }
  });
});


// Sonido de entrada: suena una vez por visita. Si el navegador bloquea el audio
// hasta que el usuario interactúe, se reproduce con el primer clic o tecla.
(() => {
  try { if (sessionStorage.getItem("sonido-entrada")) return; } catch { /* sin almacenamiento: suena en cada página */ }
  // <audio id="audio-entrada"> del HTML: OGG por defecto y MP3 de respaldo.
  const audio = document.getElementById("audio-entrada");
  if (!audio) return;
  sonidoApp.registrar(audio);
  const reproducir = () => audio.play().then(() => {
    try { sessionStorage.setItem("sonido-entrada", "1"); } catch { /* se ignora */ }
  });
  reproducir().catch(() => {
    const espera = new AbortController();
    const alInteractuar = () => { espera.abort(); reproducir().catch(() => {}); };
    ["click", "keydown"].forEach(tipo => addEventListener(tipo, alInteractuar, { signal: espera.signal }));
  });
})();

// Música de ambiente del perfil: a los 2 segundos de entrar empieza a sonar con el volumen al 20 %.
// El <audio> tiene controls y está dentro del desplegable «Ajustes de música» (cerrado por defecto):
// suena aunque el panel esté cerrado, y al abrirlo el usuario puede pausarla o cambiar el volumen.
// Si el navegador bloquea la reproducción automática, suena con el primer clic o tecla.
(() => {
  const musica = document.getElementById("audio-musica-perfil");
  if (!musica) return;
  // perfil.html#ajustes-musica abre el panel directamente.
  if (location.hash === "#ajustes-musica") {
    document.getElementById("profile-music-panel")?.classList.add("show");
    const boton = document.querySelector('[data-bs-target="#profile-music-panel"]');
    boton?.classList.remove("collapsed");
    boton?.setAttribute("aria-expanded", "true");
  }
  sonidoApp.registrar(musica);
  musica.volume = 0.2;
  const reproducir = () => musica.play();
  setTimeout(() => {
    if (!musica.paused) return;
    reproducir().catch(() => {
      // Firefox y Edge bloquean el sonido automático hasta que el usuario interactúa con la página:
      // se reintenta en cada interacción y solo se deja de escuchar cuando por fin suena.
      const espera = new AbortController();
      const alInteractuar = () => { reproducir().then(() => espera.abort()).catch(() => {}); };
      ["pointerdown", "click", "keydown", "touchend"].forEach(tipo => addEventListener(tipo, alInteractuar, { signal: espera.signal }));
    });
  }, 2000);
})();
