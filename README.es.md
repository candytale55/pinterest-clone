# RTC Proyecto: Pinterest Async

[Read this README in English](./README.md)

Segundo proyecto del **Máster Desarrollador Full Stack (2025-2026)**.

Réplica de una galería tipo Pinterest desarrollada con JavaScript y Vite. La aplicación consulta la API de Unsplash para mostrar fotografías recientes, permite buscar por texto y añade nuevas páginas mediante scroll infinito. El diseño es responsive y las tarjetas conservan las proporciones variables de las imágenes.

## Documentación

- [Justificación de los requisitos](./docs/dev-notes/justificacion-requisitos.md): guía rápida para comprobar cómo se cumple cada criterio de evaluación.
- [Notas de desarrollo](./docs/dev-notes/notas-desarrollo.md): arquitectura, flujo de datos y decisiones técnicas del proyecto.

## Capturas

| Escritorio | Móvil |
| --- | --- |
| ![Vista de escritorio](./docs/shots/scsh-01-wide.png) | ![Vista móvil](./docs/shots/scsh-02-narrow.png) |

## Instalación y ejecución

### Requisitos previos

- Node.js 20.19+ o 22.12+ (requisito de Vite 8) y npm.
- Una cuenta de desarrollador de Unsplash y una Access Key.

### Pasos

1. Clonar el repositorio y entrar en la carpeta:

   ```bash
   git clone https://github.com/candytale55/pinterest-clone.git
   cd pinterest-clone
   ```

2. Instalar las dependencias:

   ```bash
   npm ci
   ```

3. Copiar `.env.example` como `.env` y añadir la clave de Unsplash:

   ```env
   VITE_UNSPLASH_ACCESS_KEY=TU_ACCESS_KEY
   ```

4. Iniciar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

5. Abrir en el navegador la dirección que muestre Vite, normalmente `http://localhost:5173`.

Vite expone `VITE_UNSPLASH_ACCESS_KEY` al navegador. Usa aquí la **Access Key** de Unsplash y mantén la **Secret Key** fuera del frontend. Mantén `.env` fuera del control de versiones.

### Exposición de la clave de Unsplash

La cabecera `Authorization` evita incluir la Access Key en la URL de la petición. La clave sigue siendo visible en el JavaScript compilado y en las herramientas de red del navegador. Si alguien la reutiliza, puede consumir la cuota de la aplicación. Para una demo pública con una clave compartida, guarda la clave en un backend o una función serverless que consulte Unsplash y aplique límites de peticiones.

### Versión de producción

```bash
npm run build
npm run preview
```

`build` genera la aplicación en `dist/` y `preview` permite revisar esa versión localmente.

## Funcionalidades principales

- Carga inicial de fotografías recientes.
- Búsqueda de imágenes por texto.
- Scroll infinito con paginación.
- Reinicio del contenido al pulsar el logo.
- Limpieza automática del buscador después de cada búsqueda.
- Tarjetas responsive con fotografía, autor, avatar, fecha, enlaces y datos de Unsplash.
- Skeletons de carga y cancelación de peticiones obsoletas.

## Tech Stack

- HTML5 y CSS3.
- JavaScript con módulos ES.
- Vite 8.
- API del DOM: componentes creados sin framework de interfaz.
- Unsplash API.

## Estructura del proyecto

```text
pinterest-clone/
├── index.html
├── package.json
├── .env.example
├── public/
├── docs/
│   ├── dev-notes/
│   │   ├── justificacion-requisitos.md
│   │   └── notas-desarrollo.md
│   └── shots/
└── src/
    ├── main.js
    ├── app.js
    ├── assets/
    ├── components/
    │   ├── gallery/
    │   ├── header/
    │   ├── pin-card/
    │   └── ui/
    ├── services/
    ├── state/
    ├── styles/
    └── utils/
```

## Enlaces

- [Diseño propuesto en Figma](https://www.figma.com/design/gLRrcetLfS9KkG2o43qpfB/PROYECTO3?node-id=0-1&t=mq0pGZimhN0ytHEM-1)
- [Documentación para desarrolladores de Unsplash](https://unsplash.com/developers)
