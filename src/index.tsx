import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import ReactGAImport from 'react-ga4';

const ReactGA =
  typeof ReactGAImport.initialize === 'function'
    ? ReactGAImport
    : (ReactGAImport as unknown as { default: typeof ReactGAImport }).default;

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

const GA_NUMBER = 'G-EPY74VTTMK';
ReactGA.initialize(GA_NUMBER);
ReactGA.send('pageview');

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
