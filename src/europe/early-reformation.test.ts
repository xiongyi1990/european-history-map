import {describe,it,expect} from 'vitest';
import {reformationStates,reformationCores,reformationAt} from './early-reformation';
import {reformationDetails,reformationPlaces} from './early-reformation-places';
import {partitionAt,partitionRealmAt,partitionStageYears} from './frankish-partitions';
import {partitionAreas,partitionPlaceIds,partitionCityRealmAt} from './frankish-partition-map';
import {historicalDetail,historySources} from './history-details';
import {ancientPlaces} from './model';
describe('1512/1516/1519 independent year-end comparison',()=>{
 it('connects114 cells,180 city cards,9 external city cards and Ravenna without annual interpolation',()=>{
  expect(reformationStates.map(s=>s.year)).toEqual([1512,1516,1519]);expect(reformationCores).toHaveLength(38);expect(reformationCores.flatMap(c=>c.cities)).toHaveLength(60);expect(reformationDetails).toHaveLength(190);expect(reformationPlaces).toHaveLength(1);
  expect(partitionStageYears(1519)).toEqual([1455,1461,1469,1477,1479,1485,1492,1494,1495,1512,1515,1516,1517,1519]);
  for(const y of [1512,1516,1519]){
   expect(Object.keys(reformationAt(y)!.realms)).toHaveLength(38);expect(partitionAreas(y).features).toHaveLength(38);const sources=partitionAt(y)!.sources!;expect(new Set(sources.map(s=>s.url)).size).toBe(sources.length);
   for(const c of reformationCores)for(const p of c.cities){expect(historicalDetail(p.id,y)?.id,p.id+y).toBe(`${p.id}-reformation-${y}`);expect(partitionPlaceIds(y)).toContain(p.id);}
   for(const id of ['aleppo','damascus','cairo']){expect(partitionPlaceIds(y)).toContain(id);expect(partitionCityRealmAt(y,id)).toBeUndefined();expect(historicalDetail(id,y)?.territory.text).toContain('固定着色核心之外');}
   for(const p of partitionAt(y)!.focusPlaces??[])expect(historicalDetail(p.placeId,y)?.from,p.placeId+y).toBe(y);
  }
  for(const y of [1511,1513,1514,1518,1520,1521])expect(partitionAt(y)).toBeUndefined();
  for(const d of reformationDetails){expect(d.from).toBe(d.to);expect(ancientPlaces.filter(p=>p.id===d.placeId),d.placeId).toHaveLength(1);for(const id of d.related)expect(ancientPlaces.some(p=>p.id===id),id).toBe(true);for(const f of [d.polity,d.territory,d.people,d.language,d.nameNote])for(const k of f.sources)expect(historySources[k]?.url,k).toMatch(/^https:/);}
 });
 it('separates1512 cities from French fortresses and later Medici ducal titles',()=>{
  expect(historicalDetail('milan',1512)?.polity.text).toContain('12月29日');expect(historicalDetail('milan',1512)?.polity.text).toContain('法国据守');expect(historicalDetail('genoa',1512)?.polity.text).toContain('灯塔堡仍法国');expect(historicalDetail('milan',1516)?.polity.text).toContain('法国');expect(historicalDetail('genoa',1519)?.polity.text).toContain('法国统属');
  expect(partitionRealmAt(1512,'milan-late')?.color).not.toBe(partitionRealmAt(1512,'west-francia')?.color);expect(partitionRealmAt(1516,'milan-late')?.color).toBe(partitionRealmAt(1516,'west-francia')?.color);
  expect(historicalDetail('pisa',1512)?.polity.text).toContain('1509');expect(partitionCityRealmAt(1519,'pisa')).toBeUndefined();expect(historicalDetail('florence',1519)?.polity.text).toContain('朱利奥');expect(historicalDetail('florence',1516)?.polity.text).toContain('不是佛罗伦萨');
  expect(historicalDetail('ravenna',1512)?.polity.text).toContain('战术获胜');expect(historicalDetail('ravenna',1512)?.territory.text).toContain('1557');
 });
 it('keeps the mother/son title and elected status apart from later coronations',()=>{
  expect(partitionRealmAt(1512,'castile-crown')?.ruler).toContain('斐迪南摄政');expect(partitionRealmAt(1516,'castile-crown')?.ruler).toContain('西斯内罗斯');expect(partitionRealmAt(1516,'aragon-crown')?.status).toContain('不套用');
  expect(historicalDetail('naples',1516)?.polity.text).toContain('母子双名');expect(historicalDetail('palermo',1519)?.polity.text).toContain('共同王号');expect(historicalDetail('pamplona',1516)?.polity.text).toContain('卡特琳娜尚在');
  expect(historicalDetail('frankfurt',1519)?.polity.text).toContain('1520');expect(partitionRealmAt(1519,'east-francia')?.status).toContain('尚未举行');expect(partitionRealmAt(1519,'burgundy-duchy')?.ruler).toContain('法国');
 });
 it('does not backdate Swedish conquest, Habsburg Hungary or the Egyptian conquest',()=>{
  expect(partitionRealmAt(1512,'denmark-late')?.ruler).toBe('汉斯，丹麦国王');expect(partitionRealmAt(1512,'norway-late')?.status).toContain('副王');expect(partitionRealmAt(1519,'sweden-late')?.ruler).toContain('摄政');expect(partitionRealmAt(1519,'hungary')?.status).toContain('不等于1519已并入');
  expect(historicalDetail('aleppo',1516)?.polity.text).toContain('奥斯曼');expect(historicalDetail('damascus',1516)?.polity.text).toContain('奥斯曼');expect(historicalDetail('cairo',1516)?.polity.text).toContain('仍为马穆鲁克');expect(historicalDetail('cairo',1519)?.polity.text).toContain('奥斯曼');expect(historicalDetail('aleppo',1516)?.territory.text).toContain('38公里');expect(historicalDetail('cairo',1516)?.territory.text).toContain('阿勒颇和大马士革以南');for(const id of ['aleppo','damascus'])expect(ancientPlaces.find(p=>p.id===id)!.coords[1]).toBeGreaterThan(ancientPlaces.find(p=>p.id==='cairo')!.coords[1]);
  expect(historicalDetail('belgrade',1519)?.polity.text).toContain('匈牙利');expect(historicalDetail('jajce',1519)?.polity.text).toContain('匈牙利');expect(historicalDetail('bobovac',1519)?.polity.text).toContain('1519和约');expect(historicalDetail('suceava',1519)?.polity.text).toContain('精确组成');expect(historicalDetail('chilia',1519)?.polity.text).toContain('奥斯曼');
 });
 it('keeps dated social evidence distinct from populations and later years',()=>{
  expect(historicalDetail('venice',1516)?.people.text).toContain('本年');expect(historicalDetail('venice',1519)?.people.text).toContain('回看1516');expect(historicalDetail('krusevac',1516)?.people.text).toContain('spahi');expect(historicalDetail('tarnovo',1519)?.people.text).toContain('回看1516');expect(historicalDetail('tarnovo',1516)?.people.text).toContain('不同记录单位');
  expect(historicalDetail('stockholm',1512)?.people.text).toContain('钱币');expect(historicalDetail('stockholm',1519)?.language.text).toContain('1517');expect(historicalDetail('uppsala',1516)?.people.text).toContain('不等于1515立即');expect(historicalDetail('moscow',1519)?.language.text).toContain('1497');
 });
});
