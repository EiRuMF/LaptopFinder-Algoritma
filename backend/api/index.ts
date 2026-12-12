import { createApp } from "../src/app";
import { store } from "../src/data/datasetStore";

store.load();
export default createApp();
