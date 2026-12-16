const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert');
const root=path.resolve(__dirname,'../app/src/main/assets');
let src=fs.readFileSync(root+'/app.js','utf8').replace(/\ninit\(\);\n/,'\n/* bypass network startup in test */\n');
src+='\n;globalThis.__V8={setState:(inv,tr=[])=>{inventory=inv;trash=tr;ai.status="ready";page="fridge"},getInventory:()=>inventory,getTrash:()=>trash,getDate:todayIso,archive:autoArchiveExpired,reconcile:reconcileAndroidReminders,persist,pet:updatePersistentPets,render,view:fridgeView,restore:restoreFood};';
let local={};let mirror='[]',events=[];let notices=0;
const bridge={saveInventory:(json)=>{mirror=JSON.parse(json).inventory;},processNow:()=>{
 let pending=events.slice();const t=(new Date()).toISOString().slice(0,10);
 for(const item of mirror){if(item.bestBefore<t && !item.autoArchivePaused && !pending.some(x=>x.uid===item.uid)){pending.push({uid:item.uid,bestBefore:item.bestBefore})}}
 events=pending;return JSON.stringify(events);
},acknowledge:(s)=>{const ack=JSON.parse(s);events=events.filter(x=>!ack.some(a=>a.uid===x.uid&&a.bestBefore===x.bestBefore))}}
let app={innerHTML:'',querySelector:()=>null}, createdPets=[],petRoot=null;
function fakePetNode(){return {style:{}};}
let cabinet={getBoundingClientRect:()=>({left:100,top:250,width:320,bottom:850,right:420})};
const dom={
 querySelector:(q)=>q==='#app'?app:q==='.fridge-cabinet'?cabinet:null,
 querySelectorAll:()=>[],
 body:{appendChild:(el)=>{createdPets.push(el)},append:()=>{}},
 createElement:()=>{const pets={className:'',style:{},innerHTML:'',setAttribute:()=>{},remove:()=>{},querySelector:(q)=>{if(!petRoot)petRoot={'.berry-pet':fakePetNode(),'.bread-pet':fakePetNode(),'.orange-pet':fakePetNode()};return petRoot[q]}};return pets;},
 addEventListener:()=>{}
};
let context={Date,Math,JSON,console,setTimeout,clearTimeout,
 window:{localStorage:{getItem:k=>local[k]||null,setItem:(k,v)=>local[k]=v},addEventListener:()=>{},scrollTo:()=>{},KVAndroid:bridge,innerHeight:950},document:dom,navigator:{}};
vm.createContext(context);vm.runInContext(src,context);let v=context.__V8;
const yesterday=new Date();yesterday.setDate(yesterday.getDate()-1);const old=yesterday.toISOString().slice(0,10);
const tomorrow=new Date();tomorrow.setDate(tomorrow.getDate()+1);const soon=tomorrow.toISOString().slice(0,10);
const expired={uid:'u-exp',name:'Tofu',bestBefore:old,location:'Refrigerator',shelf:0};
const upcoming={uid:'u-soon',name:'Milk',bestBefore:soon,location:'Refrigerator',shelf:1};
v.setState([expired,upcoming]);v.persist();
let moved=v.reconcile();
assert.strictEqual(moved,1,'One past-guidance item archived automatically');
assert.strictEqual(v.getInventory().length,1);
assert.strictEqual(v.getTrash()[0].uid,'u-exp');
assert.strictEqual(v.getTrash()[0].autoArchived,true);
assert.strictEqual(events.length,0,'Android queued events acknowledged');
assert.strictEqual(v.reconcile(),0,'No duplicate archive on repeated checks');
v.restore('u-exp');
assert.strictEqual(v.getInventory().length,2);
assert.strictEqual(v.getInventory().find(x=>x.uid==='u-exp').autoArchivePaused,true,'Restored item not auto-archived again');
assert.strictEqual(v.reconcile(),0);
assert.strictEqual(v.getInventory().length,2);
// DOM redraw may update geometry, but the one persistent mascot container must be reused.
v.render();assert.strictEqual(createdPets.length,1);
let node=createdPets[0];assert.strictEqual(node.style.visibility,'visible');
v.render();assert.strictEqual(createdPets.length,1,'Pets never re-created on shelf move');
assert.strictEqual(node,createdPets[0]);
const html=v.view();assert(html.includes('pet-lane-top')&&!html.includes('class="pet food-pet'));
const css=fs.readFileSync(root+'/style.css','utf8');
assert(css.includes('.persistent-pets{position:fixed'));
assert(css.includes('z-index:101'));
assert(css.includes('#app{width:100%'));
const gradle=fs.readFileSync(path.resolve(root,'../../../build.gradle'),'utf8');
assert(gradle.includes("work-runtime:2.10.2")&&gradle.includes('versionCode 10'));
const manifest=fs.readFileSync(path.resolve(root,'../AndroidManifest.xml'),'utf8');
assert(manifest.includes('POST_NOTIFICATIONS'));
const main=fs.readFileSync(path.resolve(root,'../java/com/kulkasvirtual/app/MainActivity.java'),'utf8');
assert(main.includes('PeriodicWorkRequest')&&main.includes('addJavascriptInterface'));
const nativeEngine=fs.readFileSync(path.resolve(root,'../java/com/kulkasvirtual/app/ReminderEngine.java'),'utf8');
assert(nativeEngine.includes('KEY_LAST_DAY')&&nativeEngine.includes('Past recommended storage date')===false);
assert(nativeEngine.includes('date.compareTo(today) < 0')&&nativeEngine.includes('postReminder'));
console.log('V8 checks passed: automatic reversible archiving, restore suppression, idempotence, persistent top-layer pets, consistent screen width, background notifications configured.');
