# ManuPath

PWA for designing running routes. React + TypeScript, built with Vite.

## Development

```sh
npm install
npm start        # http://localhost:3000, /osmt /valhalla /photon proxied to path.manufont.com
npm run build    # type-check + production build into ./build
```

Build-time settings live in `.env` (`VITE_*` variables, baked into the bundle).

## Docker

```sh
docker build -t manupath .
docker run -p 8080:80 manupath
```

nginx serves the static build and reverse-proxies the backend routes. Override the upstreams at runtime:

| Variable            | Route       | Default                     |
| ------------------- | ----------- | --------------------------- |
| `TILE_UPSTREAM`     | `/osmt`     | `https://path.manufont.com` |
| `VALHALLA_UPSTREAM` | `/valhalla` | `https://path.manufont.com` |
| `PHOTON_UPSTREAM`   | `/photon`   | `https://path.manufont.com` |
