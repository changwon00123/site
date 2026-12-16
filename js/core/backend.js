import {IS_DEMO} from '../config.js';
export const backend=IS_DEMO ? (await import('./local.js?v=1.8')).backend : (await import('./firebase.js?v=1.8')).backend;
export {IS_DEMO};
