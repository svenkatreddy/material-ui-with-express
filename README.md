# material-ui-with-express

Material UI with Express boilerplate. React and MUI on the front end,
built with Vite, served by a small Express server that also hosts a
sample `/api` route.

## Get started

```
git clone https://github.com/svenkatreddy/material-ui-with-express
cd material-ui-with-express
npm install
npm start
```

`npm start` builds the front end into `dist` and serves it with
Express on port 3000 (set `PORT` to change it).

## Develop

```
npm run dev     # Vite dev server with hot reload, /api proxied to PORT (default 3000)
npm run serve   # Express only, serves the last build in dist
npm run build   # production build into dist
npm test        # build, then smoke test the server and /api route
```

For front end work, run `npm run serve` in one terminal and
`npm run dev` in another.

## Notes

This used to be a Create React App project on Material-UI v4 with
unpinned `latest` dependencies. It now uses Vite, current MUI
(`@mui/material`), React 19 and Express 5, with explicit version ranges
in package.json and a lockfile that pins the exact installed versions. The CRA service worker file is gone; there is no
offline support.
