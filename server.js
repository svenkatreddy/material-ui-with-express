'use strict';

const express = require('express');
const path = require('path');
const errorhandler = require('errorhandler');
const apiRoutes = require('./routes');

const port = process.env.PORT || 3000;

const app = express();

if (process.env.NODE_ENV === 'development') {
  // only use in development
  app.use(errorhandler());
}

app.use('/api', apiRoutes);

app.use(express.static(path.join(__dirname, 'dist')));

// Send the app shell for client side routes so deep links work.
app.use((req, res, next) => {
  const isApiPath = req.path === '/api' || req.path.startsWith('/api/');
  // A path with a file extension is a missing asset, not a client
  // route, so it should 404 instead of getting the app shell.
  const looksLikeFile = path.extname(req.path) !== '';
  if ((req.method !== 'GET' && req.method !== 'HEAD') || isApiPath || looksLikeFile) {
    next();
    return;
  }
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`App listening on port ${port}!`);
  });
}

module.exports = app;
