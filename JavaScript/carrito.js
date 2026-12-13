const botonesCompra = document.querySelectorAll("[data-libro]");
const listaProductos = document.getElementById("productos");
const plantilla = document.getElementById("fila-libro").content.querySelector("li");
const botonVaciar = document.getElementById("vaciar");
const botonFinalizar = document.getElementById("finalizar");
const estadoCompra = document.getElementById("estado-compra");
const avisoGuardado = document.getElementById("aviso-guardado");
const libros = [];
const cantidades = {};

// Recuperamos solo las cantidades. Los precios siempre vienen del catálogo.
let guardadas = {};
try {
    guardadas = JSON.parse(localStorage.getItem("workandoCarrito")) || {};
} catch (error) {
    avisoGuardado.textContent = "No se pudo recuperar el carrito guardado.";
}

// Usamos una fila por libro y la mostramos cuando tiene unidades.
for (let i = 0; i < botonesCompra.length; i++) {
    const boton = botonesCompra[i];
    const tarjeta = boton.closest(".ebook-promo, .ebook-card");
    const id = boton.dataset.libro;
    const nombre = tarjeta.querySelector("h1, h3").innerText.trim();
    const precio = tarjeta.querySelector(".promo-price, footer span").textContent;
    const centavos = Math.round(Number(precio.replace("$", "")) * 100);
    const fila = plantilla.cloneNode(true);
    libros.push({ id: id, centavos: centavos, fila: fila });
    cantidades[id] = 0;
    if (Number.isSafeInteger(guardadas[id]) && guardadas[id] > 0) {
        cantidades[id] = guardadas[id];
    }

    fila.querySelector("h3").textContent = nombre;
    fila.querySelector("p").textContent = precio + " por unidad";
    const sumar = fila.querySelector(".sumar");
    const restar = fila.querySelector(".restar");
    const eliminar = fila.querySelector(".eliminar");
    sumar.setAttribute("aria-label", "Sumar una unidad de " + nombre);
    restar.setAttribute("aria-label", "Restar una unidad de " + nombre);
    eliminar.setAttribute("aria-label", "Eliminar " + nombre);
    listaProductos.appendChild(fila);

    boton.addEventListener("click", function () {
        cantidades[id]++;
        guardarCarrito();
        document.getElementById("titulo-carrito").focus();
    });
    sumar.addEventListener("click", function () {
        cantidades[id]++;
        guardarCarrito();
    });
    restar.addEventListener("click", function () {
        cantidades[id]--;
        guardarCarrito();
    });
    eliminar.addEventListener("click", function () {
        cantidades[id] = 0;
        guardarCarrito();
    });
}

function mostrarCarrito() {
    let total = 0;
    for (let i = 0; i < libros.length; i++) {
        const libro = libros[i];
        const cantidad = cantidades[libro.id];
        libro.fila.hidden = cantidad === 0;
        libro.fila.querySelector("span").textContent = cantidad;
        libro.fila.querySelector(".restar").disabled = cantidad <= 1;
        total += libro.centavos * cantidad;
    }
    document.getElementById("total").textContent = (total / 100).toFixed(2);
    document.getElementById("carrito-vacio").hidden = total > 0;
    botonVaciar.disabled = total === 0;
    botonFinalizar.disabled = total === 0;
}

function guardarCarrito() {
    estadoCompra.textContent = "";
    mostrarCarrito();
    try {
        localStorage.setItem("workandoCarrito", JSON.stringify(cantidades));
        avisoGuardado.textContent = "";
    } catch (error) {
        avisoGuardado.textContent = "No se pudo guardar el carrito en este navegador.";
    }
}

function vaciarCarrito() {
    for (let i = 0; i < libros.length; i++) {
        cantidades[libros[i].id] = 0;
    }
    guardarCarrito();
}

botonVaciar.addEventListener("click", vaciarCarrito);
botonFinalizar.addEventListener("click", function () {
    vaciarCarrito();
    estadoCompra.textContent = "¡Compra simulada con éxito! No se realizó ningún cobro.";
});

mostrarCarrito();
