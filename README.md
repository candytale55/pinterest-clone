# RTC Project: Pinterest Async

[¿Quieres leer este README en español?](./README.es.md)

Second project for the **Full Stack Development Master’s program (2025–2026)**.

A Pinterest-style photo gallery built with JavaScript and Vite. The app uses the Unsplash API to display recent photos, supports text search, and loads additional pages with infinite scrolling. The responsive layout preserves each image’s natural aspect ratio.

## Documentation

- [Requirements rationale](./docs/dev-notes/justificacion-requisitos.md) explains how the project meets each evaluation criterion.
- [Development notes](./docs/dev-notes/notas-desarrollo.md) cover the architecture, data flow, and technical decisions.

## Screenshots

| Desktop | Mobile |
| --- | --- |
| ![Desktop view](./docs/shots/scsh-01-wide.png) | ![Mobile view](./docs/shots/scsh-02-narrow.png) |

## Setup and Run

### Prerequisites

- Node.js 20.19+ or 22.12+ (required by Vite 8) and npm.
- An Unsplash developer account and an Access Key.

### Steps

1. Clone the repository and enter its directory:

   ```bash
   git clone https://github.com/candytale55/pinterest-clone.git
   cd pinterest-clone
   ```

2. Install dependencies:

   ```bash
   npm ci
   ```

3. Copy `.env.example` to `.env` and add your Unsplash key:

   ```env
   VITE_UNSPLASH_ACCESS_KEY=YOUR_ACCESS_KEY
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the address printed by Vite, usually `http://localhost:5173`.

Vite exposes `VITE_UNSPLASH_ACCESS_KEY` to the browser. Use your Unsplash **Access Key** here and keep your **Secret Key** out of the frontend. Keep `.env` out of version control.

### Unsplash key exposure

The `Authorization` header keeps the Access Key out of the request URL. The key is still visible in the built JavaScript and in the browser's network tools. Anyone who reuses it can consume the application's quota. For a public demo with a shared key, keep the key in a backend or serverless function that calls Unsplash and rate-limits requests.

### Production Build

```bash
npm run build
npm run preview
```

`build` outputs the app to `dist/`, and `preview` serves that production build locally.

## Main Features

- Loads recent photos on initial page load.
- Searches for images by text.
- Uses infinite scrolling with pagination.
- Resets the gallery when the logo is clicked.
- Automatically clears the search field after each search.
- Responsive photo cards with the image, author, avatar, date, links, and Unsplash details.
- Loading skeletons and cancellation of outdated requests.

## Tech Stack

- HTML5 and CSS3.
- JavaScript with ES modules.
- Vite 8.
- DOM API with UI components built without a framework.
- Unsplash API.

## Project Structure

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

## Links

- [Proposed Figma design](https://www.figma.com/design/gLRrcetLfS9KkG2o43qpfB/PROYECTO3?node-id=0-1&t=mq0pGZimhN0ytHEM-1)
- [Unsplash developer documentation](https://unsplash.com/developers)
