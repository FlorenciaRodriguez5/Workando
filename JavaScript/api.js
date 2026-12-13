const lecturas = document.getElementById("lecturas");
const estadoLecturas = document.getElementById("estado-lecturas");
const urlBusqueda = "https://openlibrary.org/search.json?subject=time+management&limit=4&fields=key,title,author_name,cover_i";

function crearTarjeta(libro) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "blog-card";

    // Conservamos el espacio de la portada si falta o falla la imagen.
    const aviso = document.createElement("span");
    aviso.className = "sin-portada";
    aviso.textContent = "Portada no disponible";
    if (libro.cover_i) {
        const portada = document.createElement("img");
        portada.alt = "Portada de " + libro.title;
        portada.addEventListener("error", function () {
            tarjeta.replaceChild(aviso, portada);
        });
        portada.src = "https://covers.openlibrary.org/b/id/" + libro.cover_i + "-M.jpg?default=false";
        tarjeta.appendChild(portada);
    } else {
        tarjeta.appendChild(aviso);
    }

    const contenido = document.createElement("div");
    const titulo = document.createElement("h3");
    titulo.textContent = libro.title;
    const autores = document.createElement("p");
    if (libro.author_name && libro.author_name.length > 0) {
        autores.textContent = libro.author_name.join(", ");
    } else {
        autores.textContent = "Autor no disponible";
    }

    const enlace = document.createElement("a");
    enlace.className = "read-more";
    enlace.href = "https://openlibrary.org" + libro.key;
    enlace.target = "_blank";
    enlace.rel = "noopener noreferrer";
    enlace.textContent = "Ver en Open Library →";
    enlace.setAttribute("aria-label", "Ver " + libro.title + " en Open Library");
    contenido.appendChild(titulo);
    contenido.appendChild(autores);
    contenido.appendChild(enlace);
    tarjeta.appendChild(contenido);
    lecturas.appendChild(tarjeta);
}

// Consultamos Open Library y devolvemos la lista de libros.
async function obtenerLibros() {
    const respuesta = await fetch(urlBusqueda);
    if (!respuesta.ok) {
        throw new Error("Error de Open Library");
    }
    const datos = await respuesta.json();
    return datos.docs;
}

obtenerLibros()
    .then(function (libros) {
        if (libros.length === 0) {
            estadoLecturas.textContent = "No se encontraron lecturas.";
        } else {
            estadoLecturas.textContent = "";
            for (let i = 0; i < libros.length; i++) {
                crearTarjeta(libros[i]);
            }
        }
    })
    .catch(function () {
        estadoLecturas.textContent = "No se pudieron cargar las lecturas. Volvé a intentarlo más tarde.";
    });
