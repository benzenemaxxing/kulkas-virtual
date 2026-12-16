const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert');
const root=path.resolve(__dirname,'../app/src/main/assets');
const src=fs.readFileSync(root+'/app.js','utf8').replace(/\ninit\(\);\n/,'\n/* no external model loading */\n')+
'\n;globalThis.__V7={boot:bootView,view:fridgeView,about,loading:(value)=>{ai.status="loading";ai.progress=value;return bootView()},list:()=>SHELF_COUNTS,setup:(rows)=>{catalog=rows;categories=unique(rows.map(r=>r.category));},setPage:(p)=>{page=p;return p},setInv:(i)=>{inventory=i},getRows:()=>zoneContents(inventory,"Refrigerator")};';
const app={innerHTML:''},noop=()=>({innerHTML:'',style:{},querySelector:()=>null});
const ctx={Date,JSON,Math,console,setTimeout,clearTimeout,window:{localStorage:{getItem:()=>null,setItem:()=>{}},scrollTo:()=>{},addEventListener:()=>{}},navigator:{},document:{querySelector:(q)=>q==='#app'?app:noop(),querySelectorAll:()=>[],createElement:()=>({style:{}}),body:{append:()=>{}},addEventListener:()=>{}}};
vm.createContext(ctx);vm.runInContext(src,ctx);
let V=ctx.__V7;
const catalog=JSON.parse(fs.readFileSync(root+'/catalog.json'));V.setup(catalog);
for(const pc of [0,5,52,99]){const b=V.loading(pc);assert(b.includes(`${pc}%`));assert(b.includes(`aria-valuenow="${pc}"`));assert(!b.includes('MiniLM'));assert(!b.includes('loading-slide'));assert(!b.includes('app-shell ai-gate'));}
V.setPage('fridge');const html=V.view();
assert(html.includes('fridge-summary')&&html.includes('summary-separator')&&html.includes('summary-stat'));
assert(html.indexOf('data-action="priority"')<html.indexOf('data-action="trash"'));
assert(html.includes('fridge-shelf-scroll')&&html.includes('Scroll shelves ↓'));
assert(!html.includes('class="hint-under"'));
assert.strictEqual(V.list().Refrigerator,9);
assert.strictEqual((V.getRows().match(/data-drop-shelf=/g)||[]).length,9);
assert(html.includes('status-legend')&&html.includes('4+ days left'));
const css=fs.readFileSync(root+'/style.css','utf8');
assert(css.includes('overflow-y:auto;overscroll-behavior-y:contain'));
assert(css.includes('animation:none!important'));
assert(css.includes('animation:berry-walk-v7 12s linear infinite'));
assert(css.includes('justify-content:center;text-align:center'));
const a=src.slice(src.indexOf('function about(){'),src.indexOf('let aiInitPromise='));
assert(a.includes('Hold and drag food between shelves')&&a.includes('Priority foods')&&!a.includes('Category-restricted food matching'));
console.log('V7 behavior checks passed: measured percent, no slim loading card, summary alignment, 9 internal shelves, centered legend, help modal and linear pets.');
