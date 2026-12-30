# Soda Go - sitio web estático

## Archivos
- `index.html`: estructura del sitio.
- `css/estilos.css`: diseño y adaptación a móviles.
- `js/config.js`: teléfono de WhatsApp y perfil de Instagram.
- `js/app.js`: enlaces de contacto, año y burbujas animadas.
- `img/`: imágenes recortadas de las capturas de referencia.

## Antes de publicar
Abrí `js/config.js` y revisá:
- `whatsapp`: número internacional sin `+`, espacios ni guiones.
- `instagram`: URL real del perfil de Instagram.

El número de WhatsApp se cargó inicialmente como 5491178125273 porque la captura muestra 11 7812-5273. Confirmá que sea el número correcto antes de publicar.

## Probar localmente
Abrí `index.html` en el navegador. Para una prueba más fiel podés usar la extensión Live Server de Visual Studio Code.

## Publicar
Subí todos los archivos y carpetas de este proyecto a un repositorio GitHub. En Cloudflare:
1. Workers & Pages -> Create application -> Pages.
2. Import an existing Git repository.
3. Elegí el repositorio.
4. Framework preset: None.
5. Build command: dejar vacío.
6. Build output directory: `/` (raíz del repositorio).
7. Save and Deploy.

Cada `git push` a la rama configurada iniciará un nuevo despliegue.
