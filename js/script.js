// 1. Claves y estado global
const STORAGE_KEYS = {
  fila: "fila",
  clienteActual: "clienteActual",
  pausado: "pausado",
};

let fila = [];

// 2. Seleccion de elementos
const inputNombre = document.getElementById("input-nombre");
const btnAnotar = document.getElementById("btn-anotar");
const btnSiguiente = document.getElementById("btn-siguiente");
const btnPausa = document.getElementById("btn-pausa");
const btnReset = document.getElementById("btn-reset");
const listaEspera = document.getElementById("lista-espera");
const contadorPendientes = document.getElementById("contador-pendientes");
const panelEntrada = document.getElementById("panel-entrada");
const displayActual = document.querySelector("#cliente-actual");

function actualizarAnimacionAnotar() {
  const hayTexto = inputNombre.value.trim().length > 0;
  btnAnotar.classList.toggle("btn-primario-activo", hayTexto);
}

function cargarEstado() {
  try {
    const filaGuardada = JSON.parse(localStorage.getItem(STORAGE_KEYS.fila));
    fila = Array.isArray(filaGuardada) ? filaGuardada : [];
  } catch {
    fila = [];
  }

  const clienteActual = localStorage.getItem(STORAGE_KEYS.clienteActual) || "---";
  displayActual.innerText = clienteActual;

  const estaPausado = localStorage.getItem(STORAGE_KEYS.pausado) === "true";
  panelEntrada.classList.toggle("pausado", estaPausado);
  btnPausa.innerText = estaPausado ? "Reanudar Entrada" : "Pausar Entrada";

  actualizarLista();
}

function guardarFila() {
  localStorage.setItem(STORAGE_KEYS.fila, JSON.stringify(fila));
}

function guardarClienteActual(cliente) {
  localStorage.setItem(STORAGE_KEYS.clienteActual, cliente);
}

function guardarEstadoPausa(estado) {
  localStorage.setItem(STORAGE_KEYS.pausado, String(estado));
}

// Funcion para refrescar la lista visual
function actualizarLista() {
  listaEspera.innerHTML = "";

  fila.forEach((cliente) => {
    const li = document.createElement("li");
    li.innerText = cliente;
    listaEspera.appendChild(li);
  });

  contadorPendientes.innerText = `Pendientes: ${fila.length}`;
}

// Funcion anotar
btnAnotar.addEventListener("click", () => {
  const nombre = inputNombre.value.trim();

  if (nombre !== "") {
    const ultimoNombre = fila[fila.length - 1];
    const esNombreConsecutivo =
      typeof ultimoNombre === "string" &&
      ultimoNombre.toLowerCase() === nombre.toLowerCase();

    if (esNombreConsecutivo) {
      alert("No se puede anotar el mismo nombre dos veces seguidas.");
      inputNombre.focus();
      inputNombre.select();
      return;
    }

    fila.push(nombre);
    inputNombre.value = "";
    guardarFila();
    actualizarLista();
    actualizarAnimacionAnotar();
    inputNombre.focus();
  }
});

// Funcion atender
btnSiguiente.addEventListener("click", () => {
  if (fila.length > 0) {
    const atendido = fila.shift();
    displayActual.innerText = atendido;
    guardarClienteActual(atendido);
    guardarFila();
    actualizarLista();
  } else {
    displayActual.innerText = "---";
    guardarClienteActual("---");
    alert("No hay mas clientes en espera.");
  }
});

// Funcion pausar
btnPausa.addEventListener("click", () => {
  const estaPausado = panelEntrada.classList.toggle("pausado");
  guardarEstadoPausa(estaPausado);

  if (estaPausado) {
    btnPausa.innerText = "Reanudar Entrada";
  } else {
    btnPausa.innerText = "Pausar Entrada";
  }
});

// Reiniciar dia
btnReset.addEventListener("click", () => {
  const confirmarReinicio = confirm(
    `Se va a reiniciar el dia y borrar ${fila.length} turno(s) pendiente(s). Queres continuar?`
  );

  if (!confirmarReinicio) {
    return;
  }

  localStorage.removeItem(STORAGE_KEYS.fila);
  localStorage.removeItem(STORAGE_KEYS.clienteActual);
  localStorage.removeItem(STORAGE_KEYS.pausado);
  location.reload();
});

// Permite anotar con Enter
inputNombre.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    btnAnotar.click();
  }
});

inputNombre.addEventListener("input", actualizarAnimacionAnotar);

cargarEstado();
actualizarAnimacionAnotar();
