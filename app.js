// 1. LÓGICA DE LOGIN Y CAPTCHA
let numA = 9;
let numB = 4;

function refreshCaptcha() {
  numA = Math.floor(Math.random() * 9) + 1;
  numB = Math.floor(Math.random() * 9) + 1;
  document.getElementById("captcha-question").textContent = `${numA} + ${numB} =`;
  document.getElementById("captcha-input").value = "";
}

document.getElementById("login-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const cuenta = document.getElementById("cuenta-input").value.trim();
  const respuesta = parseInt(document.getElementById("captcha-input").value.trim(), 10);
  const errorEl = document.getElementById("login-error");

  if (respuesta !== numA + numB) {
    errorEl.textContent = "Captcha incorrecto. Intenta de nuevo.";
    refreshCaptcha();
    return;
  }

  errorEl.textContent = "";
  document.getElementById("display-cuenta").textContent = cuenta;
  document.getElementById("hist-cuenta").textContent = cuenta;

  document.getElementById("login-view").classList.add("hidden");
  document.getElementById("app-view").classList.remove("hidden");
  showSubView("welcome");
});

function logout() {
  document.getElementById("app-view").classList.add("hidden");
  document.getElementById("login-view").classList.remove("hidden");
  document.getElementById("nip-input").value = "";
  refreshCaptcha();
}

// 2. NAVEGACIÓN ENTRE VISTAS
function showSubView(viewName) {
  const views = ["welcome", "trayectoria", "historia"];
  views.forEach((v) => {
    document.getElementById(`subview-${v}`).classList.toggle("hidden", v !== viewName);
  });
  document
    .getElementById("btn-trayectoria")
    .classList.toggle("active", viewName === "trayectoria" || viewName === "historia");
}

function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("hidden");
}

function toggleSubmenu() {
  document.getElementById("submenu-registros").classList.toggle("hidden");
}

