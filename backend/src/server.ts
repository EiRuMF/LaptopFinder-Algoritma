import { createApp } from './app';
import { store } from './data/datasetStore';

store.load();
const port = Number(process.env.PORT) || 4000;
createApp().listen(port, () => console.log(`Backend berjalan di http://localhost:${port}`));
