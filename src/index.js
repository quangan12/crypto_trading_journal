import fs from 'node:fs/promises';
import path from 'node:path';
const file=path.resolve('data/trades.json');await fs.mkdir(path.dirname(file),{recursive:true});
async function load(){try{return JSON.parse(await fs.readFile(file,'utf8'));}catch{return [];}}
const [cmd,...a]=process.argv.slice(2),rows=await load();
if(cmd==='add'){
 const [symbol,side,entryS,exitS,qtyS]=a,entry=Number(entryS),exit=Number(exitS),quantity=Number(qtyS);
 if(!symbol||!['long','short'].includes(side)||![entry,exit,quantity].every(x=>Number.isFinite(x)&&x>0)){console.log('Usage: add <symbol> <long|short> <entry> <exit> <quantity>');process.exit(1);}
 const pnl=(side==='long'?exit-entry:entry-exit)*quantity;
 rows.push({id:rows.length?Math.max(...rows.map(x=>x.id))+1:1,date:new Date().toISOString(),symbol,side,entry,exit,quantity,pnl});
 await fs.writeFile(file,JSON.stringify(rows,null,2));console.log('Trade saved:',{pnl});
}else if(cmd==='list'){console.table(rows);}
else if(cmd==='stats'){const wins=rows.filter(x=>x.pnl>0).length,total=rows.reduce((s,x)=>s+x.pnl,0);console.log({trades:rows.length,wins,losses:rows.length-wins,winRatePercent:rows.length?wins/rows.length*100:0,grossPnL:total});}
else if(cmd==='export'){
 const cols=['id','date','symbol','side','entry','exit','quantity','pnl'];const esc=x=>`"${String(x??'').replaceAll('"','""')}"`;
 const csv=[cols.join(','),...rows.map(r=>cols.map(c=>esc(r[c])).join(','))].join('\n');
 await fs.writeFile('trades.csv',csv);console.log('Exported trades.csv');
}else console.log('Commands: add | list | stats | export');
