const botonesLectura = document.querySelectorAll(".blog-page button[aria-controls]");

function cambiarLectura(evento) {
    const boton = evento.currentTarget;
    const contenido = document.getElementById(boton.getAttribute("aria-controls"));
    const etiqueta = boton.querySelector("span");

    // Cada botón controla solo el texto de su artículo.
    contenido.hidden = !contenido.hidden;
    boton.setAttribute("aria-expanded", !contenido.hidden);
    if (contenido.hidden) {
        etiqueta.textContent = boton.dataset.textoOriginal;
    } else {
        etiqueta.textContent = "Leer menos";
    }
}

// Guardamos el texto inicial para recuperar también «Leer artículo».
for (let i = 0; i < botonesLectura.length; i++) {
    const boton = botonesLectura[i];
    boton.dataset.textoOriginal = boton.querySelector("span").textContent;
    boton.addEventListener("click", cambiarLectura);
}
