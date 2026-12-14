# The Barbas Barber Shop · Sitio web

Sitio de una sola página para **The Barbas Barber Shop** (barbería y bar en Cedritos, Bogotá).
Es HTML, CSS y JavaScript puros: no necesita instalar nada ni compilar.

## Ver el sitio en tu computador

Abre `index.html` en el navegador, o desde esta carpeta ejecuta:

```bash
python3 -m http.server 8000
```

y entra a http://localhost:8000

## Estructura

```
index.html      Contenido de la página
css/styles.css  Estilos y animaciones
js/main.js      Interacciones (pestañas, calculadora, cuenta regresiva, parallax, cursor)
img/            Cursores de tijeras y fotos (ver img/LEEME.md)
```

## Pendientes antes de publicar

- [ ] Reemplazar los textos entre corchetes: `[PRECIO]`, `[FECHA]`, `[HORA]`, `[DÍAS]`, `[EQUIPO]`, `[AÑO]`, `[REFERENCIA]`, `[X]`, `[N]`.
- [ ] Agregar las fotos y el logo en `img/` (ver `img/LEEME.md`).
- [ ] Poner la fecha del próximo partido en `data-fecha` (en `index.html`, formato `2026-12-20 19:00`, hora de Bogotá). Vacío = próximo sábado 7:00 p.m.
- [ ] Confirmar el porcentaje de cashback en `data-pct` (hoy 8%).
- [ ] Confirmar el horario del bar de noche.

## Publicar en GitHub Pages

1. Sube estos archivos a la rama `main` del repositorio que publica el sitio.
2. En GitHub: **Settings › Pages › Build and deployment › Source: Deploy from a branch**, rama `main`, carpeta `/ (root)`.
3. En unos minutos el sitio queda en `https://<usuario-u-organización>.github.io/` (si el repositorio se llama `<usuario-u-organización>.github.io`) o en `https://<usuario-u-organización>.github.io/<repositorio>/`.

Con el plan gratuito de GitHub, Pages solo publica desde repositorios **públicos**. Para publicar desde un repositorio privado se necesita un plan de pago (GitHub Pro para cuentas personales, GitHub Team para organizaciones).
