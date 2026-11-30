import {describe,it,expect} from 'vitest';
import {keyYearStates,keyYearCores,keyYearAt} from './early-modern-key-years';
import {keyYearDetails,keyYearPlaces} from './early-modern-key-places';
import {partitionAt,partitionRealmAt,partitionStageYears} from './frankish-partitions';
import {partitionAreas,partitionPlaceIds,partitionCityRealmAt} from './frankish-partition-map';
import {historicalDetail,historySources,detailHistory} from './history-details';
import {ancientPlaces} from './model';
describe('independently verified1479 and1495',()=>{
 it('connects both38-cell matrices,120 city records and one battle without inventing adjacent years',()=>{
  expect(keyYearStates.map(s=>s.year)).toEqual([1479,1495]);expect(keyYearCores).toHaveLength(38);expect(keyYearCores.flatMap(c=>c.cities)).toHaveLength(60);expect(keyYearDetails).toHaveLength(121);expect(keyYearPlaces).toHaveLength(1);
  expect(partitionStageYears(1495)).toEqual([1455,1461,1469,1477,1479,1485,1492,1494,1495,1512,1515,1516,1517,1519]);
  for(const y of [1479,1495]){expect(Object.keys(keyYearAt(y)!.realms)).toHaveLength(38);expect(partitionAt(y)?.realms).toHaveLength(38);expect(partitionAreas(y).features).toHaveLength(38);const sources=partitionAt(y)!.sources!;expect(new Set(sources.map(s=>s.url)).size).toBe(sources.length);
   for(const c of keyYearCores)for(const p of c.cities){expect(historicalDetail(p.id,y)?.id,p.id+y).toBe(`${p.id}-key-year-${y}`);expect(partitionPlaceIds(y)).toContain(p.id);}
   for(const p of partitionAt(y)!.focusPlaces??[])expect(historicalDetail(p.placeId,y)?.from,p.placeId+y).toBe(y);
  }
  for(const y of [1478,1480,1496,1513,1514,1518,1520])expect(partitionAt(y)).toBeUndefined();
  for(const d of keyYearDetails){expect(ancientPlaces.filter(p=>p.id===d.placeId)).toHaveLength(1);for(const id of d.related)expect(ancientPlaces.some(p=>p.id===id),id).toBe(true);for(const f of [d.polity,d.territory,d.people,d.language,d.nameNote])for(const k of f.sources)expect(historySources[k]?.url,k).toMatch(/^https:/);}
  expect(detailHistory('shkoder').filter(d=>d.from===1479&&d.to===1479)).toHaveLength(1);
 });
 it('dates Iberian inheritance, ratification and the new Portuguese king independently',()=>{
  expect(partitionRealmAt(1479,'aragon-crown')?.ruler).toBe('斐迪南二世');expect(partitionRealmAt(1479,'portugal-late')?.ruler).toBe('阿丰索五世');expect(partitionRealmAt(1479,'castile-crown')?.status).toContain('1480批准');
  expect(partitionRealmAt(1479,'navarre-late')?.ruler).toContain('玛格达莱娜');expect(partitionRealmAt(1479,'navarre-late')?.status).toContain('1481才加冕');
  expect(partitionRealmAt(1495,'portugal-late')?.ruler).toBe('曼努埃尔一世');expect(partitionRealmAt(1495,'portugal-late')?.status).toContain('1496');expect(partitionRealmAt(1495,'navarre-late')?.ruler).toContain('胡安三世');
  expect(partitionRealmAt(1479,'granada-late')?.ruler).toContain('穆莱·哈桑');expect(partitionRealmAt(1495,'granada-late')?.status).toContain('已非独立');
 });
 it('keeps1495 Naples a city/fortress transition and Pisa outside Florence control',()=>{
  expect(partitionRealmAt(1479,'milan-late')?.ruler).toContain('博娜');expect(partitionRealmAt(1479,'milan-late')?.status).toContain('1480才');expect(partitionRealmAt(1495,'milan-late')?.status).toContain('10月9日');
  expect(partitionRealmAt(1479,'genoa-late')?.ruler).toContain('巴蒂斯塔');expect(partitionRealmAt(1495,'genoa-late')?.ruler).toContain('阿多尔诺');
  expect(historicalDetail('naples',1495)?.polity.text).toContain('卵堡仍由法军');expect(historicalDetail('naples',1495)?.polity.text).toContain('12月8日');expect(partitionRealmAt(1495,'south-italy')?.color).not.toBe(partitionRealmAt(1495,'west-francia')?.color);
  expect(historicalDetail('pisa',1479)?.polity.text).toContain('佛罗伦萨控制');expect(historicalDetail('pisa',1495)?.polity.text).toContain('保卫独立');expect(partitionCityRealmAt(1495,'pisa')).toBeUndefined();expect(historicalDetail('pisa',1495)?.territory.text).toContain('固定着色核心之外');
  expect(historicalDetail('fornovo-taro',1495)?.polity.text).toContain('继续撤退');expect(historicalDetail('fornovo-taro',1495)?.territory.text).toContain('旅游元数据');
 });
 it('does not backdate imperial titles,1497 Swedish accession or1498 Moscow coronation',()=>{
  expect(partitionRealmAt(1479,'east-francia')?.ruler).toContain('腓特烈三世');expect(partitionRealmAt(1495,'east-francia')?.ruler).toContain('尚非皇帝');
  expect(historicalDetail('wittenberg',1479)?.polity.text).toContain('恩斯特');expect(historicalDetail('wittenberg',1495)?.polity.text).toContain('1486继位');
  expect(partitionRealmAt(1495,'sweden-late')?.ruler).toContain('摄政');expect(partitionRealmAt(1495,'sweden-late')?.status).toContain('1497');expect(partitionRealmAt(1479,'bohemia')?.status).toContain('布拉格仍由弗拉迪斯拉夫');
  expect(partitionRealmAt(1495,'lithuania')?.status).toContain('1501');expect(partitionRealmAt(1479,'moscow-rus')?.ruler).toContain('共治');expect(partitionRealmAt(1495,'moscow-rus')?.status).toContain('1498');
  expect(historicalDetail('tver',1479)?.polity.text).toContain('1485征服尚未');expect(historicalDetail('tver',1495)?.polity.text).toContain('1497后');expect(historicalDetail('novgorod',1495)?.polity.text).toContain('1494已关闭');expect(historicalDetail('pskov',1495)?.polity.text).toContain('1510');
 });
 it('joins Balkan handovers without annexing ports or hiding the Wallachian1495 succession',()=>{
  expect(historicalDetail('shkoder',1479)?.polity.text).toContain('1479年1月');expect(historicalDetail('durres',1495)?.polity.text).toContain('威尼斯');expect(historicalDetail('methoni',1495)?.polity.text).toContain('1500');
  expect(historicalDetail('chilia',1479)?.polity.text).toContain('本年在北岸修新堡');expect(historicalDetail('chilia',1495)?.polity.text).toContain('奥斯曼港堡');expect(partitionRealmAt(1479,'moldavia-late')?.parts.join()).toContain('尚未发生');
  expect(partitionRealmAt(1495,'wallachia-late')?.ruler).toContain('拉杜四世');expect(partitionRealmAt(1495,'wallachia-late')?.status).toContain('此前拉杜已参与共治');
  for(const y of [1479,1495]){expect(historicalDetail('jajce',y)?.polity.text).toContain('匈牙利');expect(historicalDetail('bobovac',y)?.polity.text).toContain('奥斯曼');expect(partitionCityRealmAt(y,'belgrade')).toBeUndefined();}
 });
 it('keeps institutional, commercial and printing evidence tied to its actual date and location',()=>{
  expect(historicalDetail('copenhagen',1479)?.people.text).toContain('6月1日');expect(historicalDetail('copenhagen',1495)?.language.text).toContain('本年丹麦语');expect(historicalDetail('bergen',1479)?.people.text).toContain('1478已经返回');
  expect(historicalDetail('london',1479)?.language.text).toContain('拉丁原著经法文');expect(historicalDetail('london',1495)?.people.text).toContain('1491已去世');
  expect(historicalDetail('florence',1495)?.people.text).toContain('而非城市人口总数');expect(historicalDetail('frankfurt',1495)?.language.text).toContain('早期新高地德语');
  expect(historicalDetail('tarnovo',1479)?.people.text).toContain('本年税册');expect(historicalDetail('tarnovo',1495)?.people.text).toContain('回看');expect(historicalDetail('moscow',1479)?.people.text).toContain('本年8月12日');expect(historicalDetail('hadrianople',1479)?.people.sources).not.toContain('emEastMehmed');
 });
});
