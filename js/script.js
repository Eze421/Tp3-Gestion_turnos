// 1. Variables y arreglo global
let fila = [];

// 2. Seleccion de elementos
const inputNombre = document.getElementById("input-nombre");
const btnAnotar = document.getElementById("btn-anotar");
const btnSiguiente = document.getElementById("btn-siguiente");
const btnPausa = document.getElementById("btn-pausa");
const btnReset = document.getElementById("btn-reset");
const listaEspera = document.getElementById("lista-espera");
const panelEntrada = document.getElementById("panel-entrada");
const displayActual = document.querySelector("#cliente-actual");

// Funcion para refrescar la lista visual
function actualizarLista() {
  listaEspera.innerHTML = "";

  fila.forEach((cliente) => {
    const li = document.createElement("li");
    li.innerText = cliente;
    listaEspera.appendChild(li);
  });
}

// Funcion anotar
btnAnotar.addEventListener("click", () => {
  const nombre = inputNombre.value.trim();

  if (nombre !== "") {
    fila.push(nombre);
    inputNombre.value = "";
    actualizarLista();
    inputNombre.focus();
  }
});

// Funcion atender
btnSiguiente.addEventListener("click", () => {
  if (fila.length > 0) {
    const atendido = fila.shift();
    displayActual.innerText = atendido;
    actualizarLista();
  } else {
    displayActual.innerText = "---";
    alert("No hay mas clientes en espera.");
  }
});

// Funcion pausar
btnPausa.addEventListener("click", () => {
  panelEntrada.classList.toggle("pausado");

  if (panelEntrada.classList.contains("pausado")) {
    btnPausa.innerText = "Reanudar Entrada";
  } else {
    btnPausa.innerText = "Pausar Entrada";
  }
});

// Reiniciar dia
btnReset.addEventListener("click", () => {
  location.reload();
});

// Permite anotar con Enter
inputNombre.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    btnAnotar.click();
  }
});
