(() => {
  const $ = (s) => document.querySelector(s);
  const musica = $("#musica");
  const btnMusica = $("#btn-musica");
  const particulas = $("#particulas");

  /* ---------- Cielo con estrellas ---------- */
  const cielo = $("#cielo");
  for (let i = 0; i < 90; i++) {
    const e = document.createElement("span");
    e.className = "estrella";
    e.style.left = Math.random() * 100 + "%";
    e.style.top = Math.random() * 75 + "%";
    e.style.setProperty("--t", 2 + Math.random() * 4 + "s");
    e.style.setProperty("--d", -Math.random() * 5 + "s");
    if (Math.random() < 0.15) e.style.width = e.style.height = "3px";
    cielo.appendChild(e);
  }

  /* ---------- Pétalos y mandarinitas cayendo ---------- */
  function soltarAlgo() {
    const el = document.createElement("span");
    if (Math.random() < 0.35) { el.textContent = ["🍊", "🍊", "🩷", "🎀"][Math.floor(Math.random() * 4)]; el.style.fontSize = 14 + Math.random() * 10 + "px"; }
    else el.className = "petalo";
    el.classList.add("cae");
    el.style.left = Math.random() * 100 + "vw";
    el.style.setProperty("--dur", 8 + Math.random() * 7 + "s");
    el.style.setProperty("--x", (Math.random() - 0.5) * 200 + "px");
    el.style.setProperty("--rot", (Math.random() - 0.5) * 720 + "deg");
    particulas.appendChild(el);
    el.addEventListener("animationend", () => el.remove());
  }
  let lluvia = null;
  const empezarLluvia = () => { if (!lluvia) lluvia = setInterval(soltarAlgo, 900); };

  /* ---------- Toques: corazones y mandarinas ---------- */
  const emojis = ["🩷", "🩷", "🍊", "✨", "🎀", "🩷"];
  function chispas(x, y, n = 6) {
    for (let i = 0; i < n; i++) {
      const c = document.createElement("span");
      c.className = "chispa";
      c.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      const ang = Math.random() * Math.PI * 2, dist = 40 + Math.random() * 70;
      c.style.left = x + "px"; c.style.top = y + "px";
      c.style.setProperty("--x", Math.cos(ang) * dist + "px");
      c.style.setProperty("--y", Math.sin(ang) * dist + "px");
      particulas.appendChild(c);
      c.addEventListener("animationend", () => c.remove());
    }
  }
  document.addEventListener("pointerdown", (ev) => chispas(ev.clientX, ev.clientY, 5));

  /* ---------- Navegación entre escenas ---------- */
  const orden = ["e-inicio", "e-nombre", "e-flores", "e-razones", "e-fotos", "e-dibujo", "e-baile", "e-carta", "e-pregunta", "e-final"];
  let actual = 0;
  const alEntrar = {};
  function ir(id) {
    document.querySelector(".escena.activa")?.classList.remove("activa");
    const sec = document.getElementById(id);
    sec.classList.add("activa");
    actual = orden.indexOf(id);
    alEntrar[id]?.();
  }
  function siguiente() {
    let i = actual + 1;
    while (orden[i] && document.getElementById(orden[i]).dataset.saltar) i++;
    if (orden[i]) ir(orden[i]);
  }
  document.querySelectorAll(".siguiente:not(#btn-repetir)").forEach((b) => b.addEventListener("click", siguiente));

  /* ---------- 0 · Entrada ---------- */
  $("#btn-mandarina").addEventListener("click", (ev) => {
    const b = ev.currentTarget;
    if (b.classList.contains("explota")) return;
    b.classList.add("explota");
    chispas(ev.clientX || innerWidth / 2, ev.clientY || innerHeight / 2, 18);
    musica.volume = 0.8;
    musica.play().then(() => btnMusica.classList.remove("oculto")).catch(() => btnMusica.classList.remove("oculto"));
    empezarLluvia();
    setTimeout(() => ir("e-nombre"), 650);
  });

  btnMusica.addEventListener("click", () => {
    if (musica.paused) { musica.play(); btnMusica.textContent = "🔊"; }
    else { musica.pause(); btnMusica.textContent = "🔇"; }
  });

  /* ---------- 1 · Nombre y contador ---------- */
  $("#nombre").innerHTML = [...DATOS.nombre].map((l, i) => `<span style="--d:${0.15 * i}s">${l}</span>`).join("");
  $("#apodo").textContent = DATOS.apodo;

  function tiempoJuntos() {
    const ahora = new Date(), ini = DATOS.inicio;
    let meses = (ahora.getFullYear() - ini.getFullYear()) * 12 + ahora.getMonth() - ini.getMonth();
    let ancla = new Date(ini); ancla.setMonth(ini.getMonth() + meses);
    if (ancla > ahora) { meses--; ancla = new Date(ini); ancla.setMonth(ini.getMonth() + meses); }
    let resto = Math.max(0, Math.floor((ahora - ancla) / 1000));
    const dias = Math.floor(resto / 86400); resto %= 86400;
    const horas = Math.floor(resto / 3600); resto %= 3600;
    const min = Math.floor(resto / 60), seg = resto % 60;
    return [
      [Math.max(0, meses), meses === 1 ? "mes" : "meses"],
      [dias, dias === 1 ? "día" : "días"],
      [horas, "horas"], [min, "min"], [seg, "seg"],
    ];
  }
  function pintarContador() {
    $("#contador").innerHTML = tiempoJuntos()
      .map(([n, t]) => `<div class="caja"><b>${String(n).padStart(2, "0")}</b><small>${t}</small></div>`).join("");
  }
  pintarContador();
  setInterval(pintarContador, 1000);

  /* ---------- 2 · Flores + frases ---------- */
  const frase = $("#frase");
  let fraseTimer = null;
  alEntrar["e-flores"] = () => {
    $("#e-flores").classList.remove("pausado");
    let i = 0;
    const mostrar = () => {
      frase.classList.add("fuera");
      setTimeout(() => {
        frase.textContent = DATOS.frases[i % DATOS.frases.length];
        frase.classList.remove("fuera");
        i++;
      }, 900);
    };
    frase.classList.add("fuera");
    setTimeout(() => { mostrar(); fraseTimer = setInterval(mostrar, 5500); }, 4500);
    setTimeout(() => $("#sig-flores").classList.add("listo"), 14000);
  };

  /* ---------- 3 · Razones ---------- */
  const cont = $("#razones");
  let volteadas = 0;
  const kitties = ["img/kitty-arita.jpg", "img/kitty-eilish.jpg"];
  DATOS.razones.forEach((r, i) => {
    const b = document.createElement("button");
    b.className = "razon";
    b.innerHTML = `<span class="cara frente"><img src="${kitties[i % 2]}" alt="" /></span><span class="cara atras">${r.icono ? `<span>${r.icono}</span>` : ""}${r.texto}</span>`;
    b.addEventListener("click", () => {
      if (b.classList.contains("volteada")) return;
      b.classList.add("volteada");
      if (++volteadas === DATOS.razones.length) $("#sig-razones").classList.remove("oculto");
    });
    cont.appendChild(b);
  });
  alEntrar["e-razones"] = () => { clearInterval(fraseTimer); };

  /* ---------- 4 · Fotos (solo las que existan) ---------- */
  const fotosCont = $("#fotos");
  const seccionFotos = $("#e-fotos");
  seccionFotos.dataset.saltar = "1";
  let cargadas = 0;
  DATOS.fotos.forEach((f, i) => {
    const img = new Image();
    img.onload = () => {
      const p = document.createElement("figure");
      p.className = "polaroid";
      p.style.margin = "0";
      p.style.setProperty("--rot", (i % 2 ? 1 : -1) * (2 + Math.random() * 5) + "deg");
      p.style.setProperty("--d", 0.25 * cargadas + 0.3 + "s");
      p.appendChild(img);
      const t = document.createElement("p"); t.textContent = f.texto; p.appendChild(t);
      p.dataset.orden = i;
      // mantener el orden original
      const despues = [...fotosCont.children].find((c) => +c.dataset.orden > i);
      fotosCont.insertBefore(p, despues || null);
      cargadas++;
      delete seccionFotos.dataset.saltar;
    };
    img.src = f.archivo;
    img.alt = f.texto;
  });

  /* ---------- 4b · Su dibujo ---------- */
  $("#texto-dibujo").innerHTML = DATOS.textoDibujo
    .map((t, i) => `<span style="--d:${1 + i * 1.4}s">${t}</span>`).join("");

  /* ---------- 4c · Nuestro baile ---------- */
  const baile = $("#baile");
  $("#baile-titulo").innerHTML = DATOS.baile.titulo;
  $("#baile-texto").innerHTML = `<span style="--d:1s">${DATOS.baile.texto}</span>`;
  baile.addEventListener("error", () => ($("#e-baile").dataset.saltar = "1"));
  alEntrar["e-baile"] = () => { baile.currentTime = 0; baile.play().catch(() => {}); };

  /* ---------- 5 · Carta ---------- */
  const carta = $("#carta");
  carta.innerHTML =
    DATOS.carta.map((p, i) => `<p style="--d:${0.6 + i * 0.9}s">${p}</p>`).join("") +
    `<p class="cierre" style="--d:${0.6 + DATOS.carta.length * 0.9}s">${DATOS.cartaCierre}</p>` +
    `<p class="firma" style="--d:${1.8 + DATOS.carta.length * 0.9}s">Siempre tuyo,<br>${DATOS.firma} 🍈</p>` +
    `<p style="--d:${2.4 + DATOS.carta.length * 0.9}s"><button class="siguiente" id="sig-carta">Una última cosa… 👉</button></p>`;
  $("#sig-carta").addEventListener("click", siguiente);
  $("#sobre").addEventListener("click", () => {
    $("#sobre").classList.add("abierto");
    $("#pista-sobre").classList.add("oculto");
    carta.classList.add("visible");
  });

  /* ---------- 6 · Pregunta con "No" escurridizo ---------- */
  $("#pregunta").textContent = DATOS.pregunta;
  const no = $("#btn-no"), si = $("#btn-si");
  const textosNo = ["No", "¿Segura? 🥺", "Piénsalo bien…", "¡Ni modo! 😝", "Ese botón no sirve", "Ok, solo hay Sí 🩷"];
  let intentos = 0;
  function escapar(ev) {
    ev.preventDefault();
    intentos++;
    if (intentos >= textosNo.length) {
      no.textContent = "Sí 🩷"; no.className = "btn si"; no.style.left = no.style.top = "";
      setTimeout(() => (no.onclick = decirSi), 400);
      return;
    }
    no.textContent = textosNo[intentos];
    si.style.transform = `scale(${1 + intentos * 0.12})`;
    no.classList.add("escapa");
    const w = no.offsetWidth, h = no.offsetHeight;
    no.style.left = 12 + Math.random() * (innerWidth - w - 24) + "px";
    no.style.top = 12 + Math.random() * (innerHeight - h - 24) + "px";
  }
  no.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && intentos < textosNo.length) escapar(e); });
  no.addEventListener("pointerdown", (e) => { if (intentos < textosNo.length) escapar(e); });
  no.addEventListener("click", (e) => { if (intentos < textosNo.length) e.preventDefault(); });

  function decirSi() {
    no.classList.remove("escapa");
    ir("e-final");
  }
  si.addEventListener("click", decirSi);

  /* ---------- 7 · Final ---------- */
  $("#final").textContent = DATOS.final;
  alEntrar["e-final"] = () => {
    let n = 0;
    const fiesta = setInterval(() => {
      chispas(Math.random() * innerWidth, Math.random() * innerHeight * 0.8, 8);
      for (let k = 0; k < 3; k++) soltarAlgo();
      if (++n > 14) clearInterval(fiesta);
    }, 220);
  };
  $("#btn-repetir").addEventListener("click", () => location.reload());
})();
