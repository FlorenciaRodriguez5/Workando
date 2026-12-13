// Usamos el formulario del pie de página.
const formulario = document.querySelector(".footer-newsletter form");
const campoCorreo = formulario.querySelector('input[type="email"]');
const mensaje = document.getElementById("mensaje-newsletter");

// Mostramos la validación debajo del formulario.
formulario.noValidate = true;

function suscribirCorreo(evento) {
    evento.preventDefault();
    let texto;

    // El navegador comprueba el formato y el campo obligatorio.
    if (campoCorreo.checkValidity()) {
        texto = "Suscripción simulada. No se guardó tu correo ni recibirás mensajes.";
        campoCorreo.value = "";
    } else {
        texto = "Ingresá un correo electrónico válido.";
        campoCorreo.focus();
    }

    mensaje.textContent = texto;
}

formulario.addEventListener("submit", suscribirCorreo);
