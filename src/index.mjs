// WAR Multi-Dimension Framework: portable planning, no renderer or game logic.
export function createFramework(config) {
 const dimensions=new Set(['2d','2.5d','3d']);
 const id=(x,label)=>{if(typeof x!=='string'||!/^[a-z0-9][a-z0-9._-]{0,95}$/.test(x))throw Error('Invalid '+label);return x};
 const dimension=x=>{if(!dimensions.has(x))throw Error('Invalid dimension');return x};
 const record=(x,label)=>{if(!x||typeof x!=='object'||Array.isArray(x))throw Error('Invalid '+label);return x};
 const list=(x,label)=>{if(!Array.isArray(x))throw Error('Invalid '+label);return x};
 const unique=(map,k,v)=>{if(map.has(k))throw Error('Duplicate '+k);map.set(k,v)};
 const worlds=new Map(),assets=new Map(),routes=new Map();
 for(const world of list(config.worlds,'worlds')){
  const w=id(world.id,'world ID'),modes=new Map();
  for(const [d,scenes] of Object.entries(record(world.dimensions,'dimensions'))){
   dimension(d);const map=new Map();
   for(const scene of list(scenes,'scenes')){
    const name=id(scene.id,'scene ID');
    const entries=(key)=>{const a=list(scene[key]??[],key).map(x=>id(x,key));if(new Set(a).size!==a.length)throw Error('Duplicate '+key);return new Set(a)};
    unique(map,name,{portals:entries('portals'),spawns:entries('spawns')});
   }
   if(!map.size)throw Error('Empty dimension');modes.set(d,map);
  }
  if(!modes.size)throw Error('Empty world');unique(worlds,w,modes);
 }
 function endpoint(x,kind){
  record(x,kind);const world=id(x.world,'world'),d=dimension(x.dimension),scene=id(x.scene,'scene'),point=id(x[kind],kind);
  const known=worlds.get(world)?.get(d)?.get(scene);
  if(!known?.[kind+'s']?.has(point))throw Error('Unknown '+kind+' '+world+'/'+d+'/'+scene+'/'+point);
  return Object.freeze({world,dimension:d,scene,[kind]:point});
 }
 for(const asset of list(config.assets??[],'assets')){
  const key=id(asset.id,'asset ID'),variants=new Map();
  for(const [d,v] of Object.entries(record(asset.variants,'variants'))){
   dimension(d);record(v,'representation');
   if(typeof v.ref!=='string'||!v.ref.trim()||v.ref.length>512)throw Error('Invalid asset reference');
   if(v.kind!==(d==='3d'?'model':'sprite'))throw Error('Incompatible asset representation');
   variants.set(d,Object.freeze({kind:v.kind,ref:v.ref}));
  }
  if(!variants.size)throw Error('Empty asset');unique(assets,key,variants);
 }
 for(const route of list(config.routes??[],'routes')){
  const key=id(route.id,'route ID'),from=endpoint(route.from,'portal'),to=endpoint(route.to,'spawn');
  const carry=list(route.carry??[],'carry').map(x=>id(x,'portable field'));
  if(new Set(carry).size!==carry.length)throw Error('Duplicate portable field');
  unique(routes,key,Object.freeze({id:key,from,to,carry:Object.freeze(carry)}));
 }
 function resolveAsset(assetId,d){
  dimension(d);const result=assets.get(assetId)?.get(d);
  if(!result)throw Error('Missing representation '+assetId+'/'+d);
  return {...result};
 }
 function planTransition(routeId,state){
  const route=routes.get(routeId);
  if(!route)throw Error('Unknown route '+routeId);
  record(state,'state');const source=endpoint(state.location,'portal');
  if(['world','dimension','scene','portal'].some(k=>source[k]!==route.from[k]))throw Error('Route source mismatch');
  const profile=record(state.portable??{},'portable profile');
  const carried=Object.create(null);
  for(const key of route.carry){
   if(!Object.hasOwn(profile,key))continue;
   const value=profile[key];
   if(!(typeof value==='boolean'||typeof value==='string'&&value.length<=2048||typeof value==='number'&&Number.isFinite(value)))throw Error('Invalid portable field '+key);
   carried[key]=value;
  }
  return {schema:'war.mdf.transition.v1',routeId:route.id,source:{...route.from},destination:{...route.to},portable:Object.fromEntries(Object.entries(carried))};
 }
 return Object.freeze({resolveAsset,planTransition,listRoutes:()=>Array.from(routes.values(),r=>({id:r.id,from:{...r.from},to:{...r.to},carry:[...r.carry]}))});
}
