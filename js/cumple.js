(() => {
  const $ = (s) => document.querySelector(s);
  const particulas = $("#particulas");
  const btnMusica = $("#btn-musica");

  /* ---------- 🌌 Cielo astral ---------- */
  const cielo = $("#cielo");
  ["n1", "n2", "n3", "n4"].forEach((n) => {
    const d = document.createElement("div");
    d.className = "nebulosa " + n;
    cielo.appendChild(d);
  });
  // Tres capas de estrellas: lejos, medio y cerca
  const capas = [
    { n: 140, tam: 1, mov: 6 },
    { n: 70, tam: 2, mov: 14 },
    { n: 22, tam: 3, mov: 26, grandes: true },
  ].map((c) => {
    const capa = document.createElement("div");
    capa.className = "capa";
    capa.dataset.mov = c.mov;
    for (let i = 0; i < c.n; i++) {
      const e = document.createElement("span");
      e.className = "estrella" + (c.grandes ? " grande" : "");
      e.style.left = Math.random() * 100 + "%";
      e.style.top = Math.random() * 100 + "%";
      e.style.width = e.style.height = c.tam + "px";
      e.style.setProperty("--t", 2 + Math.random() * 4 + "s");
      e.style.setProperty("--d", -Math.random() * 5 + "s");
      capa.appendChild(e);
    }
    cielo.appendChild(capa);
    return capa;
  });
  for (let i = 0; i < 12; i++) {
    const s = document.createElement("span");
    s.className = "destello";
    s.style.left = Math.random() * 96 + "%";
    s.style.top = Math.random() * 90 + "%";
    s.style.setProperty("--t", 3 + Math.random() * 4 + "s");
    s.style.setProperty("--d", -Math.random() * 6 + "s");
    capas[2].appendChild(s);
  }
  // Las estrellas se mueven un poquito siguiendo el dedo o el mouse
  const mover = (x, y) => {
    const dx = x / innerWidth - 0.5, dy = y / innerHeight - 0.5;
    capas.forEach((c) => (c.style.transform = `translate(${-dx * c.dataset.mov}px, ${-dy * c.dataset.mov}px)`));
  };
  addEventListener("pointermove", (e) => mover(e.clientX, e.clientY));

  // Constelación de Capricornio ♑ (su signo)
  const puntos = { a: [10, 14], b: [14, 22], t: [36, 30], i: [56, 26], g: [80, 20], d: [90, 16], z: [66, 46], w: [40, 56], p: [28, 50] };
  const lineas = [["a", "b"], ["b", "p"], ["p", "w"], ["w", "z"], ["z", "d"], ["d", "g"], ["g", "i"], ["i", "t"], ["t", "b"]];
  const svg = `<svg class="constelacion" viewBox="0 0 100 66" aria-hidden="true">
    ${lineas.map(([u, v], k) => `<line x1="${puntos[u][0]}" y1="${puntos[u][1]}" x2="${puntos[v][0]}" y2="${puntos[v][1]}" style="--d:${0.8 + k * 0.35}s"/>`).join("")}
    ${Object.values(puntos).map(([x, y], k) => `<circle cx="${x}" cy="${y}" r="${k % 3 ? 0.9 : 1.4}" style="--d:${0.3 + k * 0.15}s"/>`).join("")}
    <text x="50" y="65" text-anchor="middle">Capricornio ♑</text>
  </svg>`;
  capas[1].insertAdjacentHTML("beforeend", svg);

  // Estrellas fugaces de vez en cuando
  function estrellaFugaz() {
    const f = document.createElement("span");
    f.className = "fugaz";
    const ang = 15 + Math.random() * 25;
    const dist = 300 + Math.random() * 300;
    f.style.left = Math.random() * 70 + "vw";
    f.style.top = Math.random() * 40 + "vh";
    f.style.setProperty("--ang", ang + "deg");
    f.style.setProperty("--dx", Math.cos((ang * Math.PI) / 180) * dist + "px");
    f.style.setProperty("--dy", Math.sin((ang * Math.PI) / 180) * dist + "px");
    cielo.appendChild(f);
    f.addEventListener("animationend", () => f.remove());
    setTimeout(estrellaFugaz, 3500 + Math.random() * 6000);
  }
  setTimeout(estrellaFugaz, 1500);

  // Al soplar las velas, las chispas suben al cielo y forman un corazón de estrellas
  function corazonDeEstrellas(desdeX, desdeY) {
    // El corazón se forma alrededor del pastel
    const n = 38;
    const rp = $("#pastel").getBoundingClientRect();
    const esc = Math.min((innerWidth * 0.92) / 32, (innerHeight * 0.6) / 29, 14);
    const cx = rp.left + rp.width / 2, cy = rp.top + rp.height / 2 - 2.5 * esc;
    for (let k = 0; k < n; k++) {
      const t = (k / n) * Math.PI * 2;
      const x = 16 * Math.sin(t) ** 3;
      const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      const e = document.createElement("span");
      e.className = "estrella-corazon";
      e.style.left = desdeX + (Math.random() - 0.5) * 30 + "px";
      e.style.top = desdeY + "px";
      e.style.setProperty("--d", -Math.random() * 2.5 + "s");
      cielo.appendChild(e);
      setTimeout(() => {
        e.style.left = cx + x * esc + "px";
        e.style.top = cy - y * esc + "px";
      }, 60 + k * 35);
    }
  }

  /* ---------- Cosas que caen: pétalos, mandarinas, moños, confeti ---------- */
  const coloresConfeti = ["#ff6fa8", "#ffd24a", "#ff8c1a", "#ffffff", "#ff9ec7", "#ffb347"];
  function soltar(tipo = "suave") {
    const el = document.createElement("span");
    if (tipo === "confeti") {
      el.className = "confeti";
      el.style.background = coloresConfeti[Math.floor(Math.random() * coloresConfeti.length)];
    } else if (Math.random() < 0.4) {
      el.textContent = ["🍊", "🩷", "🎀", "🎈"][Math.floor(Math.random() * 4)];
      el.style.fontSize = 14 + Math.random() * 10 + "px";
    } else el.className = "petalo";
    el.classList.add("cae");
    el.style.left = Math.random() * 100 + "vw";
    el.style.setProperty("--dur", (tipo === "confeti" ? 4 : 8) + Math.random() * 5 + "s");
    el.style.setProperty("--x", (Math.random() - 0.5) * 200 + "px");
    el.style.setProperty("--rot", (Math.random() - 0.5) * 900 + "deg");
    particulas.appendChild(el);
    el.addEventListener("animationend", () => el.remove());
  }
  let lluvia = null;
  const empezarLluvia = () => { if (!lluvia) lluvia = setInterval(soltar, 900); };
  function lluviaConfeti(n = 60) {
    for (let i = 0; i < n; i++) setTimeout(() => soltar("confeti"), i * 25);
  }

  const emojis = ["🩷", "🩷", "🎂", "✨", "🎀", "🍊"];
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

  /* ---------- Música: "Cumpleaños feliz" tocado como cajita musical ---------- */
  let audio = null, master = null, sonando = false, silencio = false;
  function iniciarAudio() {
    if (audio) return;
    audio = new (window.AudioContext || window.webkitAudioContext)();
    master = audio.createGain();
    master.gain.value = silencio ? 0 : 0.55;
    master.connect(audio.destination);
  }
  // Si el celular dejó el sonido pausado, cualquier toque lo reanuda
  document.addEventListener("pointerdown", () => { if (audio && audio.state !== "running") audio.resume(); }, true);
  // Después de usar el micrófono, el celular queda en "modo llamada" (sonido bajito o por el auricular).
  // Aquí lo devolvemos al parlante normal.
  async function restaurarAudio() {
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
    if (navigator.audioSession) { await audio.resume(); return; } // iPhone: basta con esto
    // Android: creamos un sonido nuevo, ya sin el modo llamada
    try { await audio.close(); } catch (e) {}
    audio = null;
    iniciarAudio();
    try { await audio.resume(); } catch (e) {}
  }
  const F = { G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
  const MELODIA = [
    ["G4", .75], ["G4", .25], ["A4", 1], ["G4", 1], ["C5", 1], ["B4", 2],
    ["G4", .75], ["G4", .25], ["A4", 1], ["G4", 1], ["D5", 1], ["C5", 2],
    ["G4", .75], ["G4", .25], ["G5", 1], ["E5", 1], ["C5", 1], ["B4", 1], ["A4", 2.5],
    ["F5", .75], ["F5", .25], ["E5", 1], ["C5", 1], ["D5", 1], ["C5", 3],
  ];
  function campanita(freq, t, dur, vol = 0.32) {
    [[1, vol], [2, vol * 0.28], [3, vol * 0.08]].forEach(([mult, v]) => {
      const o = audio.createOscillator(), g = audio.createGain();
      o.type = "sine";
      o.frequency.value = freq * mult;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(v, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0008, t + Math.max(0.5, dur * 1.6));
      o.connect(g); g.connect(master);
      o.start(t); o.stop(t + Math.max(0.6, dur * 1.7));
    });
  }
  function tocarCumple(veces = 2) {
    iniciarAudio();
    audio.resume();
    const beat = 0.42;
    let t = audio.currentTime + 0.15;
    for (let r = 0; r < veces; r++) {
      MELODIA.forEach(([n, d]) => { campanita(F[n], t, d * beat); t += d * beat; });
      t += beat * 1.5;
    }
    sonando = true;
    btnMusica.classList.remove("oculto");
    clearTimeout(tocarCumple.fin);
    tocarCumple.fin = setTimeout(() => (sonando = false), (t - audio.currentTime) * 1000);
  }
  function tintineo() {
    if (!audio || silencio) return;
    const t = audio.currentTime + 0.02;
    [1046.5, 1318.5, 1568].forEach((f, i) => campanita(f, t + i * 0.08, 0.3, 0.18));
  }
  btnMusica.addEventListener("click", () => {
    if (!audio) return;
    silencio = !silencio;
    master.gain.setTargetAtTime(silencio ? 0 : 0.55, audio.currentTime, 0.05);
    btnMusica.textContent = silencio ? "🔇" : "🔊";
  });

  /* ---------- Navegación ---------- */
  const orden = ["c-inicio", "c-feliz", "c-pastel", "c-vales", "c-mensaje", "c-final"];
  let actual = 0;
  const alEntrar = {};
  function ir(id) {
    document.querySelector(".escena.activa")?.classList.remove("activa");
    document.getElementById(id).classList.add("activa");
    actual = orden.indexOf(id);
    alEntrar[id]?.();
  }
  const siguiente = () => orden[actual + 1] && ir(orden[actual + 1]);
  document.querySelectorAll("button.siguiente:not(#btn-repetir):not(#btn-mic)").forEach((b) => b.addEventListener("click", siguiente));

  /* ---------- 0 · Regalo ---------- */
  $("#btn-regalo").addEventListener("click", (ev) => {
    const b = ev.currentTarget;
    if (b.classList.contains("abierto")) return;
    b.classList.add("abierto");
    iniciarAudio(); audio.resume(); tintineo();
    chispas(ev.clientX || innerWidth / 2, ev.clientY || innerHeight / 2, 18);
    lluviaConfeti(50);
    empezarLluvia();
    setTimeout(() => ir("c-feliz"), 1000);
  });

  /* ---------- 1 · 23 vueltas al sol ---------- */
  const nombre = $("#c-nombre");
  nombre.innerHTML = [...CUMPLE.nombre].map((l, i) => `<span style="--d:${0.12 * i}s">${l}</span>`).join("");
  // notas que van subiendo con cada vuelta (escala pentatónica)
  const escala = [523.25, 587.33, 659.25, 783.99, 880];
  function notaVuelta(k) {
    if (!audio || silencio) return;
    const f = escala[k % 5] * 2 ** Math.floor(k / 5 / 2);
    campanita(Math.min(f, 2093), audio.currentTime + 0.01, 0.25, 0.09);
  }
  let orbitaLista = false;
  alEntrar["c-feliz"] = () => {
    if (orbitaLista) return;
    orbitaLista = true;
    const orb = $("#orbita"), planeta = $("#planeta");
    const numero = $("#num-vueltas"), etiqueta = $("#txt-vueltas"), caja = $("#vueltas");
    const total = CUMPLE.edad, dur = 6500;
    const rot = (-8 * Math.PI) / 180;
    let inicio = null, ultima = 0;
    const suave = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2); // acelera y frena
    const colocar = (ang) => {
      const rx = orb.clientWidth / 2, ry = orb.clientHeight / 2;
      const x0 = Math.cos(ang) * rx, y0 = Math.sin(ang) * ry;
      const x = x0 * Math.cos(rot) - y0 * Math.sin(rot), y = x0 * Math.sin(rot) + y0 * Math.cos(rot);
      planeta.style.transform = `translate(${rx + x}px, ${ry + y}px) scale(${0.85 + 0.25 * Math.sin(ang)})`;
      planeta.classList.toggle("detras", Math.sin(ang) < 0);
    };
    const paso = (ts) => {
      if (inicio === null) inicio = ts;
      const t = Math.min(1, (ts - inicio) / dur);
      const ang = suave(t) * total * Math.PI * 2 + Math.PI / 2;
      colocar(ang);
      const v = Math.min(total, Math.floor(suave(t) * total + 1e-6));
      if (v !== ultima) {
        ultima = v;
        numero.textContent = v;
        etiqueta.textContent = v === 1 ? "vuelta al sol" : "vueltas al sol";
        caja.classList.remove("pop"); void caja.offsetWidth; caja.classList.add("pop");
        notaVuelta(v);
      }
      if (t < 1) requestAnimationFrame(paso);
      else terminar();
    };
    // después de las 23 vueltas, el planeta sigue girando tranquilo
    const girarLento = () => {
      let a = Math.PI / 2, prev = null;
      const lento = (ts) => {
        if (prev !== null) a += (ts - prev) / 1000 * 0.9;
        prev = ts;
        colocar(a);
        if (document.getElementById("c-feliz").classList.contains("activa")) requestAnimationFrame(lento);
      };
      requestAnimationFrame(lento);
    };
    const terminar = () => {
      if (audio && !silencio) [1046.5, 1318.5, 1568, 2093].forEach((f, i) => campanita(f, audio.currentTime + i * 0.09, 0.6, 0.16));
      chispas(innerWidth / 2, orb.getBoundingClientRect().top + orb.clientHeight / 2, 16);
      girarLento();
      setTimeout(() => nombre.classList.add("visible"), 300);
      setTimeout(() => $("#frase-1").classList.add("visible"), 1700);
      setTimeout(() => $("#frase-2").classList.add("visible"), 3000);
      setTimeout(() => $("#sig-feliz").classList.add("listo"), 4200);
      // destellos alrededor del nombre
      setTimeout(() => {
        let k = 0;
        const brillo = setInterval(() => {
          const r = nombre.getBoundingClientRect();
          const s = document.createElement("span");
          s.className = "destello";
          s.style.position = "fixed";
          s.style.left = r.left + Math.random() * r.width + "px";
          s.style.top = r.top + Math.random() * r.height + "px";
          s.style.setProperty("--t", "1.6s");
          s.style.animationIterationCount = "1";
          particulas.appendChild(s);
          s.addEventListener("animationend", () => s.remove());
          if (++k > 40) clearInterval(brillo);
        }, 350);
      }, 1400);
    };
    colocar(Math.PI / 2);
    setTimeout(() => requestAnimationFrame(paso), 700);
  };

  /* ---------- 2 · Pastel y velitas ---------- */
  const velas = $("#velas");
  String(CUMPLE.edad).split("").forEach((num) => {
    const v = document.createElement("button");
    v.className = "vela";
    v.setAttribute("aria-label", "Apagar la vela " + num);
    v.innerHTML = `<span class="llama"></span><span class="humo"></span><span class="mecha"></span><span class="vela-numero">${num}</span>`;
    v.addEventListener("click", () => apagar(v));
    velas.appendChild(v);
  });
  let celebrado = false;
  function apagar(v) {
    if (v.classList.contains("apagada")) return;
    v.classList.add("apagada");
    if (!velas.querySelector(".vela:not(.apagada)")) celebrar();
  }
  async function celebrar() {
    if (celebrado) return;
    celebrado = true;
    await detenerMic();
    $("#pastel").classList.remove("viento");
    $("#pastel-titulo").textContent = "¡Tu deseo se va a cumplir! ✨";
    $(".soplar").classList.add("oculto");
    setTimeout(() => {
      lluviaConfeti(90);
      const r = $("#pastel").getBoundingClientRect();
      chispas(r.left + r.width / 2, r.top + 40, 16);
      const rv = velas.getBoundingClientRect();
      corazonDeEstrellas(rv.left + rv.width / 2, rv.top);
      tocarCumple(2);
      setTimeout(() => $("#sig-pastel").classList.remove("oculto"), 2500);
    }, 500);
  }

  // Soplar al micrófono
  let mic = null, micLoop = null, micSrc = null;
  async function escucharSoplido() {
    const soplar = $(".soplar");
    try {
      iniciarAudio(); await audio.resume();
      try { if (navigator.audioSession) navigator.audioSession.type = "play-and-record"; } catch (e) {}
      mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    } catch (e) {
      $("#pista-velas").textContent = "No pude usar el micrófono, toca las velitas 🕯️";
      $("#btn-mic").classList.add("oculto");
      return;
    }
    soplar.classList.add("escuchando");
    $("#btn-mic").textContent = "🎤 Sopla fuerte…";
    $("#pista-velas").textContent = "o toca las velitas";
    const src = (micSrc = audio.createMediaStreamSource(mic));
    const an = audio.createAnalyser();
    an.fftSize = 1024;
    src.connect(an);
    const datos = new Uint8Array(an.fftSize);
    // Medimos el ruido del cuarto ~0.6 s (usando la mediana, así un soplido temprano no lo arruina)
    const calib = [];
    let ruido = 0.01, soplado = 0, prev = performance.now(), calibrando = true;
    const nivel = () => {
      an.getByteTimeDomainData(datos);
      let s = 0;
      for (let i = 0; i < datos.length; i++) { const x = (datos[i] - 128) / 128; s += x * x; }
      return Math.sqrt(s / datos.length);
    };
    const paso = () => {
      const ahora = performance.now(), dt = Math.min(100, ahora - prev);
      prev = ahora;
      const rms = nivel();
      if (calibrando) {
        calib.push(rms);
        if (calib.length >= 20 || calib.length > 3 && ahora - inicioMic > 600) {
          calib.sort((a, b) => a - b);
          ruido = calib[Math.floor(calib.length / 2)];
          calibrando = false;
        }
      } else {
        const umbral = Math.min(0.12, Math.max(0.035, ruido * 4));
        if (rms > umbral) {
          soplado += dt;
          $("#pastel").classList.add("viento");
          if (soplado >= 320) { // ~⅓ de segundo soplando apaga una vela
            soplado = 0;
            const v = velas.querySelector(".vela:not(.apagada)");
            if (v) apagar(v);
          }
        } else {
          soplado = Math.max(0, soplado - dt * 0.5);
          if (soplado < 40) $("#pastel").classList.remove("viento");
          ruido = ruido * 0.98 + Math.min(rms, ruido * 2) * 0.02; // se adapta al ruido del cuarto
        }
      }
      if (!celebrado) micLoop = requestAnimationFrame(paso);
    };
    const inicioMic = performance.now();
    paso();
  }
  function detenerMic() {
    cancelAnimationFrame(micLoop);
    const usado = !!mic;
    try { micSrc?.disconnect(); } catch (e) {}
    micSrc = null;
    mic?.getTracks().forEach((t) => t.stop());
    mic = null;
    $(".soplar").classList.remove("escuchando");
    if (usado) return restaurarAudio();
  }
  $("#btn-mic").addEventListener("click", escucharSoplido);

  /* ---------- 3 · Vales ---------- */
  const vales = $("#vales");
  let abiertos = 0;
  CUMPLE.vales.forEach((v) => {
    const b = document.createElement("button");
    b.className = "vale-caja";
    b.innerHTML = `<span class="vale-cerrado"><span>🎀</span></span>
      <span class="vale-abierto"><span class="vale-etiqueta">VALE</span><span class="vale-texto">Vale por ${v.texto}</span></span>`;
    b.addEventListener("click", (ev) => {
      if (b.classList.contains("abierta")) return;
      b.classList.add("abierta");
      tintineo();
      chispas(ev.clientX, ev.clientY, 10);
      if (++abiertos === CUMPLE.vales.length) {
        lluviaConfeti(40);
        $("#sig-vales").classList.remove("oculto");
      }
    });
    vales.appendChild(b);
  });

  /* ---------- 4 · Mensaje ---------- */
  const carta = $("#carta");
  const n = CUMPLE.carta.length;
  carta.innerHTML =
    CUMPLE.carta.map((p, i) => `<p style="--d:${0.6 + i * 0.9}s">${p}</p>`).join("") +
    `<p class="cierre" style="--d:${0.6 + n * 0.9}s">${CUMPLE.cierre}</p>` +
    `<p class="firma" style="--d:${1.8 + n * 0.9}s">Siempre tuyo,<br>${CUMPLE.firma} 🍈</p>` +
    `<p style="--d:${2.4 + n * 0.9}s"><button class="siguiente" id="sig-carta">Una cosita más… 👉</button></p>`;
  $("#sig-carta").addEventListener("click", siguiente);
  $("#sobre").addEventListener("click", () => {
    $("#sobre").classList.add("abierto");
    $("#pista-sobre").classList.add("oculto");
    carta.classList.add("visible");
    tintineo();
  });

  /* ---------- 5 · Final ---------- */
  alEntrar["c-final"] = () => {
    lluviaConfeti(80);
    let k = 0;
    const fiesta = setInterval(() => {
      chispas(Math.random() * innerWidth, Math.random() * innerHeight * 0.8, 8);
      if (++k > 12) clearInterval(fiesta);
    }, 240);
    if (!sonando && !silencio) tocarCumple(1);
    fuegosArtificiales();
  };

  /* ---------- 🎆 Fuegos artificiales ---------- */
  let fuegosListos = false;
  function fuegosArtificiales() {
    if (fuegosListos) return;
    fuegosListos = true;
    const cv = document.createElement("canvas");
    cv.className = "fuegos";
    document.body.appendChild(cv);
    const ctx = cv.getContext("2d");
    const dpr = Math.min(2, devicePixelRatio || 1);
    const ajustar = () => { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    ajustar(); addEventListener("resize", ajustar);
    const colores = ["#ff6fae", "#ffb3d6", "#ffd24a", "#ff9a1a", "#ffffff", "#c79bff"];
    const cohetes = [], chispitas = [];
    const pum = (ancho) => {
      if (!audio || silencio) return;
      const t = audio.currentTime, len = 0.5;
      const buf = audio.createBuffer(1, audio.sampleRate * len, audio.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3;
      const s = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain();
      s.buffer = buf; f.type = "lowpass"; f.frequency.value = 900 + ancho * 4; g.gain.value = 0.35;
      s.connect(f); f.connect(g); g.connect(master); s.start(t);
    };
    function lanzar(x, y) {
      const destinoY = y ?? innerHeight * (0.12 + Math.random() * 0.3);
      const origenX = x ?? innerWidth * (0.15 + Math.random() * 0.7);
      cohetes.push({ x: origenX + (Math.random() - 0.5) * 60, y: innerHeight + 10, tx: origenX, ty: destinoY, c: colores[(Math.random() * colores.length) | 0] });
    }
    function explotar(r) {
      const n = 70 + ((Math.random() * 40) | 0);
      const corazon = Math.random() < 0.35; // algunos explotan en forma de corazón 🩷
      const c2 = colores[(Math.random() * colores.length) | 0];
      for (let i = 0; i < n; i++) {
        let vx, vy;
        if (corazon) {
          const t = (i / n) * Math.PI * 2;
          vx = 16 * Math.sin(t) ** 3 * 0.24;
          vy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.24;
        } else {
          const a = Math.random() * Math.PI * 2, v = 1.5 + Math.random() * 3.5;
          vx = Math.cos(a) * v; vy = Math.sin(a) * v;
        }
        chispitas.push({ x: r.x, y: r.y, vx, vy, vida: 1, c: i % 3 ? r.c : c2, dec: 0.009 + Math.random() * 0.008 });
      }
      pum(n);
    }
    let ultimo = performance.now();
    function cuadro(ts) {
      const dt = Math.min(3, (ts - ultimo) / 16.7); ultimo = ts;
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      ctx.fillRect(0, 0, innerWidth, innerHeight);
      ctx.globalCompositeOperation = "lighter";
      for (let i = cohetes.length - 1; i >= 0; i--) {
        const r = cohetes[i];
        r.y -= 9 * dt; r.x += (r.tx - r.x) * 0.04 * dt;
        ctx.fillStyle = "#ffe3b0";
        ctx.beginPath(); ctx.arc(r.x, r.y, 2.2, 0, 7); ctx.fill();
        if (r.y <= r.ty) { explotar(r); cohetes.splice(i, 1); }
      }
      for (let i = chispitas.length - 1; i >= 0; i--) {
        const p = chispitas[i];
        p.vx *= 0.985; p.vy = p.vy * 0.985 + 0.045 * dt;
        p.x += p.vx * dt; p.y += p.vy * dt; p.vida -= p.dec * dt;
        if (p.vida <= 0) { chispitas.splice(i, 1); continue; }
        ctx.globalAlpha = Math.min(1, p.vida * 1.4);
        ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.8 + p.vida, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(cuadro);
    }
    requestAnimationFrame(cuadro);
    // una ronda al llegar y luego de vez en cuando
    [0, 450, 900, 1500, 2100, 2600].forEach((ms) => setTimeout(() => lanzar(), ms));
    setInterval(() => { if (!document.hidden && chispitas.length < 600) lanzar(); }, 1600);
    // tocar la pantalla lanza un fuego hacia ese punto
    document.getElementById("c-final").addEventListener("pointerdown", (e) => {
      if (e.target.closest("button, a")) return;
      lanzar(e.clientX, e.clientY);
    });
  }
  $("#btn-repetir").addEventListener("click", () => location.reload());
})();
