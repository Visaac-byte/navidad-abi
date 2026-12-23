(function () {
  "use strict";

  var C = window.CONFIG || {};
  var reducido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, raiz) { return (raiz || document).querySelector(sel); };
  var $$ = function (sel, raiz) { return Array.prototype.slice.call((raiz || document).querySelectorAll(sel)); };
  var SVG = "http://www.w3.org/2000/svg";

  function texto(id, valor) {
    var el = document.getElementById(id);
    if (el && valor != null) el.textContent = valor;
  }
  function crear(tag, clase, contenido) {
    var el = document.createElement(tag);
    if (clase) el.className = clase;
    if (contenido != null) el.textContent = contenido;
    return el;
  }
  function svgEl(tag, attrs) {
    var el = document.createElementNS(SVG, tag);
    for (var k in attrs) el.setAttribute(k, attrs[k]);
    return el;
  }
  function reiniciarClase(el, clase) {
    el.classList.remove(clase);
    void el.getBoundingClientRect();
    el.classList.add(clase);
  }

  /* ============================================================
     Nieve en canvas
     ============================================================ */
  function iniciarNieve() {
    var canvas = $(".nieve");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, copos = [];

    function crearCopo(enCualquierAltura) {
      return {
        x: Math.random() * W,
        y: enCualquierAltura ? Math.random() * H : -10,
        r: 0.8 + Math.random() * 2,
        vy: 0.25 + Math.random() * 0.7,
        fase: Math.random() * Math.PI * 2,
        amp: 0.2 + Math.random() * 0.5,
        o: 0.35 + Math.random() * 0.5
      };
    }
    function medir() {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = reducido ? 30 : Math.min(90, Math.round((W * H) / 8000));
      copos = [];
      for (var i = 0; i < n; i++) copos.push(crearCopo(true));
      if (reducido) dibujar();
    }
    function dibujar() {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < copos.length; i++) {
        var c = copos[i];
        ctx.globalAlpha = c.o;
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fillStyle = "#F8F1E3";
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    function paso() {
      if (!document.hidden) {
        for (var i = 0; i < copos.length; i++) {
          var c = copos[i];
          c.fase += 0.012;
          c.y += c.vy;
          c.x += Math.sin(c.fase) * c.amp;
          if (c.y > H + 10) { copos[i] = crearCopo(false); }
          if (c.x > W + 10) c.x = -10;
          if (c.x < -10) c.x = W + 10;
        }
        dibujar();
      }
      requestAnimationFrame(paso);
    }
    var tResize;
    window.addEventListener("resize", function () {
      clearTimeout(tResize);
      tResize = setTimeout(medir, 150);
    });
    medir();
    if (!reducido) requestAnimationFrame(paso);
  }

  /* ============================================================
     Guirnaldas de luces
     ============================================================ */
  function iniciarGuirnaldas() {
    var colores = ["#D4AF37", "#C1404F", "#F8F1E3", "#F1D77A", "#8B1E2D"];
    $$(".guirnalda").forEach(function (cont) {
      var svg = svgEl("svg", { viewBox: "0 0 400 44", preserveAspectRatio: "xMidYMid meet" });
      var cable = svgEl("path", {
        d: "M0 6 Q50 28 100 8 T200 8 T300 8 T400 6",
        fill: "none", stroke: "#2D5A44", "stroke-width": "1.5"
      });
      svg.appendChild(cable);
      cont.appendChild(svg);
      var largo = cable.getTotalLength ? cable.getTotalLength() : 0;
      var n = 14;
      for (var i = 0; i < n; i++) {
        var p = largo ? cable.getPointAtLength((largo / n) * (i + 0.5)) : { x: (400 / n) * (i + 0.5), y: 14 };
        var color = colores[i % colores.length];
        var g = svgEl("g", { "class": "foco", transform: "translate(" + p.x.toFixed(1) + " " + p.y.toFixed(1) + ")" });
        g.style.animationDelay = (-Math.random() * 2.4).toFixed(2) + "s";
        g.appendChild(svgEl("circle", { cx: "0", cy: "11", r: "9", fill: color, opacity: ".22" }));
        g.appendChild(svgEl("rect", { x: "-2.5", y: "0", width: "5", height: "5", rx: "1", fill: "#5B4A2A" }));
        g.appendChild(svgEl("ellipse", { cx: "0", cy: "10", rx: "4", ry: "6", fill: color }));
        svg.appendChild(g);
      }
    });
  }

  /* ============================================================
     Aparición al hacer scroll
     ============================================================ */
  function iniciarRevelado() {
    var els = $$(".revelar");
    if (reducido || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ============================================================
     Confeti
     ============================================================ */
  var Confeti = (function () {
    var canvas, ctx, W, H, dpr, piezas = [], corriendo = false;
    var colores = ["#D4AF37", "#F1D77A", "#8B1E2D", "#C1404F", "#F8F1E3", "#2A8A5C"];

    function preparar() {
      if (canvas) return true;
      canvas = document.getElementById("confeti");
      if (!canvas) return false;
      ctx = canvas.getContext("2d");
      medir();
      window.addEventListener("resize", medir);
      return true;
    }
    function medir() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function pieza(x, y, vx, vy, g, vida) {
      return {
        x: x, y: y, vx: vx, vy: vy, g: g,
        w: 6 + Math.random() * 6, h: 4 + Math.random() * 6,
        rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
        color: colores[(Math.random() * colores.length) | 0],
        circulo: Math.random() < 0.25,
        vida: 0, max: vida
      };
    }
    function iniciar() {
      if (!corriendo) { corriendo = true; requestAnimationFrame(paso); }
    }
    function paso() {
      ctx.clearRect(0, 0, W, H);
      var vivas = [];
      for (var i = 0; i < piezas.length; i++) {
        var p = piezas[i];
        p.vida++;
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + p.g;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        if (p.vida < p.max && p.y < H + 30) {
          vivas.push(p);
          var alfa = Math.min(1, (p.max - p.vida) / 30);
          ctx.save();
          ctx.globalAlpha = alfa;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          if (p.circulo) {
            ctx.beginPath(); ctx.arc(0, 0, p.w / 2.4, 0, Math.PI * 2); ctx.fill();
          } else {
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.rot * 2)) + 1);
          }
          ctx.restore();
        }
      }
      piezas = vivas;
      if (piezas.length) requestAnimationFrame(paso);
      else { corriendo = false; ctx.clearRect(0, 0, W, H); }
    }
    return {
      estallido: function (x, y, n) {
        if (!preparar()) return;
        n = reducido ? 0 : (n || 70);
        for (var i = 0; i < n; i++) {
          var ang = -Math.PI / 2 + (Math.random() - 0.5) * 2.4;
          var vel = 5 + Math.random() * 8;
          piezas.push(pieza(x, y, Math.cos(ang) * vel, Math.sin(ang) * vel, 0.32, 70 + Math.random() * 50));
        }
        if (n) iniciar();
      },
      lluvia: function (n) {
        if (!preparar()) return;
        n = reducido ? 0 : (n || 180);
        for (var i = 0; i < n; i++) {
          piezas.push(pieza(Math.random() * W, -20 - Math.random() * H * 0.8, (Math.random() - 0.5) * 2, 1.5 + Math.random() * 2.5, 0.03, 400));
        }
        if (n) iniciar();
      }
    };
  })();

  /* ============================================================
     PORTADA
     ============================================================ */
  function iniciarPortada() {
    var n = C.nombres || {};
    var p = C.portada || {};
    texto("portada-titulo", p.titulo);
    texto("portada-frase", p.frase);
    texto("btn-abrir", p.boton);

    var para = document.getElementById("portada-para");
    if (para && n.ella && n.el) {
      para.textContent = "";
      para.appendChild(document.createTextNode("Para "));
      para.appendChild(crear("strong", null, n.ella));
      para.appendChild(document.createTextNode(", de parte de "));
      para.appendChild(crear("strong", null, n.el));
    }

    var btn = document.getElementById("btn-abrir");
    var abriendo = false;
    btn.addEventListener("click", function () {
      if (abriendo) return;
      abriendo = true;
      document.body.classList.add("abriendo");
      setTimeout(function () { document.body.classList.add("saliendo"); }, reducido ? 50 : 1500);
      setTimeout(function () { window.location.href = "./sorpresa.html"; }, reducido ? 200 : 2200);
    });

    window.addEventListener("pageshow", function (e) {
      if (e.persisted) {
        document.body.classList.remove("abriendo", "saliendo");
        abriendo = false;
      }
    });
  }

  /* ============================================================
     SORPRESA
     ============================================================ */
  var scrollGuardado = 0;
  function bloquearScroll() {
    scrollGuardado = window.pageYOffset || document.documentElement.scrollTop;
    var b = document.body.style;
    b.position = "fixed";
    b.top = -scrollGuardado + "px";
    b.left = "0";
    b.right = "0";
    b.width = "100%";
  }
  function liberarScroll() {
    var b = document.body.style;
    b.position = "";
    b.top = "";
    b.left = "";
    b.right = "";
    b.width = "";
    window.scrollTo(0, scrollGuardado);
  }

  var mensajeTimer;
  function mostrarSecreto() {
    var el = document.getElementById("secreto");
    el.textContent = C.secreto || "Te quiero ⭐";
    el.classList.add("visible");
    clearTimeout(mensajeTimer);
    mensajeTimer = setTimeout(function () { el.classList.remove("visible"); }, 4200);
  }

  function contadorEstrella(el, alCumplir) {
    var cuenta = 0, t;
    return function () {
      cuenta++;
      reiniciarClase(el, "toque");
      clearTimeout(t);
      t = setTimeout(function () { cuenta = 0; }, 3000);
      if (cuenta >= 5) {
        cuenta = 0;
        mostrarSecreto();
        if (alCumplir) alCumplir();
      }
    };
  }

  /* ---------- Sección 2: pino ---------- */
  function construirPino() {
    var esferas = document.getElementById("esferas");
    var luces = document.getElementById("luces");
    var posEsferas = [
      [75, 310, "#8B1E2D"], [130, 324, "#D4AF37"], [192, 318, "#F8F1E3"], [238, 302, "#8B1E2D"],
      [105, 272, "#F8F1E3"], [205, 264, "#D4AF37"],
      [95, 236, "#D4AF37"], [160, 246, "#8B1E2D"], [208, 226, "#F8F1E3"], [128, 196, "#8B1E2D"], [180, 184, "#D4AF37"],
      [112, 172, "#F8F1E3"], [172, 162, "#8B1E2D"], [146, 132, "#D4AF37"],
      [134, 108, "#8B1E2D"], [166, 98, "#F8F1E3"]
    ];
    posEsferas.forEach(function (e, i) {
      var g = svgEl("g", { "class": "esfera" });
      g.style.animationDelay = (2.15 + i * 0.08).toFixed(2) + "s";
      g.appendChild(svgEl("circle", { cx: e[0], cy: e[1], r: "7", fill: e[2] }));
      g.appendChild(svgEl("circle", { cx: e[0] - 2.2, cy: e[1] - 2.4, r: "2.1", fill: "#fff", opacity: ".55" }));
      esferas.appendChild(g);
    });

    var colores = ["#FFE58A", "#FF8C8C", "#FFF6E0", "#FFD24D"];
    var k = 0;
    $$(".cinta", document.getElementById("pino")).forEach(function (cinta, ci) {
      var largo = cinta.getTotalLength();
      var n = [6, 5, 4, 3][ci] || 4;
      for (var i = 0; i < n; i++) {
        var p = cinta.getPointAtLength((largo / (n - 1)) * i);
        var g = svgEl("g", { "class": "luz" });
        var d = 3.15 + k * 0.055;
        g.style.animationDelay = d.toFixed(2) + "s, " + (d + 0.25 + Math.random()).toFixed(2) + "s";
        var color = colores[k % colores.length];
        g.appendChild(svgEl("circle", { cx: p.x.toFixed(1), cy: p.y.toFixed(1), r: "7", fill: color, opacity: ".3" }));
        g.appendChild(svgEl("circle", { cx: p.x.toFixed(1), cy: p.y.toFixed(1), r: "3", fill: color }));
        luces.appendChild(g);
        k++;
      }
    });
  }

  function iniciarIntro() {
    var html = document.documentElement;
    var escena = document.getElementById("escena-pino");
    var pino = document.getElementById("pino");
    var estrella = document.getElementById("estrella");
    var foto = document.getElementById("foto-principal");
    var desliza = document.getElementById("desliza");
    var fase = "armando";
    var tArmado, tEspera;

    var evitarToque = function (e) { e.preventDefault(); };
    document.addEventListener("touchmove", evitarToque, { passive: false });

    function desbloquear() {
      html.classList.remove("bloqueado");
      document.removeEventListener("touchmove", evitarToque, { passive: false });
      desliza.classList.add("visible");
    }

    function esperar(ms) {
      clearTimeout(tEspera);
      tEspera = setTimeout(mostrarFoto, ms);
    }

    function terminarArmado(saltado) {
      if (fase !== "armando") return;
      fase = "armado";
      clearTimeout(tArmado);
      pino.classList.add("listo");
      esperar(saltado ? 1500 : 2200);
    }

    function mostrarFoto() {
      if (fase === "foto") return;
      fase = "foto";
      clearTimeout(tEspera);
      escena.classList.add("oculta");
      foto.classList.add("visible");
      setTimeout(desbloquear, reducido ? 100 : 1500);
    }

    var tocarEstrella = contadorEstrella(estrella, function () { esperar(4200); });

    escena.addEventListener("click", function (e) {
      if (fase === "armando") { terminarArmado(true); return; }
      if (fase === "armado") {
        if (estrella.contains(e.target)) {
          tocarEstrella();
          esperar(2200);
        } else {
          mostrarFoto();
        }
      }
    });

    desliza.addEventListener("click", function () {
      var sig = document.querySelector(".sec-cancion");
      if (sig) sig.scrollIntoView({ behavior: reducido ? "auto" : "smooth", block: "start" });
    });

    if (reducido) {
      pino.classList.add("listo");
      fase = "armado";
      esperar(1800);
    } else {
      tArmado = setTimeout(function () { terminarArmado(false); }, 5100);
    }
  }

  function iniciarFotoPrincipal() {
    var cont = document.getElementById("foto-principal");
    var img = document.getElementById("img-principal");
    var fp = C.fotoPrincipal || {};
    texto("foto-texto", fp.texto);

    // Grano de película generado una sola vez
    try {
      var c = document.createElement("canvas");
      c.width = c.height = 160;
      var cx = c.getContext("2d");
      var datos = cx.createImageData(160, 160);
      for (var i = 0; i < datos.data.length; i += 4) {
        var v = (Math.random() * 255) | 0;
        datos.data[i] = datos.data[i + 1] = datos.data[i + 2] = v;
        datos.data[i + 3] = 255;
      }
      cx.putImageData(datos, 0, 0);
      cont.style.setProperty("--grano", "url(" + c.toDataURL("image/png") + ")");
    } catch (e) { /* sin grano */ }

    img.addEventListener("error", function () { cont.classList.add("sin-foto"); });
    if (fp.ruta) img.src = fp.ruta;
    else cont.classList.add("sin-foto");
  }

  /* ---------- Sección 3: canción ---------- */
  function iniciarCancion() {
    var c = C.cancion || {};
    texto("cancion-nombre", c.titulo);
    texto("cancion-artista", c.artista);
    var btn = document.getElementById("btn-spotify");
    if (c.enlace) btn.href = c.enlace;
    var emb = document.getElementById("spotify-embed");
    if (c.embed) emb.src = c.embed + (c.embed.indexOf("?") < 0 ? "?theme=0" : "");
  }

  /* ---------- Sección 4: regalos ---------- */
  var coloresRegalos = [
    { caja: "#8B1E2D", tapa: "#A52A3C", liston: "#D4AF37", moño: "#F1D77A" },
    { caja: "#D4AF37", tapa: "#E6C55A", liston: "#8B1E2D", moño: "#B3303F" },
    { caja: "#F8F1E3", tapa: "#FFFFFF", liston: "#1E6B4A", moño: "#2A8A5C" },
    { caja: "#1F7A57", tapa: "#27926A", liston: "#F8F1E3", moño: "#D4AF37" }
  ];

  function svgRegalo(col) {
    var s = svgEl("svg", { viewBox: "0 0 120 120", "aria-hidden": "true" });
    s.appendChild(svgEl("ellipse", { cx: "60", cy: "112", rx: "44", ry: "5", fill: "#000", opacity: ".25" }));
    s.appendChild(svgEl("rect", { x: "18", y: "54", width: "84", height: "56", rx: "4", fill: col.caja }));
    s.appendChild(svgEl("rect", { x: "18", y: "54", width: "84", height: "8", fill: "#000", opacity: ".12" }));
    s.appendChild(svgEl("rect", { x: "53", y: "54", width: "14", height: "56", fill: col.liston }));
    var tapa = svgEl("g", { "class": "tapa" });
    tapa.appendChild(svgEl("rect", { x: "12", y: "40", width: "96", height: "18", rx: "4", fill: col.tapa }));
    tapa.appendChild(svgEl("rect", { x: "53", y: "40", width: "14", height: "18", fill: col.liston }));
    tapa.appendChild(svgEl("path", { d: "M60 40 C46 22 30 26 36 36 C40 42 52 41 60 40 Z", fill: col.moño, stroke: col.liston, "stroke-width": "2" }));
    tapa.appendChild(svgEl("path", { d: "M60 40 C74 22 90 26 84 36 C80 42 68 41 60 40 Z", fill: col.moño, stroke: col.liston, "stroke-width": "2" }));
    tapa.appendChild(svgEl("circle", { cx: "60", cy: "39", r: "5.5", fill: col.liston }));
    s.appendChild(tapa);
    return s;
  }

  function iniciarRegalos() {
    var cont = document.getElementById("regalos");
    var rutas = C.regalos || [];
    var estado = [];
    var visor = document.getElementById("visor");
    var visorImg = document.getElementById("visor-img");
    var visorVacio = document.getElementById("visor-vacio");
    var cerrar = document.getElementById("visor-cerrar");
    var abierto = false, ultimoBoton = null, tCerrar;

    // Precarga
    rutas.forEach(function (ruta, i) {
      estado[i] = "cargando";
      if (!ruta) { estado[i] = "error"; return; }
      var im = new Image();
      im.onload = function () { estado[i] = "ok"; };
      im.onerror = function () { estado[i] = "error"; };
      im.src = ruta;
    });

    function abrirVisor(i) {
      clearTimeout(tCerrar);
      var ok = estado[i] !== "error";
      visorImg.hidden = !ok;
      visorVacio.hidden = ok;
      if (ok) {
        visorImg.src = rutas[i];
        visorImg.alt = "Foto del regalo " + (i + 1);
      }
      bloquearScroll();
      visor.hidden = false;
      abierto = true;
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { visor.classList.add("abierto"); });
      });
    }

    function cerrarVisor() {
      if (!abierto) return;
      abierto = false;
      liberarScroll();
      visor.classList.remove("abierto");
      tCerrar = setTimeout(function () { visor.hidden = true; }, reducido ? 0 : 320);
    }

    visorImg.addEventListener("error", function () {
      visorImg.hidden = true;
      visorVacio.hidden = false;
    });

    for (var i = 0; i < 4; i++) {
      (function (i) {
        var col = coloresRegalos[i % coloresRegalos.length];
        var btn = crear("button", "regalo");
        btn.type = "button";
        btn.setAttribute("aria-label", "Abrir regalo " + (i + 1));
        btn.appendChild(svgRegalo(col));
        var etiqueta = crear("span", "regalo-etiqueta", "Ábreme");
        btn.appendChild(etiqueta);
        var ocupado = false;

        btn.addEventListener("click", function () {
          if (ocupado || abierto) return;
          ocupado = true;
          ultimoBoton = btn;
          reiniciarClase(btn, "saltando");
          btn.classList.add("abierto");
          etiqueta.textContent = "Abierto ❤";
          var r = btn.getBoundingClientRect();
          Confeti.estallido(r.left + r.width / 2, r.top + r.height * 0.35, 70);
          setTimeout(function () {
            abrirVisor(i);
            ocupado = false;
          }, reducido ? 50 : 550);
        });
        btn.addEventListener("animationend", function (e) {
          if (e.animationName === "saltarTapa") btn.classList.remove("saltando");
        });
        cont.appendChild(btn);
      })(i);
    }

    cerrar.addEventListener("click", function (e) { e.stopPropagation(); cerrarVisor(); });
    visor.addEventListener("click", function (e) { if (e.target === visor) cerrarVisor(); });
    visor.addEventListener("touchmove", function (e) { e.preventDefault(); }, { passive: false });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") cerrarVisor(); });
  }

  /* ---------- Sección 5: carta ---------- */
  function iniciarCarta() {
    var c = C.carta || {};
    var carta = document.getElementById("carta");
    carta.appendChild(crear("p", "carta-deco revelar", "✦ ❦ ✦"));
    carta.appendChild(crear("p", "carta-saludo revelar", c.saludo || ""));
    (c.parrafos || []).forEach(function (t) {
      carta.appendChild(crear("p", "parrafo revelar", t));
    });
    carta.appendChild(crear("p", "carta-despedida revelar", c.despedida || ""));
    carta.appendChild(crear("p", "carta-firma revelar", c.firma || ""));
  }

  /* ---------- Sección 6: mapas ---------- */
  function iniciarMapas() {
    var lugares = C.lugares || [];
    var lista = document.getElementById("lugares");
    var items = [];

    function activar(i) {
      items.forEach(function (li, j) {
        li.classList.toggle("activo", j === i);
        li.querySelector(".lugar-btn").setAttribute("aria-pressed", j === i ? "true" : "false");
      });
    }

    lugares.forEach(function (l, i) {
      var li = crear("li", "lugar revelar");
      var btn = crear("button", "lugar-btn");
      btn.type = "button";
      btn.appendChild(crear("span", "lugar-num", "Capítulo " + (i + 1)));
      btn.appendChild(crear("span", "lugar-titulo", l.titulo + " " + (l.emoji || "")));
      btn.appendChild(crear("span", "lugar-sitio", l.busqueda));
      btn.addEventListener("click", function () { activar(i); });
      var a = crear("a", "lugar-enlace", "Abrir en Google Maps ↗");
      a.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(l.busqueda);
      a.target = "_blank";
      a.rel = "noopener";
      li.appendChild(btn);
      li.appendChild(a);
      lista.appendChild(li);
      items.push(li);
    });

    if (lugares.length) activar(0);
  }

  /* ---------- Sección 7: trivia y boleto ---------- */
  function corazones(cont, desde) {
    var base = desde.offsetTop + desde.offsetHeight / 2;
    var emojis = ["❤️", "💖", "💕", "❤️", "💗"];
    var n = reducido ? 0 : 10;
    for (var i = 0; i < n; i++) {
      var h = crear("span", "corazon-flotante", emojis[i % emojis.length]);
      h.style.left = (8 + Math.random() * 80) + "%";
      h.style.top = base + "px";
      h.style.animationDelay = (i * 0.07).toFixed(2) + "s";
      h.style.setProperty("--giro", ((Math.random() - 0.5) * 50).toFixed(0) + "deg");
      h.addEventListener("animationend", function () { this.remove(); });
      cont.appendChild(h);
    }
  }

  function iniciarFinal() {
    var preguntas = C.trivia || [];
    var intro = document.getElementById("final-intro");
    var trivia = document.getElementById("trivia");
    var premio = document.getElementById("premio");
    var indicador = document.getElementById("trivia-indicador");
    var pregunta = document.getElementById("trivia-pregunta");
    var opciones = document.getElementById("trivia-opciones");
    var resultado = document.getElementById("trivia-resultado");
    var idx = 0, ocupado = false;

    var b = C.boleto || {}, n = C.nombres || {};
    texto("boleto-destino", b.destino);
    texto("boleto-lugar", [b.lugar, b.ciudad].filter(Boolean).join(" · "));
    texto("boleto-pasajera", n.ella);
    texto("boleto-acompanante", n.el);
    texto("boleto-fecha", b.fecha);

    var mini = document.getElementById("mini-estrella");
    var tocarMini = contadorEstrella(mini);
    mini.addEventListener("click", tocarMini);

    function mostrar(i) {
      var q = preguntas[i];
      indicador.textContent = (i + 1) + " de " + preguntas.length;
      pregunta.textContent = q.pregunta;
      resultado.textContent = "";
      opciones.textContent = "";
      ["a", "b", "c"].forEach(function (letra) {
        var btn = crear("button", "opcion");
        btn.type = "button";
        btn.appendChild(crear("span", "opcion-letra", letra.toUpperCase()));
        btn.appendChild(crear("span", "opcion-texto", q[letra]));
        btn.addEventListener("click", function () { responder(letra, btn); });
        btn.addEventListener("animationend", function () { btn.classList.remove("mal"); });
        opciones.appendChild(btn);
      });
    }

    function responder(letra, btn) {
      if (ocupado) return;
      if (letra !== "b") {
        reiniciarClase(btn, "mal");
        resultado.textContent = "💔 NO";
        return;
      }
      ocupado = true;
      $$(".opcion", opciones).forEach(function (o) { o.classList.remove("mal"); });
      btn.classList.add("bien");
      resultado.textContent = "❤️ SÍ";
      corazones(trivia, btn);
      setTimeout(function () {
        if (idx < preguntas.length - 1) {
          trivia.classList.add("cambiando");
          setTimeout(function () {
            idx++;
            mostrar(idx);
            trivia.classList.remove("cambiando");
            ocupado = false;
          }, reducido ? 0 : 350);
        } else {
          ganar();
        }
      }, reducido ? 600 : 1400);
    }

    function ganar() {
      trivia.hidden = true;
      premio.hidden = false;
      premio.classList.add("visible");
      Confeti.lluvia(200);
      premio.scrollIntoView({ behavior: reducido ? "auto" : "smooth", block: "start" });
    }

    document.getElementById("btn-descubrir").addEventListener("click", function () {
      if (!preguntas.length) { intro.hidden = true; ganar(); return; }
      intro.hidden = true;
      trivia.hidden = false;
      idx = 0;
      ocupado = false;
      mostrar(0);
      trivia.scrollIntoView({ behavior: reducido ? "auto" : "smooth", block: "center" });
    });
  }

  function iniciarSorpresa() {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    construirPino();
    iniciarFotoPrincipal();
    iniciarIntro();
    iniciarCancion();
    iniciarRegalos();
    iniciarCarta();
    iniciarMapas();
    iniciarFinal();
  }

  /* ============================================================
     Arranque
     ============================================================ */
  var pagina = document.body.getAttribute("data-pagina");
  iniciarNieve();
  iniciarGuirnaldas();
  if (pagina === "portada") iniciarPortada();
  if (pagina === "sorpresa") iniciarSorpresa();
  iniciarRevelado();
})();
