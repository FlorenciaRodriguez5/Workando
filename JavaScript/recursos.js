const botonesFiltro = document.querySelectorAll(".filters button");
const tarjetas = document.querySelectorAll(".resource-card");

function filtrarRecursos(evento) {
    const botonSeleccionado = evento.currentTarget;
    const categoria = botonSeleccionado.dataset.categoria;

    // Marcamos solo el filtro seleccionado.
    for (let i = 0; i < botonesFiltro.length; i++) {
        const activo = botonesFiltro[i] === botonSeleccionado;
        botonesFiltro[i].classList.toggle("active", activo);
        botonesFiltro[i].setAttribute("aria-pressed", activo);
    }

    // Mostramos todas las tarjetas o las de la categoría elegida.
    for (let i = 0; i < tarjetas.length; i++) {
        if (categoria === "todos" || tarjetas[i].dataset.categoria === categoria) {
            tarjetas[i].hidden = false;
        } else {
            tarjetas[i].hidden = true;
        }
    }
}

// Cada botón usa la misma función.
for (let i = 0; i < botonesFiltro.length; i++) {
    botonesFiltro[i].addEventListener("click", filtrarRecursos);
}
