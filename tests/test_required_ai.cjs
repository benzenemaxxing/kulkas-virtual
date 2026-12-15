/* Tests real startup gates against a simulated Transformers.js runtime.
   NOT a substitute for downloading the actual ONNX model on Android. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert');
const root=path.resolve(__dirname,'../app/src/main/assets')+'/';
const source=fs.readFileSync(root+'app.js','utf8')
 .replace('await import(AI_RUNTIME_URL)','await globalThis.__mockImport()')
 .replace(/\ninit\(\);\n/,'\n/* no init in tests */\n')
 + `\nglobalThis.TEST={setup:initializeRequiredAI,render,about:aiControl,
   setPage:(p)=>{page=p;render();return htmlApp.innerHTML},
   setCatalog:(r)=>{catalog=r;categories=unique(r.map(x=>x.category))},
   modelReady:()=>ai.status==='ready',modelFailed:()=>ai.status==='failed',
   vectorSearch:()=>semanticRank('milk',['Milk','Cheese'],'test')}\n`;
const htmlApp={innerHTML:''};
const empty={innerHTML:'',value:'',disabled:false};
const document={querySelector:(selector)=>selector==='#app'?htmlApp:empty,
  addEventListener:()=>{},createElement:()=>({style:{},remove(){}}),body:{append:()=>{}}};
const storage={getItem:()=>null,setItem:()=>{}};
const win={addEventListener:()=>{},localStorage:storage,scrollTo:()=>{}};
const ctx={htmlApp,document,window:win,localStorage:storage,navigator:{},
 Date,Math,JSON,console,setTimeout,clearTimeout};
vm.createContext(ctx);vm.runInContext(source,ctx,{filename:'app.js'});
const cat=JSON.parse(fs.readFileSync(root+'catalog.json','utf8'));
ctx.TEST.setCatalog(cat);

const embedFor=(t)=>{const vec=Array(384).fill(0);vec[t.toLowerCase().includes('milk')?0:1]=1;return vec};
const extractor=async texts=>({tolist:()=>texts.map(embedFor)});
(async()=>{
 let html=ctx.TEST.setPage('fridge');
 assert(html.includes('Setting up MiniLM'), 'App must show a gate before MiniLM is ready');
 assert(!html.includes('fridge-cabinet'), 'Fridge must be inaccessible before setup');
 ctx.__mockImport=async()=>({pipeline:async()=>extractor,env:{backends:{onnx:{wasm:{}}}}});
 await ctx.TEST.setup();
 assert(ctx.TEST.modelReady(),'Real inference smoke test with the stub should mark ready');
 assert(htmlApp.innerHTML.includes('fridge-cabinet'),'Fridge opens only after successful inference test');
 const matches=await ctx.TEST.vectorSearch();
 assert.strictEqual(matches[0].label,'Milk','Search must use embeddings and rank the right food');
 assert(matches.every(r=>r.method==='ai'),'Search may not silently use fuzzy fallback');
 ctx.__mockImport=async()=>{throw new Error('Cannot download model (simulated offline failure)')};
 await ctx.TEST.setup();
 assert(ctx.TEST.modelFailed(),'Failed model load must set failure state');
 assert(htmlApp.innerHTML.includes('Retry MiniLM setup'),'Model failure should show retry');
 assert(!htmlApp.innerHTML.includes('fridge-cabinet'),'Model failure must lock the app');
 assert(!htmlApp.innerHTML.includes('Use text matching'),'No fallback button');
 console.log('Required AI startup tests passed: gate, verified inference, MiniLM-only ranking, offline failure and retry.');
})().catch(e=>{console.error(e);process.exitCode=1});
