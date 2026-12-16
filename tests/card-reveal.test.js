import test from 'node:test';
import assert from 'node:assert/strict';
import {REVEAL_TIMING} from '../js/ui/card-reveal.js';
test('card reveal times are ordered by tier and within the requested 4–6 seconds',()=>{
 assert.deepEqual(Object.values(REVEAL_TIMING),[4600,5200,5800]);
 assert.ok(Object.values(REVEAL_TIMING).every(ms=>ms>=4000&&ms<=6000));
});
