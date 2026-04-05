# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Algolia proxy setup

This app uses a small Express proxy so Algolia keys are never shipped to the browser.

1. Copy `.env.server.example` to `.env.server` and fill in your Algolia values.
2. Install dependencies: `npm install`
3. Start both the proxy and Vite: `npm run dev`

The proxy runs on `http://localhost:5174` and Vite proxies `/api` requests to it in development.

## Deploy guide

You will deploy two parts:
1. The static Vite client (`dist`)
2. The Node/Express proxy (`server/index.js`)

### 1) Build the client

```bash
npm install
npm run build
```

This generates a `dist/` folder. Deploy it to any static host (Netlify, Vercel, S3, etc.).

### 2) Run the proxy

On your server (or a serverless platform that supports Node), set these env vars:

```
ALGOLIA_APP_ID=your_app_id
ALGOLIA_ADMIN_KEY=your_admin_api_key
ALGOLIA_INDEX_NAME=your_index_name
PORT=5174
```

Then start the server:

```bash
npm install --production
node server/index.js
```

### 3) Connect client -> proxy

In production, point the client to your proxy by setting this build-time env var before `npm run build`:

```
VITE_API_BASE_URL=https://your-domain.com/api
```

If you host both on the same domain (recommended), expose `/api` from the proxy and keep the client base URL as `/api`.

### Suggested hosting pattern

- **Single domain (recommended):**
	- Serve the static `dist/` at `/`
	- Reverse-proxy `/api` to your Node server
- **Separate domains:**
	- Set `VITE_API_BASE_URL` to the proxy domain
	- Enable CORS on the proxy if needed

## Vercel deploy (recommended two-part setup)

Because the proxy needs a Node runtime and secrets, the simplest option is:

1. **Client on Vercel** (static Vite build)
2. **Proxy on a Node host** (Render, Railway, Fly, etc.)

### Client on Vercel

1. Import the repo in Vercel.
2. Set **Build Command** to `npm run build` and **Output Directory** to `dist`.
3. Add a Vercel environment variable:

```
VITE_API_BASE_URL=https://your-proxy-domain.com/api
```

4. Deploy.

### Proxy on a Node host

1. Set the server env vars:

```
ALGOLIA_APP_ID=your_app_id
ALGOLIA_ADMIN_KEY=your_admin_api_key
ALGOLIA_INDEX_NAME=your_index_name
PORT=5174
```

2. Start the server with `node server/index.js`.

### One-domain Vercel option (advanced)

If you want everything on Vercel under one domain, you can convert the proxy into Vercel Functions under `api/` and remove the Express server. If you want me to do that, say “convert proxy to Vercel functions”.
