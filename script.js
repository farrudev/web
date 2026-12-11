
/* ==========================================
   CONFIGURACIÓN PERSONAL
========================================== */

var USUARIO = "f4rru";

var TIKTOK_URL = "https://www.tiktok.com/@f4rru";

var DISCORD_URL = "https://discord.com/app";

var LOGO = "";
var HERO = "";


/* ==========================================
   PROYECTOS
========================================== */

var TRABAJOS = [
  {
    n: "BLOODMC",
    t: "servidores",
    d: "Proyecto de servidor de Minecraft.",
    ip: "",
    img: "",
    color: "#E5383B"
  },
  {
    n: "ALMAMC",
    t: "servidores",
    d: "Proyecto de servidor de Minecraft.",
    ip: "",
    img: "",
    color: "#2583E8"
  },
  {
    n: "KRAKEN",
    t: "servidores",
    d: "Proyecto de servidor de Minecraft.",
    ip: "",
    img: "",
    color: "#2583E8"
  },
  {
    n: "SUNCRAFT",
    t: "servidores",
    d: "Proyecto de servidor de Minecraft.",
    ip: "",
    img: "",
    color: "#E5B82E"
  },
  {
    n: "KENIBOX NETWORK",
    t: "servidores",
    d: "Proyecto de servidor de Minecraft.",
    ip: "",
    img: "",
    color: "#E88BCB"
  },
  {
    n: "MINESPLASH",
    t: "servidores",
    d: "Proyecto de servidor de Minecraft.",
    ip: "",
    img: "",
    color: "#65CBEA"
  },
  {
    n: "MINEBACK",
    t: "servidores",
    d: "Proyecto de servidor de Minecraft.",
    ip: "",
    img: "",
    color: "#7F1D2D"
  }
];


/* ==========================================
   TRAYECTORIA
========================================== */

var TRAYECTORIA = [
  {
    a: "PROYECTO",
    t: "BLOODMC",
    d: "Servidor de Minecraft."
  },
  {
    a: "PROYECTO",
    t: "ALMAMC",
    d: "Servidor de Minecraft."
  },
  {
    a: "PROYECTO",
    t: "KRAKEN",
    d: "Servidor de Minecraft."
  },
  {
    a: "PROYECTO",
    t: "SUNCRAFT",
    d: "Servidor de Minecraft."
  },
  {
    a: "PROYECTO",
    t: "KENIBOX NETWORK",
    d: "Servidor de Minecraft."
  },
  {
    a: "PROYECTO",
    t: "MINESPLASH",
    d: "Servidor de Minecraft."
  },
  {
    a: "PROYECTO",
    t: "MINEBACK",
    d: "Servidor de Minecraft."
  }
];


/* ==========================================
   VARIABLES
========================================== */

var FILTROS = ["todos", "servidores", "yaml", "media"];

var cur = "todos";
var target = null;


/* ==========================================
   FUNCIONES GENERALES
========================================== */

function $(s) {
  return document.querySelector(s);
}

function esc(s) {
  var d = document.createElement("div");
  d.textContent = s;
  return d.innerHTML;
}

function toast(t) {
  var e = $("#toast");
  e.textContent = t;
  e.classList.add("on");

  setTimeout(function() {
    e.classList.remove("on");
  }, 1800);
}

function setImg(el, src) {
  var i = el.querySelector("img");

  if (!i) {
    i = document.createElement("img");
    i.alt = "";
    el.appendChild(i);
  }

  i.src = src;
}


/* ==========================================
   DIBUJAR PROYECTOS
========================================== */

function drawGrid() {

  $("#chips").innerHTML = FILTROS.map(function(f) {

    return '<button class="chip" aria-pressed="' +
      (f === cur) +
      '" data-f="' + f + '">' +
      f +
      '</button>';

  }).join("");


  $("#grid").innerHTML = TRABAJOS
    .map(function(x, i) {
      return { x: x, i: i };
    })
    .filter(function(o) {
      return cur === "todos" || o.x.t === cur;
    })
    .map(function(o) {

      var x = o.x;

      return `
        <article class="card panel"
          style="--project-color:${esc(x.color)}">

          <div class="upl"
            data-upl
            data-i="${o.i}">

            ${x.img
              ? '<img alt="" src="' + esc(x.img) + '">'
              : '＋ imagen'}

          </div>

          <span class="tag">
            ${esc(x.t)}.yml
          </span>

          <h3>${esc(x.n)}</h3>

          <p>${esc(x.d)}</p>

          ${x.ip
            ? '<button class="copy" data-ip="' +
              esc(x.ip) +
              '">copiar ' +
              esc(x.ip) +
              '</button>'
            : ''}

        </article>
      `;

    }).join("");

}


