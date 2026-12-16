import {IS_DEMO} from '../config.js';
export const backend=IS_DEMO ? (await import('./local.js?v=1.7')).backend : (await import('./firebase.js?v=1.7')).backend;
export {IS_DEMO};
