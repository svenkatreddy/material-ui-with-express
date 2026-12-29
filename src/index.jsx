import React from 'react';
import { createRoot } from 'react-dom/client';
import Index from './pages/index.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Index />
  </React.StrictMode>
);
