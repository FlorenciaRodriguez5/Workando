# Workando

Workando es un sitio web con recursos, artículos y libros digitales para freelancers y personas que trabajan a distancia.
Es el proyecto final del curso de Front-End JavaScript de Talento Tech.

## Funcionalidades principales

- Filtrar recursos por categoría y descargar plantillas y guías en CSV y TXT.
- Abrir y cerrar artículos del blog.
- Explorar el catálogo de e-books y agregar libros al carrito.
- Cambiar cantidades, eliminar productos y consultar el total.
- Conservar el carrito al recargar la página.
- Consultar lecturas recomendadas sobre gestión del tiempo.
- Validar el correo electrónico en el formulario del newsletter.

## Tecnologías utilizadas

- HTML5 y CSS con Flexbox y Grid para adaptar el sitio a distintas pantallas.
- JavaScript sin frameworks para manejar eventos y actualizar el contenido.
- LocalStorage para guardar el carrito en el navegador.
- Fetch, promesas y `async/await` para consultar Open Library.
- Google Fonts y Font Awesome para las tipografías y los íconos.


## Aclaraciones

Las compras y la suscripción al newsletter son simuladas.
El sitio no procesa pagos ni entrega libros. Tampoco guarda direcciones de correo.

Las recomendaciones se obtienen de la [API de Open Library](https://openlibrary.org/dev/docs/api/search) y requieren conexión a Internet.