// 3. CARGA LOCAL DE LA FOTO DEL USUARIO
function loadUserPhoto(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    document.getElementById("student-photo").src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// 4. DATOS DE HISTORIA ACADÉMICA
const historialData = [
  {
    semestre: "PRIMER SEMESTRE",
    materias: [
      ["0011", "1120", "08", "OBL", "ALGEBRA", "8", "ORD", "2024-1", "4545111", "0043", "1", ""],
      ["0011", "1121", "12", "OBL", "CALCULO Y GEOMETRIA ANALITICA", "6", "ORD", "2024-1", "4545123", "0018", "1", ""],
      ["0011", "1122", "10", "OBL", "FUNDAMENTOS DE PROGRAMACION", "10", "ORD", "2024-1", "4549802", "0016", "1", ""],
      ["0011", "1123", "10", "OBL", "QUIMICA", "7", "ORD", "2024-1", "4549613", "0011", "1", ""],
      ["0011", "1124", "06", "OBL", "REDACCION Y EXPOSIC TEMAS INGENIERIA", "9", "ORD", "2024-1", "4549184", "0025", "1", ""],
      ["0011", "1125", "00", "OBL", "IGUALDAD DE GENERO EN INGENIERIA", "AC", "ORD", "2024-1", "4549129", "0015", "1", ""]
    ]
  },
  {
    semestre: "SEGUNDO SEMESTRE",
    materias: [
      ["0011", "1220", "08", "OBL", "ALGEBRA LINEAL", "8", "ORD", "2024-2", "4595648", "0042", "1", ""],
      ["0011", "1221", "08", "OBL", "CALCULO INTEGRAL", "8", "ORD", "2024-2", "4595842", "0026", "1", ""],
      ["0011", "1222", "02", "OBL", "CULTURA Y COMUNICACION", "10", "ORD", "2024-2", "4595958", "0012", "1", ""],
      ["0011", "1223", "08", "OBL", "ESTATICA", "9", "ORD", "2024-2", "4596071", "0015", "1", ""],
      ["0011", "1224", "02", "OBL", "INTRODUCCION A SISTEMAS BIOMEDICOS", "10", "ORD", "2024-2", "4597633", "0001", "1", ""],
      ["0011", "1225", "08", "OBL", "MANUFACTURA", "9", "ORD", "2024-2", "4596381", "0003", "1", ""]
    ]
  },
  {
    semestre: "TERCER SEMESTRE",
    materias: [
      ["0011", "1320", "08", "OBL", "CALCULO VECTORIAL", "8", "ORD", "2025-1", "4653754", "0018", "1", ""],
      ["0011", "1321", "08", "OBL", "BIOQUIMICA", "9", "ORD", "2025-1", "4653599", "0001", "1", ""],
      ["0011", "1322", "08", "OBL", "CINEMATICA Y DINAMICA", "8", "ORD", "2025-1", "4653924", "0010", "1", ""],
      ["0011", "1323", "08", "OBL", "ECUACIONES DIFERENCIALES", "8", "ORD", "2025-1", "4654239", "0013", "1", ""],
      ["0011", "1734", "06", "OBL", "INGENIERIA ECONOMICA", "9", "ORD", "2025-1", "4654326", "0003", "1", ""]
    ]
  },
  {
    semestre: "CUARTO SEMESTRE",
    materias: [
      ["0011", "1414", "10", "OBL", "ELECTRICIDAD Y MAGNETISMO", "8", "ORD", "2025-2", "4695031", "0017", "1", ""],
      ["0011", "1433", "08", "OBL", "ANALISIS NUMERICO", "8", "ORD", "2025-2", "4695296", "0005", "1", ""],
      ["0011", "1434", "08", "OBL", "BIOLOGIA CELULAR Y TEJIDOS", "9", "ORD", "2025-2", "4695462", "0001", "1", ""],
      ["0011", "1436", "06", "OBL", "PROBABILIDAD", "8", "ORD", "2025-2", "4695816", "0003", "1", ""],
      ["0011", "1437", "10", "OBL", "TERMODINAMICA", "8", "ORD", "2025-2", "4697081", "0011", "1", ""]
    ]
  },
  {
    semestre: "QUINTO SEMESTRE",
    materias: [
      ["0011", "1559", "10", "OBL", "ANALISIS DE CIRCUITOS", "8", "ORD", "2026-1", "4761613", "0001", "1", ""],
      ["0011", "1560", "06", "OBL", "ESTADISTICA", "9", "ORD", "2026-1", "4761653", "0003", "1", ""],
      ["0011", "1561", "10", "OBL", "INGENIERIA DE MATERIALES", "8", "ORD", "2026-1", "4761719", "0002", "1", ""],
      ["0011", "1562", "10", "OBL", "INTROD. ANATOMIA Y FISIOLOGIA", "9", "ORD", "2026-1", "4761812", "0001", "1", ""],
      ["0011", "1563", "10", "OBL", "MECANICA DE SOLIDOS", "7", "ORD", "2026-1", "4761890", "0004", "1", ""]
    ]
  },
  {
    semestre: "SEXTO SEMESTRE",
    materias: [
      ["0011", "1672", "10", "OBL", "ESTUDIO DEL TRABAJO", "9", "ORD", "2026-2", "4823119", "0001", "1", ""],
      ["0011", "1673", "08", "OBL", "FISIOLOGIA MEDICA", "9", "ORD", "2026-2", "4823125", "0001", "1", ""]
    ]
  },
  {
    semestre: "OBLIGATORIAS DE ELECCION",
    materias: [
      ["0011", "2103", "08", "OBL", "CALIDAD", "9", "ORD", "2026-2", "4825128", "0001", "1", ""]
    ]
  },
  {
    semestre: "OPTATIVAS",
    materias: [
      ["0011", "1735", "02", "OPT", "TALLER SOCIOHUMANISTICO: CREATIVIDAD", "10", "ORD", "2025-2", "4695894", "0004", "1", ""],
      ["0011", "1736", "02", "OPT", "TALLER SOCIOHUMANISTICO: LIDERAZGO", "10", "ORD", "2026-1", "4762019", "0002", "1", ""]
    ]
  },
  {
    semestre: "ASIGNATURAS SUJETAS A VALIDACION",
    materias: [
      ["0011", "1004", "08", "OBL", "ESTADISTICA APLICADA", "9", "ORD", "2026-1", "4764400", "0003", "1", ""],
      ["0011", "1005", "06", "OBL", "ETICA PROFESIONAL", "10", "ORD", "2026-1", "4764455", "0002", "1", ""],
      ["0011", "1006", "06", "OBL", "INTRODUCCION A LA ECONOMIA", "9", "ORD", "2026-1", "4764501", "0001", "1", ""]
    ]
  }
];

function renderHistorial() {
  const tbody = document.getElementById("historia-tbody");
  tbody.innerHTML = "";

  historialData.forEach((bloque) => {
    const trHeader = document.createElement("tr");
    trHeader.className = "semester-row";
    trHeader.innerHTML = `<td colspan="12">${bloque.semestre}</td>`;
    tbody.appendChild(trHeader);

    bloque.materias.forEach((m) => {
      const tr = document.createElement("tr");
      tr.innerHTML = m
        .map((col, idx) => `<td class="${idx === 4 ? "left" : ""}">${col}</td>`)
        .join("");
      tbody.appendChild(tr);
    });
  });
}

renderHistorial();
