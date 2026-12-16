import {assert,tally} from './model.js';
export const VOTE_DURATION=60_000;
export function votingDeadline(meta){const start=meta?.voteStartedAt;const ms=typeof start==='number'?start:start?.toMillis?.();return Number.isFinite(ms)?ms+VOTE_DURATION:0}
export const voteRemaining=(meta,now=Date.now())=>Math.max(0,votingDeadline(meta)-now);
export function requireVoting(meta,now=Date.now()){assert(meta?.phase==='vote'&&voteRemaining(meta,now)>0,'투표 시간이 끝났어요.')}
export function galleryRoom(r){const {number,theme,skin,hat,wear,effect,furniture}=r;return {number,theme,skin,hat,wear,effect,furniture,title:r.title||`${number}번 집`,intro:r.intro||''}}
export function festivalTally(rooms,gallery,votes){const candidates=new Map(gallery.map(g=>[g.number,g]));return tally(rooms.filter(r=>candidates.has(r.number)).map(r=>({...r,submitted:true,title:candidates.get(r.number).title})),votes)}
