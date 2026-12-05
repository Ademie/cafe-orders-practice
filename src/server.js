import { buildApp } from './app.js';

const port = Number(process.env.PORT) || 3000;
buildApp().listen(port, () => {
  console.log(`Café orders API listening on port ${port}`);
});
