import { createApp } from './app.js';

const HOST = '127.0.0.1';
const PORT = 3000;

const app = createApp();

app.listen(PORT, HOST, () => {
  console.log(`URL Shortener backend listening on http://${HOST}:${PORT}`);
});
