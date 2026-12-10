import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
const origin='https://constructorald.com';
const key='72db0e7635175efb9786a69c6c3dbcfe';
const keyLocation=origin+'/'+key+'.txt';
const expected=createHash('sha256').update(process.env.GITHUB_SHA||'').digest('hex');
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const get=url=>fetch(url,{redirect:'error',cache:'no-store',signal:AbortSignal.timeout(15000)});
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
if(process.env.GITHUB_REF!=='refs/heads/main'||!process.env.GITHUB_SHA)throw Error('Only main production');
let ready=false;
for(let i=0;i<60;i++){
  try{const r=await get(origin+'/api/site-release');if(r.ok&&(await r.text()).trim()===expected){ready=true;break;}}catch{}
  await sleep(10000);
}
if(!ready)throw Error('Expected commit not confirmed on production; no submission made.');
let verified=false;
for(let i=0;i<18;i++){
  try{const k=await get(keyLocation);if(k.ok&&(await k.text()).trim()===key){verified=true;break;}}catch{}
  await sleep(10000);
}
if(!verified)throw Error('IndexNow verification file unavailable after retrying');
const sitemap=await get(origin+'/sitemap.xml');
if(!sitemap.ok)throw Error('Sitemap unavailable');
const urls=[...new Set([...((await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g))].map(m=>m[1]).filter(u=>{try{return new URL(u).origin===origin}catch{return false}}))];
if(!urls.length)throw Error('Empty sitemap');
let baseline='';
if(process.env.GITHUB_TOKEN&&process.env.GITHUB_REPOSITORY){
 const response=await fetch('https://api.github.com/repos/'+process.env.GITHUB_REPOSITORY+'/actions/workflows/indexnow.yml/runs?branch=main&status=success&per_page=20',{headers:{Authorization:'Bearer '+process.env.GITHUB_TOKEN,Accept:'application/vnd.github+json'},signal:AbortSignal.timeout(15000)});
 if(!response.ok)throw Error('Unable to read previous successful notification run: '+response.status);
 const data=await response.json();
 baseline=data.workflow_runs?.find(r=>String(r.id)!==process.env.GITHUB_RUN_ID)?.head_sha||'';
}
let selected=new Set();
const all=()=>urls.forEach(u=>selected.add(u));
const add=path=>selected.add(origin+path);
const slugs=content=>[...content.matchAll(/slug:\s*['"]([a-z0-9-]+)['"]/g)].map(m=>m[1]);
if(!baseline){all();}
else {
 const changed=git('diff','--name-only',baseline,process.env.GITHUB_SHA).split('\n').filter(Boolean);
 for(const p of changed){
   if(p==='lib/content.ts'){
     all();
     try{const before=slugs(git('show',baseline+':lib/content.ts'));const after=slugs(git('show',process.env.GITHUB_SHA+':lib/content.ts'));before.filter(s=>!after.includes(s)).forEach(s=>add('/servicios/'+s));}catch(e){throw Error('Unable to compare service routes: '+e.message)}
   }else if(p==='app/servicios/[slug]/page.tsx'){urls.filter(u=>new URL(u).pathname.startsWith('/servicios/')).forEach(u=>selected.add(u));}
   else if(/^app\/(?:[a-z0-9-]+\/)*page\.tsx$/.test(p)){const path='/'+p.slice(4,-8).replace(/\/$/,'');add(path);}
   else if(p.startsWith('public/images/')||p==='lib/project-photos.ts'){add('/');add('/proyectos');}
   else if(p==='components/inquiry.tsx'||p==='components/company-details.tsx'){add('/contacto');if(p.includes('company-details')){add('/nosotros');add('/aviso-legal');}}
   else if(p==='lib/seo.ts'||p==='lib/company.ts'||p==='app/layout.tsx'||p==='components/sections.tsx'||p==='components/header.tsx'||p.startsWith('public/brand/')){all();}
 }
}
if(!selected.size){console.log('No public content changes to notify.');process.exit(0)}
const result=await fetch('https://api.indexnow.org/indexnow',{method:'POST',headers:{'Content-Type':'application/json; charset=utf-8'},body:JSON.stringify({host:'constructorald.com',key,keyLocation,urlList:[...selected]}),signal:AbortSignal.timeout(30000)});
if(![200,202].includes(result.status))throw Error('IndexNow HTTP '+result.status+': '+(await result.text()).slice(0,500));
console.log('IndexNow accepted HTTP '+result.status+' for '+selected.size+' URL(s). '+(result.status===202?'Key verification pending.':'Notification received.'));
for(const url of selected)console.log(url);
