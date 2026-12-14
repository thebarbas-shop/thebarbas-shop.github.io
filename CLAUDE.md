# CLAUDE.md

Sitio web estático de **The Barbas Barber Shop** (barbería + bar + pool + partidos, Cedritos, Bogotá).
El dueño es hispanohablante: todo el contenido, los commits y las respuestas van en español.

## Stack
- HTML, CSS y JS puros, sin dependencias ni paso de compilación. Se publica tal cual en GitHub Pages.
- Fuentes: Oswald (títulos) e Inter (texto) desde Google Fonts.
- Colores en variables CSS al inicio de `css/styles.css` (`--ac` es el dorado de acento).

## Convenciones
- Mantener el sitio en una sola página (`index.html`) con secciones: inicio, servicios, bar, club, empresas, ubicación.
- Las interacciones viven en `js/main.js` y se activan con atributos `data-*` (no usar frameworks).
- Toda animación debe respetar `prefers-reduced-motion` y funcionar en celular.
- Los textos entre corchetes (`[PRECIO]`, `[FECHA]`...) son datos pendientes del negocio: no inventarlos.
- No publicar opiniones de clientes inventadas; solo la calificación real de Google.
- Fotos en `img/` con los nombres de `img/LEEME.md`; si falta una, se muestra el recuadro de ayuda.
- Al cambiar `css/styles.css` o `js/main.js`, sube el número `?v=` con que los carga `index.html` (los navegadores guardan la versión vieja hasta 10 minutos).

## Enlaces del negocio
- Reservas: https://reservas.lizto.co/barbas_barbershop-gb
- WhatsApp: https://wa.me/573203679312 · Teléfono: (601) 768 2499
- Instagram: https://www.instagram.com/thebarbasbarbershop/
- Facebook: https://www.facebook.com/Thebarbasbarbershop/

## Ideas pendientes
- Sistema propio de tarjeta Club (cashback, saldo, membresías) para reemplazar a Lizto más adelante.
- Página de inscripción al club y formulario de propuesta para empresas.
