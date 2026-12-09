import { creerApp } from './vulnerable/app.js';
// Écoute locale uniquement : ne jamais exposer cette application.
const host = process.env.HOST || '127.0.0.1';
const port = Number(process.env.PORT) || 3001;
creerApp().listen(port, host, () => console.log(`http://${host}:${port}`));