/* ==========================================
   DIBUJAR TRAYECTORIA
========================================== */

function drawTimeline() {

  $("#tl").innerHTML = TRAYECTORIA.map(function(x) {

    return `
      <div class="panel">
        <b>${esc(x.t)}</b>
        <small>${esc(x.a)}</small>
        ${esc(x.d)}
      </div>
    `;

  }).join("");

}


/* ==========================================
   REDES SOCIALES
========================================== */

function setupSocials() {

  $("#tt").href = TIKTOK_URL;
  $("#ttn").textContent = "@" + USUARIO;

  $("#dc").href = DISCORD_URL;
  $("#dcn").textContent = USUARIO;

}


/* ==========================================
   IMÁGENES
========================================== */

function setupImages() {

  if (LOGO) {
    setImg($("#logo"), LOGO);
  }

  if (HERO) {
    setImg($("#heroimg"), HERO);
  }

}


/* ==========================================
   EVENTOS
========================================== */

document.addEventListener("click", function(e) {

  var g = e.target.closest("[data-go]");

  if (g) {
    go(g.dataset.go);
    return;
  }


  var f = e.target.closest("[data-f]");

  if (f) {
    cur = f.dataset.f;
    drawGrid();
    return;
  }


  var c = e.target.closest("[data-ip]");

  if (c) {

    var ip = c.dataset.ip;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(ip)
        .then(function() {
          toast("IP copiada");
        })
        .catch(function() {
          toast("No se pudo copiar la IP");
        });
    } else {
      toast("Copia manualmente: " + ip);
    }

    return;
  }


  var dc = e.target.closest("#dc");

  if (dc) {

    e.preventDefault();

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(USUARIO)
        .then(function() {
          toast("Discord copiado: " + USUARIO);
        })
        .catch(function() {
          toast("Usuario: " + USUARIO);
        });
    } else {
      toast("Usuario: " + USUARIO);
    }

    return;
  }


  var u = e.target.closest("[data-upl]");

  if (u) {
    target = u;
    $("#file").value = "";
    $("#file").click();
  }

});


/* ==========================================
   SUBIR IMÁGENES
========================================== */

$("#file").addEventListener("change", function() {

  var f = this.files[0];

  if (!f || !target) return;

  if (!f.type.startsWith("image/")) {
    toast("Selecciona una imagen válida");
    return;
  }

  var url = URL.createObjectURL(f);

  if (target.dataset.i !== undefined) {
    TRABAJOS[+target.dataset.i].img = url;
  }

  setImg(target, url);

});


/* ==========================================
   MENÚ ANIMADO
========================================== */

function pill() {

  var b = document.querySelector(
    "#nav button[aria-current=page]"
  );

  var p = $("#pill");

  if (!b) {
    p.style.opacity = 0;
    return;
  }

  p.style.opacity = 1;
  p.style.left = b.offsetLeft + "px";
  p.style.width = b.offsetWidth + "px";

}


function go(id) {

  if (!document.getElementById(id)) {
    id = "inicio";
  }

  document.querySelectorAll("section").forEach(function(s) {

    s.classList.toggle("on", s.id === id);

  });


  document.querySelectorAll("#nav button").forEach(function(b) {

    if (b.dataset.go === id) {
      b.setAttribute("aria-current", "page");
    } else {
      b.removeAttribute("aria-current");
    }

  });


  try {

    if (location.hash !== "#" + id) {
      location.hash = id;
    }

  } catch(x) {}


  pill();

  window.scrollTo(0, 0);

}


/* ==========================================
   NAVEGACIÓN
========================================== */

window.addEventListener("hashchange", function() {
  go(location.hash.slice(1));
});

window.addEventListener("resize", pill);


/* ==========================================
   CURSOR ROJO
========================================== */

var dot = $("#dot");
var ring = $("#ring");

var mx = 0;
var my = 0;

var rx = 0;
var ry = 0;


document.addEventListener("mousemove", function(e) {

  mx = e.clientX;
  my = e.clientY;

  dot.style.transform =
    "translate(" + mx + "px," + my + "px)";

  ring.classList.toggle(
    "big",
    !!e.target.closest("button,a,[data-upl],.chip")
  );

});


(function animateCursor() {

  rx += (mx - rx) * .18;
  ry += (my - ry) * .18;

  ring.style.transform =
    "translate(" + rx + "px," + ry + "px)";

  requestAnimationFrame(animateCursor);

})();


/* ==========================================
   INICIAR PORTAFOLIO
========================================== */

drawGrid();
drawTimeline();
setupSocials();
setupImages();

go(location.hash.slice(1) || "inicio");

if (document.fonts) {
  document.fonts.ready.then(pill);
}
