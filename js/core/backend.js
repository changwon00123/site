import {IS_DEMO} from '../config.js';
export const backend=IS_DEMO ? (await import('./local.js')).backend : (await import('./firebase.js')).backend;
export {IS_DEMO};
