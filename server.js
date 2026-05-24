/**
 * Veritas Publishers Web Portal
 * Production Node.js Server Wrapper
 * Ready for Cloud Deployment (Render, Heroku, AWS, Docker)
 */

const express = require('express');
const path = require('path');
const compression = require('compression');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 8080;

// 1. Enable Security Protection via Helmet
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: [
          "'self'", 
          "'unsafe-inline'", 
          "https://fonts.googleapis.com"
        ],
        styleSrc: [
          "'self'", 
          "'unsafe-inline'", 
          "https://fonts.googleapis.com"
        ],
        fontSrc: [
          "'self'", 
          "https://fonts.gstatic.com"
        ],
        imgSrc: ["'self'", "data:", "blob:"],
        objectSrc: ["'self'"],
        upgradeInsecureRequests: [],
      },
    },
  })
);

// 2. Enable Gzip/Deflate Compression
app.use(compression());

// 3. Enable Production-Grade HTTP Logger
app.use(morgan('combined'));

// 4. Serve Static Files with Cache Control
const staticOptions = {
  maxAge: '1d', // Cache assets for 1 day in client browser
  setHeaders: (res, filePath) => {
    // If it's index.html, do not cache so users get instant updates
    if (path.basename(filePath) === 'index.html') {
      res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    }
  }
};

app.use(express.static(__dirname, staticOptions));

// 5. Fallback Route for Single Page Application (SPA) Deep-Linking
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// 6. Start Web Server
app.listen(PORT, () => {
  console.log('==================================================');
  console.log(` Veritas Publishers Cloud Portal Active!`);
  console.log(` Serving on port: ${PORT}`);
  console.log(` Environment: ${process.env.NODE_ENV || 'production'}`);
  console.log(` Local Link: http://localhost:${PORT}`);
  console.log('==================================================');
});
