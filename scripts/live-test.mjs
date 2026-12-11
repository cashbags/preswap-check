import {fetchReport,memo,TICKERS,resolveInputLive} from '../src/agent.mjs';
for(const s of ['BONK','SKR','GTA6']){
  const resolved=await resolveInputLive(s);
  console.log(`Resolve ${s} => ${resolved.address} (${resolved.source})`);
  console.log(memo(await fetchReport(resolved.address)));
  console.log('---');
}
