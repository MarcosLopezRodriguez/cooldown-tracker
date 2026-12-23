# Ficha de Chrome Web Store

## Nombre

Cooldown Tracker

## Resumen

Bloquea sitios por tiempo o de forma permanente y recupera el control de tus visitas desde el navegador.

## Descripción detallada

Cooldown Tracker te ayuda a espaciar visitas repetitivas y bloquear distracciones sin perder tu lista de sitios.

Configura cada web con un bloqueo permanente o un cooldown temporal. La extensión detecta las coincidencias por dominio, ruta o URL exacta, muestra cuánto falta para volver y puede avisarte cuando termina la espera.

Funciones principales:

- Bloqueo permanente hasta que decidas desactivarlo.
- Cooldowns independientes para cada sitio.
- Reglas por dominio, ruta o URL exacta, con excepciones por ruta en los dominios.
- Bloqueo rápido de la pestaña activa durante 5, 15, 30 o 60 minutos.
- Grupos de sitios y sesiones de concentración de 25, 50 o 90 minutos.
- Avisos cuando una web vuelve a estar disponible.
- Importación y exportación local de la configuración.
- Datos guardados únicamente en tu navegador.

Cooldown Tracker no envía tu historial ni tus reglas a servidores externos y no utiliza analítica ni publicidad.

La extensión incluye interfaz localizada en español, inglés, francés, alemán, italiano, polaco, chino y ruso. Chrome selecciona automáticamente el idioma compatible más cercano y el usuario puede sustituirlo desde la configuración.

Cooldown Tracker incluye un enlace voluntario a Ko-fi para apoyar el mantenimiento. Todas las funciones están disponibles gratuitamente.

## Propósito único

Ayudar al usuario a controlar la frecuencia con la que visita sitios web mediante bloqueos locales permanentes o temporales definidos por el propio usuario.

## Justificación de permisos

### storage

Guarda localmente la lista de sitios, el modo de bloqueo, los temporizadores y las preferencias del usuario. Los datos no se sincronizan con servidores propios.

### alarms

Programa el final de los cooldowns para actualizar su estado aunque el popup de la extensión esté cerrado.

### favicon

Obtiene mediante la API local de Chrome el icono asociado a cada sitio guardado para identificarlo visualmente en el popup. No descarga ni transmite el icono a servidores propios.

### notifications

Muestra un aviso local cuando termina un cooldown, únicamente si el usuario activa las notificaciones.

### webNavigation

Detecta las navegaciones principales para comparar la URL con las reglas definidas por el usuario y mostrar la pantalla de bloqueo cuando exista una coincidencia activa.

### Acceso a sitios HTTP y HTTPS

Es necesario para comparar dominios y URLs visitadas con la lista local de bloqueos. La extensión no lee el contenido de las páginas ni transmite la actividad de navegación.

## Declaraciones de privacidad

- Código remoto: **No**.
- Analítica: **No**.
- Publicidad: **No**.
- Venta o transferencia de datos: **No**.
- Datos tratados: actividad web limitada a URLs y dominios, y contenido proporcionado por el usuario en su lista.
- Tratamiento: exclusivamente local para prestar la función de bloqueo.

## Recursos gráficos de Ocaso

- Icono de tienda: `extension/icons/icon128.png` (marca de 96×96 con 16 px de margen transparente); variantes para el navegador: `icon16.png`, `icon32.png` y `icon48.png`.
- Fuente vectorial del icono: `store-assets/brand-source.svg`; el favicon y la marca de la interfaz usan el mismo símbolo y paleta.
- Tile promocional obligatorio: `store-assets/small-promo-440x280.png`, sin texto para servir a todos los idiomas.
- Marquee opcional: `store-assets/marquee-1400x560.png`, con fuente en `store-assets/marquee-source.svg`.
- Capturas: entre 1 y 5 imágenes de `1280x800` o `640x400`.
- Preparadas y revisadas: `store-assets/screenshots/extension-overview.png` y `extension-settings.png`, de 1280×800. Son composiciones de dos vistas reales de la extensión con datos de demostración.

La [política de privacidad pública](https://raw.githubusercontent.com/MarcosLopezRodriguez/cooldown-tracker/refs/heads/web-extension-mode/PRIVACY.md) respondió HTTP 200 el 19 de octubre de 2026. Su fuente es `PRIVACY.md`; comprueba de nuevo la disponibilidad antes de enviar la extensión.

La entrega se identifica con `artifacts/extension-1.1.0.json`, generado por `npm run check:extension`, que contiene la versión y las huellas SHA-256 de todos los archivos de `dist`. El informe de las mejoras y pruebas está en `docs/IMPORTANT_IMPROVEMENTS_2026-10-19.md`. Sigue [la guía de validación](VALIDATION.md) antes de preparar el ZIP. La configuración de CI genera los paquetes y sus informes; no publica en Chrome Web Store.
