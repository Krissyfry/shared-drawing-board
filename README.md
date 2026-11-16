# Shared Drawing Board

A collaborative drawing board built with React, Vite, Express, and Socket.IO.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:5173 in multiple browser windows to draw together. The Socket.IO server runs on port 3000.

## Production build

```sh
npm run build
npm run preview
```

For a hosted frontend, set `VITE_SERVER_URL` to your deployed Socket.IO server URL before building. Run the backend with `npm run server`; its port can be configured with `PORT`.
