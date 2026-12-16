import {drawCard,finishRound,applyItem} from './gameplay.js';
import {firebaseConfig} from '../config.js';
import {initialClass,initialRoom,initialWallet,makeCode,assert,purchase,answer,editRoom,tally} from './model.js';
const CDN='https://www.gstatic.com/firebasejs/12.11.0/';
const [{initializeApp},a,f]=await Promise.all([import(CDN+'firebase-app.js'),import(CDN+'firebase-auth.js'),import(CDN+'firebase-firestore.js')]);
const app=initializeApp(firebaseConfig),auth=a.getAuth(app),db=f.getFirestore(app);
await a.setPersistence(auth,a.browserSessionPersistence);await auth.authStateReady();
const u=()=>{assert(auth.currentUser,'먼저 로그인해 주세요.');return auth.currentUser.uid};
const cRef=c=>f.doc(db,'villages',c),rRef=(c,id=u())=>f.doc(db,'villages',c,'rooms',id),wRef=(c,id=u())=>f.doc(db,'villages',c,'wallets',id),vRef=(c,id=u())=>f.doc(db,'villages',c,'votes',id),gRef=(c,id)=>f.doc(db,'villages',c,'gallery',String(id)),col=(c,name)=>f.collection(db,'villages',c,name);
const data=s=>s.exists()?s.data():null;
const docWatch=(ref,fn,err)=>f.onSnapshot(ref,s=>fn(data(s)),err||console.error);
const colWatch=(ref,fn,err)=>f.onSnapshot(ref,s=>fn(s.docs.map(d=>d.data())),err||console.error);
const tx=fn=>f.runTransaction(db,fn);const playing=c=>assert(c?.phase==='play','꾸미기 시간이 끝났어요.');
export const backend={
 async studentAuth(){if(auth.currentUser&&!auth.currentUser.isAnonymous)await a.signOut(auth);if(!auth.currentUser)await a.signInAnonymously(auth);return u()},
 async teacherAuth(email,password){if(!email||!password){if(auth.currentUser&&!auth.currentUser.isAnonymous)return u();throw new Error('이메일과 비밀번호를 입력하세요.')}await a.signInWithEmailAndPassword(auth,email,password);return u()},
 async logout(){await a.signOut(auth)},
 async createClass(){for(let i=0;i<4;i++){let code=makeCode();try{await tx(async t=>{let s=await t.get(cRef(code));assert(!s.exists(),'CODE_COLLISION');t.set(cRef(code),initialClass(u(),code))});return code}catch(e){if(e.message!=='CODE_COLLISION')throw e}}throw new Error('마을 코드 생성 실패')},
 async getClass(c){return data(await f.getDoc(cRef(c)))},
 async join(c,name){const id=u();return tx(async t=>{const [cs,rs]=await Promise.all([t.get(cRef(c)),t.get(rRef(c,id))]);let meta=data(cs);assert(meta,'마을을 찾을 수 없어요.');if(rs.exists())return id;playing(meta);assert(meta.nextNumber<=100,'마을이 가득 찼어요.');t.set(rRef(c,id),initialRoom(id,name,meta.nextNumber));t.set(wRef(c,id),initialWallet());t.update(cRef(c),{nextNumber:meta.nextNumber+1});return id})},
 watchClass:(c,fn,err)=>docWatch(cRef(c),fn,err),watchRoom:(c,id,fn,err)=>docWatch(rRef(c,id),fn,err),watchWallet:(c,id,fn,err)=>docWatch(wRef(c,id),fn,err),watchRooms:(c,fn,err)=>colWatch(col(c,'rooms'),fn,err),watchGallery:(c,fn,err)=>colWatch(col(c,'gallery'),fn,err),watchVote:(c,id,fn,err)=>docWatch(vRef(c,id),fn,err),
 async edit(c,action){return tx(async t=>{const [cs,rs,ws]=await Promise.all([t.get(cRef(c)),t.get(rRef(c)),t.get(wRef(c))]);playing(data(cs));t.set(rRef(c),editRoom(data(rs),data(ws),action))})},
 async draw(c,type,tier){const random=crypto.getRandomValues(new Uint32Array(1))[0]/4294967296,key=crypto.randomUUID();return tx(async t=>{const [cs,rs,ws]=await Promise.all([t.get(cRef(c)),t.get(rRef(c)),t.get(wRef(c))]);playing(data(cs));const result=drawCard(data(rs),data(ws),type,tier,random,key);t.set(rRef(c),result.room);t.set(wRef(c),result.wallet);return result})},
 async apply(c,id){const key=crypto.randomUUID();return tx(async t=>{const [cs,rs,ws]=await Promise.all([t.get(cRef(c)),t.get(rRef(c)),t.get(wRef(c))]);playing(data(cs));const result=applyItem(data(rs),data(ws),id,key);t.set(rRef(c),result);return result})},
 async round(c,level,answers){return tx(async t=>{const [cs,ws]=await Promise.all([t.get(cRef(c)),t.get(wRef(c))]);let meta=data(cs);playing(meta);const result=finishRound(data(ws),level,answers,meta.bonusUntil>Date.now());t.set(wRef(c),result.wallet);return result})},
 async buy(c,id){return tx(async t=>{const [cs,ws]=await Promise.all([t.get(cRef(c)),t.get(wRef(c))]);playing(data(cs));t.set(wRef(c),purchase(data(ws),id))})},
 async answer(c,id,choice){return tx(async t=>{const [cs,ws]=await Promise.all([t.get(cRef(c)),t.get(wRef(c))]);let meta=data(cs);playing(meta);const result=answer(data(ws),id,choice,meta.bonusUntil>Date.now());t.set(wRef(c),result.wallet);return result})},
 async submit(c,title,intro){return tx(async t=>{const [cs,rs]=await Promise.all([t.get(cRef(c)),t.get(rRef(c))]);assert(data(cs)?.phase==='exhibit','출품 시간이 아니에요.');assert(!data(rs)?.submitted,'이미 출품했어요.');t.update(rRef(c),{title,intro,submitted:true,updatedAt:Date.now()})})},
 async vote(c,target){return tx(async t=>{const [cs,rs,vs,gs]=await Promise.all([t.get(cRef(c)),t.get(rRef(c)),t.get(vRef(c)),t.get(gRef(c,target))]);assert(data(cs)?.phase==='vote','투표 시간이 아니에요.');assert(!vs.exists(),'이미 투표했어요.');assert(gs.exists()&&data(rs)?.number!==target,'투표할 수 없는 작품이에요.');t.set(vRef(c),{target})})},
 async patchClass(c,patch){await f.updateDoc(cRef(c),patch)},
 async startVote(c){const meta=await this.getClass(c);assert(meta.phase==='exhibit','먼저 출품을 시작하세요.');const rooms=(await f.getDocs(col(c,'rooms'))).docs.map(d=>d.data()).filter(r=>r.submitted);assert(rooms.length,'출품작이 없어요.');const batch=f.writeBatch(db);for(const r of rooms){const {number,theme,skin,hat,wear,effect,furniture,title,intro}=r;batch.set(gRef(c,number),{number,theme,skin,hat,wear,effect,furniture,title,intro})}batch.update(cRef(c),{phase:'vote'});await batch.commit()},
 async publish(c){const meta=await this.getClass(c);assert(meta.phase==='closed','투표를 마감하세요.');const [rooms,votes]=await Promise.all([f.getDocs(col(c,'rooms')),f.getDocs(col(c,'votes'))]);await f.updateDoc(cRef(c),{phase:'results',results:tally(rooms.docs.map(d=>d.data()),votes.docs.map(d=>d.data()))})},
 async grant(c,id,amount){return tx(async t=>{let r=wRef(c,id),w=data(await t.get(r));assert(w,'주민이 없어요.');t.update(r,{coins:w.coins+amount,updatedAt:Date.now()})})}
};
