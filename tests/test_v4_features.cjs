const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert');
const root=path.resolve(__dirname,'../app/src/main/assets');
let code=fs.readFileSync(root+'/app.js','utf8').replace(/\ninit\(\);\n/,'\n/* no network init */\n');
code+='\n;globalThis.T={start:(data)=>{catalog=data;categories=unique(data.map(r=>r.category))},setInv:(data)=>{inventory=data},getInv:()=>inventory,helpers:featuredNames,chooseCategory,priorityView,trashView,fridgeView,categoriesView,renderView:(p)=>{page=p;return p==="fridge"?fridgeView():p==="priority"?priorityView():p==="trash"?trashView():categoriesView()},move:repositionFood,check:()=>ensureShelfPositions(),count:()=>inventory.length,sort:()=>inventory.slice().sort((a,b)=>a.bestBefore.localeCompare(b.bestBefore)),add:(r,cat)=>{}};';
const storage={getItem:()=>null,setItem:()=>{}};
const htmlApp={innerHTML:''},mock=()=>({innerHTML:'',classList:{add:()=>{},remove:()=>{}},querySelectorAll:()=>[],style:{}});
const ctx={console,Date,Math,JSON,setTimeout,clearTimeout,window:{localStorage:storage,scrollTo:()=>{},addEventListener:()=>{}},document:{querySelector:(s)=>s==='#app'?htmlApp:mock(),querySelectorAll:()=>[],addEventListener:()=>{},createElement:()=>({textContent:'',style:{},remove:()=>{}}),body:{append:()=>{}}},navigator:{}};
vm.createContext(ctx);vm.runInContext(code,ctx,{filename:'app.js'});
const T=ctx.T,rows=JSON.parse(fs.readFileSync(root+'/catalog.json','utf8'));
T.start(rows);
const all=new Set(rows.filter(r=>r.category==='Dairy Products & Eggs').map(r=>r.name));
const suggestions=T.helpers('Dairy Products & Eggs');assert(suggestions.length>0&&suggestions.every(x=>all.has(x)));
const variants=Array.from({length:8},()=>T.helpers('Dairy Products & Eggs').join('|'));
assert(new Set(variants).size>1,'Suggestions should be randomized');
let ui=T.renderView('categories');assert(!ui.includes('categorySearch'),'14-category page must have no search box');assert((ui.match(/class="cat-card"/g)||[]).length===14);
assert(ui.includes('aria-label="Close and return to fridge"'));
assert(!ui.includes('My fridge')&&!ui.includes('Categories</button>'),'No duplicate navigation');
ui=T.renderView('fridge');assert(ui.includes('>Fridge</h1>')&&!ui.includes('cabinet-top'),'Unwanted top cabinet arch removed');
assert(ui.includes('data-drop-shelf="3"')&&ui.includes('data-drop-shelf="0"'));
const base=rows.find(r=>r.category==='Dairy Products & Eggs'&&r.name==='Butter'&&r.location==='Refrigerator'&&r.variant==='');
assert(base,'Need Butter example');
const samples=[
 {uid:'one',category:base.category,name:base.name,variant:base.variant,location:'Refrigerator',shelf:0,order:0,bestBefore:'2026-12-16',lastSuggestedDate:'2026-12-20'},
 {uid:'two',category:base.category,name:'Cheese',variant:'',location:'Refrigerator',shelf:0,order:1,bestBefore:'2026-12-20',lastSuggestedDate:'2026-12-27'},
 {uid:'three',category:base.category,name:'Milk',variant:'',location:'Refrigerator',shelf:1,order:2,bestBefore:'2026-12-15',lastSuggestedDate:'2026-12-18'},
 ];
T.setInv(samples);T.check();const beforeDate=samples[0].bestBefore;
T.move('one','Refrigerator',3);
assert.strictEqual(samples[0].shelf,3,'Food moved to shelf 4');assert.strictEqual(samples[0].bestBefore,beforeDate,'Reposition must not change dates');
assert(T.renderView('fridge').includes('data-food-id="one"'));
const prior=T.renderView('priority');assert(prior.includes('Past earliest guidance date')||prior.includes('Today or within 3 days')||prior.includes('Later'),'Priority groups missing');
assert(prior.includes('>Priority</h1>')&&prior.includes('Butter')&&prior.includes('Cheese'));
assert(T.renderView('trash').includes('>Trash</h1>')&&T.renderView('trash').includes('Trash is empty'));
console.log('V4 feature tests passed: randomized real-food suggestions, no category search/duplicate tabs, fridge frame, per-shelf moves and preserved dates, priority and trash pages.');
