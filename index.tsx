
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');

if (rootElement) {
  try {
    const root = ReactDOM.createRoot(rootElement);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  } catch (error) {
    console.error("Error al iniciar la aplicación TALKIE-RJ:", error);
    rootElement.innerHTML = `<div style="color: white; padding: 20px; text-align: center; font-family: sans-serif;">
      <h2 style="color: #22c55e;">TALKIE-RJ</h2>
      <p>Error de carga. Por favor, refresca la pantalla.</p>
    </div>`;
  }
} else {
  console.error("No se encontró el elemento root en el DOM.");
}
