# La Madriguera del Rey Tejón

Web de la asociación. No necesita instalar ni compilar nada.

## Publicarla en GitHub Pages

1. Crea un repositorio público y sube todo el contenido de esta carpeta, con `index.html` en la raíz.
2. Ve a **Settings > Pages**.
3. En **Source** elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`, y guarda.
4. En unos minutos estará en `https://USUARIO.github.io/REPOSITORIO/`.

## Qué hay en cada archivo

- `datos.js`: enlaces, dirección, horario, clubes, juegos y fotos.
- `estilos.css`: el diseño. Los colores y las letras están al principio.
- `index.html`: los textos fijos y el orden de las secciones.
- `web.js`: el funcionamiento. No hace falta tocarlo.

## Cambiar los datos

Todo está en `datos.js`. Puedes editarlo desde la propia web de GitHub con el icono del lápiz.

**WhatsApp:** pega el enlace de invitación del grupo. Como la web es pública, conviene activar la aprobación de nuevos miembros en los ajustes del grupo.

**Calendario de Google:** en Google Calendar, abre la configuración del calendario de la asociación, hazlo público y copia el **ID del calendario** (apartado "Integrar el calendario") en `calendario`. Usa uno solo para la asociación: todo lo que contenga se verá en la web.

**Fotos:** súbelas a `fotos/` y añade una línea por cada una:

```js
const FOTOS = [
  { src: 'fotos/torneo.jpg', texto: 'Torneo de primavera' },
  { src: 'fotos/rol.jpg', texto: 'Tarde de rol' }
];
```

Los nombres deben coincidir exactamente, mayúsculas incluidas. Pide permiso a quien salga en ellas.

**Avisos de ejemplo:** al cambiar los juegos, borra en `index.html` la frase "Lista de ejemplo...". Las de las fotos y el calendario desaparecen solas.
