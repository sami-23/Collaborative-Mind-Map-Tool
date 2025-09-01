import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { SocketContext, socket } from './socket';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <SocketContext.Provider value={socket}>
    <React.StrictMode>
      <App />
    </React.StrictMode>
  </SocketContext.Provider>
);

reportWebVitals();