# Sushi Stop

Sitio gastronómico de una página para Sushi Stop, Guadalajara, con 62 productos, filtros, búsqueda, consultas y solicitudes de reservación por WhatsApp.

## Ejecución local

Requiere Node.js 22 o superior.

```sh
npm install
npm run dev
```

```sh
npm run build
npm test
```

## Despliegue

El proyecto conserva TanStack Start, React, TypeScript, Vite y Tailwind CSS v4. No requiere un servidor local permanente: el despliegue usa funciones sin servidor.

- **Lovable:** utilizar Publicar en el editor.
- **GitHub:** conectar el repositorio desde Lovable o descargar el código fuente y subirlo a un repositorio propio.
- **Vercel:** importar el repositorio, usar `npm install` y `npm run build`. La variable `VERCEL=1`, que Vercel establece automáticamente, selecciona el adaptador de Vercel y genera `.vercel/output`. No configurar `dist` como directorio de salida ni añadir reescrituras de SPA. El despliegue externo no se ha ejecutado desde este proyecto; comprobar el registro de la primera publicación.

## Contenido y funcionamiento

- `src/data/menu.ts`: nombres, ingredientes, categorías, imágenes y precios del catálogo.
- `src/lib/restaurant.ts`: contacto, mensajes de WhatsApp, búsqueda y validaciones.
- `src/components/sushi/`: navegación, catálogo, reservaciones y pie académico.
- `src/styles.css`: tokens semánticos, tipografías y diseño adaptable.
- `src/test/restaurant.test.ts`: pruebas de los 62 precios, productos separados, consultas y reglas de reservación.

Las fotografías gastronómicas son ilustrativas y están identificadas como tales; el logotipo de CUCEI fue proporcionado por la alumna. La descripción de Manchego Roll está pendiente de confirmación del restaurante.

Las reservaciones no se guardan ni se confirman automáticamente. El formulario prepara un mensaje para WhatsApp; el visitante debe enviarlo y recibir confirmación del restaurante. No se requieren cuentas, claves privadas ni una base de datos.

Los datos académicos proporcionados están incluidos en el pie de página. El botón de edición permite cambios temporales en la vista, no guardados al recargar.
