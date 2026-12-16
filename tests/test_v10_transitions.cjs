const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert');
const root=path.resolve(__dirname,'../app/src/main/assets');
let source=fs.readFileSync(root+'/app.js','utf8').replace(/\ninit\(\);\n/,'\n');
source+='\n;globalThis.__v10={set:(p)=>{ai.status="ready";page=p},get:()=>page,go:enterPage,render,getPending:()=>pendingPageEntrance};';
const local={};
let transitions=0,updates=0;
function classes(){const s=new Set();return {add(...names){names.forEach(x=>s.add(x))},remove(...names){names.forEach(x=>s.delete(x))},contains:x=>s.has(x)};}
const rootClasses=classes(),shellClasses=classes();
const app={innerHTML:'',querySelector:()=>null};
let fakePets=null;
const doc={
  documentElement:{classList:rootClasses},
  querySelector(q){if(q==='#app')return app;if(q==='#app .app-shell')return {classList:shellClasses};return null},
  querySelectorAll:()=>[],
  addEventListener(){},
  body:{appendChild(node){fakePets=node}},
  createElement(){return {style:{},setAttribute(){},classList:classes(),querySelector(){return null}}},
  startViewTransition(fn){transitions++;fn();return {finished:Promise.resolve()}}
};
const win={localStorage:{getItem:k=>local[k]||null,setItem:(k,v)=>{local[k]=v}},matchMedia:()=>({matches:false}),scrollTo(){},addEventListener(){},innerHeight:800,innerWidth:390};
const context={window:win,document:doc,console,JSON,Date,Math,setTimeout,clearTimeout,navigator:{}};
vm.createContext(context);vm.runInContext(source,context);
const test=context.__v10;
test.set('fridge');test.render();
assert.strictEqual(transitions,0,'Initial render does not animate');
test.go('categories');assert.strictEqual(test.get(),'categories');assert.strictEqual(transitions,1);assert(rootClasses.contains('kv-nav-forward'));
test.go('priority');assert.strictEqual(test.get(),'priority');assert.strictEqual(transitions,2);
test.render();assert.strictEqual(transitions,2,'A normal redraw does not start navigation animation');
test.go('fridge');assert.strictEqual(test.get(),'fridge');assert.strictEqual(transitions,3);assert(rootClasses.contains('kv-nav-back'));
test.go('fridge');assert.strictEqual(transitions,3,'Same screen is not animated');
// Force CSS fallback for older Android WebViews.
delete doc.startViewTransition;
test.go('trash');assert.strictEqual(test.get(),'trash');assert(shellClasses.contains('kv-screen-enter'));assert(shellClasses.contains('kv-direction-forward'));assert.strictEqual(transitions,3);
// Prefer-reduced-motion disables both native view transitions and CSS entrance animation.
win.matchMedia=()=>({matches:true});test.go('fridge');assert.strictEqual(test.get(),'fridge');assert.strictEqual(test.getPending(),'');assert.strictEqual(transitions,3);
const css=fs.readFileSync(root+'/style.css','utf8');assert(css.includes('::view-transition-old(kv-screen)'));assert(css.includes('prefers-reduced-motion:reduce'));
const html=fs.readFileSync(root+'/index.html','utf8');assert(html.includes('app.js?v=10-transitions'));
const gradle=fs.readFileSync(path.resolve(root,'../../../build.gradle'),'utf8');assert(gradle.includes("versionName '1.0.0'")&&gradle.includes('versionCode 10'));
console.log('v1.0 transition checks passed: forward/back page navigation, native API, CSS fallback, redraw exclusion, reduced-motion, cache/version.');
