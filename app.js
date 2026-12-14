'use strict';
const el=id=>document.getElementById(id), val=id=>el(id).value, put=(id,s)=>el(id).textContent=s;
let pool,rows,version=0;
function demo(message='Offline demo · SOL = $150'){
 version++;
 pool={name:'DEMO / SOL',sol:150,b:82,s:18,id:'synthetic'};
 el('depthLabel').hidden=false;
 put('statusLine',message);render();
}
async function get(path){
 const response=await fetch('https://api.coingecko.com/api/v3/'+path,{
 headers:val('key').trim()?{'x-cg-demo-api-key':val('key').trim()}:{},signal:AbortSignal.timeout(12000)});
 if(!response.ok)throw Error(response.status);
 return response.json();
}
el('load').onclick=async()=>{
 const a=val('addr').trim(),token=val('kind')==='Token',v=++version;
 if(!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(a))return demo('Check address · showing offline demo ($150/SOL)');
 put('statusLine','Fetching… Previous scenario below.');
 try{
 const {data}=await get('onchain/networks/solana/'+(token?'tokens/'+a+'/pools':'pools/'+a));
 const x=(token?data.map(d=>d.attributes).sort((a,b)=>b.reserve_in_usd-a.reserve_in_usd)[0]:data.attributes);
 if(!(Number(x.reserve_in_usd)>0))throw Error();
 let sol;
 try{sol=(await get('simple/price?ids=solana&vs_currencies=usd')).solana.usd}catch{}
 if(v!==version)return;
 const t=x.transactions?.h1;
 pool={id:x.address,name:x.name,d:+x.reserve_in_usd,sol,b:t?.buys,s:t?.sells,time:new Date().toISOString()};
 el('depthLabel').hidden=true;
 put('statusLine','Fetched '+pool.time+' · '+pool.id);render();
 }catch(e){if(v===version)demo('Fetch failed. Try a Demo key. Offline demo · $150/SOL')}
};
function render(){
 const d=pool.d??+val('depth'),a=+val('size')*(val('unit')==='USD'?1:pool.sol);
 put('pair',pool.name+' · '+(pool.d?'SNAPSHOT':'SIMULATED'));
 const valid=a>0&&d>0&&Number.isFinite(a+d)&&a/d<1e9;
 el('csv').disabled=!valid;
 for(const id of ['stats','flow','bars','plan'])put(id,'');
 if(!valid)return put('summary','Check amount and depth or switch to USD.');
 const impact=n=>100*a/(d*n/2+a),n=Math.max(1,Math.ceil(98*a/d)),fmt=x=>x.toLocaleString('en-US',{maximumFractionDigits:2});
 put('summary','About $'+fmt(a*impact(1)/100)+' less output than at spot');
 el('stats').innerHTML=['Price impact','Share of pool','Pool depth'].map((k,i)=>'<span>'+k+'<b>'+[impact(1).toFixed(2)+'%',(100*a/d).toFixed(2)+'%','$'+fmt(d)][i]+'</b></span>').join('');
 const {b,s}=pool;
 put('flow',b+s>0?'1h base trades · '+b+' buys / '+s+' sells · '+(Math.max(b,s)>=.7*(b+s)?'Heavy '+(b>s?'buy':'sell')+' imbalance':'Mixed flow'):'No recent flow data');
 rows=['pool,fetched_utc,depth_usd,buy_usd,parts,part_usd,reset_impact_pct,buys_h1,sells_h1'];
 for(const k of [...new Set([1,2,4,8,n])].sort((x,y)=>x-y)){
 el('bars').innerHTML+='<div><span>'+k+'×</span><i style="width:'+94*impact(k)/impact(1)+'%"></i>'+impact(k).toFixed(2)+'%</div>';
 rows.push([pool.id,pool.time,d,a,k,a/k,impact(k),b,s].join(','));
 }
 put('plan',n+' × $'+fmt(a/n)+' assumes full liquidity recovery between buys. Back-to-back splits alone do not reduce total impact.');
}
el('csv').onclick=()=>{
 const link=document.createElement('a');
 link.href='data:text/csv;charset=utf-8,'+encodeURIComponent(rows.join('\r\n'));
 link.download='solslip.csv';link.click();
};
for(const id of ['size','unit','depth'])el(id).oninput=render;
el('reset').onclick=()=>demo();demo();
