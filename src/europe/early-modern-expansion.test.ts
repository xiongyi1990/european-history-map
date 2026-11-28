import {describe,it,expect} from 'vitest';
import cores from './early-modern-expansion-cores.json';
import {earlyModernYears} from './early-modern';
import {earlyModernExpansionDetails} from './early-modern-expansion-places';
import {expansionComparisonIds,expansionState} from './early-modern-expansion';
import {partitionAt,partitionRealmAt} from './frankish-partitions';
import {partitionAreas,partitionPlaceIds,partitionCityRealmAt,partitionLabels} from './frankish-partition-map';
import {ancientPlaces} from './model';
import {historicalDetail,historySources} from './history-details';
import progress from './atlas-progress-summary.json';
describe('1455-1517 northern, central and eastern expansion',()=>{
 it('joins nine independent political matrices and144 exact city records without new fabricated world years',()=>{
  expect(cores).toHaveLength(9);expect(cores.flatMap(c=>c.cities)).toHaveLength(16);expect(earlyModernExpansionDetails).toHaveLength(144);
  for(const y of earlyModernYears){expect(Object.keys(expansionState(y)!.realms)).toHaveLength(9);expect(partitionAt(y)?.realms).toHaveLength(38);expect(partitionAreas(y).features).toHaveLength(38);
   for(const p of partitionAt(y)!.focusPlaces??[])expect(historicalDetail(p.placeId,y)?.from,p.placeId+y).toBe(y);
   for(const c of cores)for(const p of c.cities){expect(historicalDetail(p.id,y)?.id).toBe(`${p.id}-early-modern-expansion-${y}`);expect(partitionPlaceIds(y)).toContain(p.id);}
  }
  expect(partitionAt(1478)).toBeUndefined();expect(partitionAt(1480)).toBeUndefined();expect(partitionAt(1497)).toBeUndefined();
  for(const d of earlyModernExpansionDetails){expect(ancientPlaces.filter(p=>p.id===d.placeId)).toHaveLength(1);for(const id of d.related)expect(ancientPlaces.some(p=>p.id===id),id).toBe(true);for(const f of [d.polity,d.territory,d.people,d.language,d.nameNote])for(const key of f.sources)expect(historySources[key]?.url,key).toMatch(/^https:/);}
  expect(progress.unresolvedReferenceIssues).toBe(0);expect(progress.allReviewed).toBe(false);
 });
 it('distinguishes Nordic royal unions, two Sture regencies and date-specific university/printing evidence',()=>{
  expect(partitionRealmAt(1461,'sweden-late')?.ruler).toContain('克里斯蒂安');expect(partitionRealmAt(1469,'sweden-late')?.ruler).toContain('卡尔八世');
  expect(partitionRealmAt(1485,'sweden-late')?.ruler).toContain('老斯滕');expect(partitionRealmAt(1517,'sweden-late')?.ruler).toContain('小斯滕');expect(partitionRealmAt(1517,'sweden-late')?.ruler).not.toContain('国王');
  expect(partitionRealmAt(1494,'denmark-late')?.ruler).toBe('汉斯（约翰）');expect(partitionRealmAt(1515,'norway-late')?.ruler).toBe('克里斯蒂安二世');
  expect(historicalDetail('copenhagen',1477)?.people.text).toContain('尚未');expect(historicalDetail('copenhagen',1494)?.language.sources).not.toContain('emNorthPrint1495');expect(historicalDetail('copenhagen',1515)?.language.text).toContain('1495');
  expect(historicalDetail('uppsala',1477)?.people.text).toContain('Strängnäs');expect(historicalDetail('uppsala',1517)?.people.text).toContain('衰落');expect(historicalDetail('stockholm',1485)?.language.text).toContain('原文为拉丁语');
  expect(historicalDetail('stockholm',1517)?.polity.text).toContain('11月23日');expect(historicalDetail('oslo',1515)?.polity.text).toContain('1514');
 });
 it('separates the1492 Polish/Lithuanian succession and one ruler with two central-European names',()=>{
  expect(partitionRealmAt(1485,'poland')?.ruler).toBe('卡齐米日四世');expect(partitionRealmAt(1492,'poland')?.ruler).toContain('阿尔布雷希特');expect(partitionRealmAt(1492,'lithuania')?.ruler).toBe('大公亚历山大');
  expect(partitionRealmAt(1515,'lithuania')?.ruler).toContain('兼波兰西吉斯蒙德一世');expect(historicalDetail('vilnius',1494)?.polity.text).toContain('1495');
  expect(partitionRealmAt(1455,'bohemia')?.ruler).toContain('匈牙利拉斯洛五世');expect(partitionRealmAt(1469,'bohemia')?.status).toContain('布拉格仍在伊日');
  expect(partitionRealmAt(1515,'hungary')?.status).toContain('不证明哈布斯堡');expect(partitionRealmAt(1517,'hungary')?.status).toContain('不等于被等级接受');
  expect(historicalDetail('buda',1455)?.polity.text).toContain('前总督');expect(historicalDetail('buda',1455)?.language.sources).toContain('emCentralHunyadi');
 });
 it('uses legal/documentary identities without converting texts or seats into ethnic percentages',()=>{
  expect(historicalDetail('buda',1494)?.people.text).toContain('不是本年人口各半');expect(historicalDetail('prague',1494)?.language.text).toContain('1500以后变化尚未发生');
  expect(historicalDetail('prague',1517)?.people.sources).toContain('emCentralWenceslaus');expect(historicalDetail('krakow',1492)?.language.text).toContain('1491');
  expect(historicalDetail('vilnius',1517)?.language.text).toContain('格但斯克印刷');expect(historicalDetail('vilnius',1469)?.language.text).toContain('不能当作1468法典原文语言');
 });
 it('retains the two Moscow co-ruler distinctions and avoids backdating1497 law',()=>{
  expect(partitionRealmAt(1461,'moscow-rus')?.ruler).toContain('瓦西里二世');expect(partitionRealmAt(1455,'moscow-rus')?.ruler).toContain('伊凡已');expect(partitionRealmAt(1477,'moscow-rus')?.ruler).toContain('年轻者');expect(partitionRealmAt(1492,'moscow-rus')?.ruler).toBe('伊凡三世');
  expect(historicalDetail('moscow',1477)?.people.text).toContain('正在建造');expect(historicalDetail('moscow',1485)?.people.text).toContain('不能据建筑');expect(historicalDetail('moscow',1494)?.language.sources).not.toContain('emEastSudebnik');expect(historicalDetail('moscow',1515)?.language.sources).toContain('emEastSudebnik');
  expect(partitionRealmAt(1517,'moscow-rus')?.ruler).toBe('瓦西里三世');
 });
 it('shows outside-core cities before and after their own institutional changes',()=>{
  expect(historicalDetail('novgorod',1477)?.polity.text).toContain('1478年1月');expect(historicalDetail('novgorod',1485)?.polity.text).toContain('维彻已废');expect(historicalDetail('novgorod',1494)?.polity.text).toContain('关闭汉萨');expect(historicalDetail('novgorod',1515)?.polity.text).not.toContain('本年关闭');
  expect(historicalDetail('tver',1485)?.polity.text).toContain('保留分封');expect(historicalDetail('tver',1494)?.polity.text).toContain('1497以后');expect(historicalDetail('pskov',1494)?.polity.text).toContain('地方机构仍在');expect(historicalDetail('pskov',1515)?.polity.text).toContain('1510');
  for(const y of earlyModernYears)for(const id of expansionComparisonIds){expect(partitionCityRealmAt(y,id)).toBeUndefined();expect(historicalDetail(id,y)?.territory.text).toContain('固定着色核心之外');}
 });
 it('shows the Ottoman straits after1453 without annexing every eastern-Roman successor or replacing local community evidence',()=>{
  expect(partitionRealmAt(1455,'straits')?.ruler).toContain('穆罕默德二世');expect(partitionRealmAt(1455,'straits')?.status).toContain('摩里亚与特拉布宗仍有');expect(partitionRealmAt(1485,'straits')?.ruler).toContain('巴耶济德');expect(partitionRealmAt(1517,'straits')?.ruler).toContain('塞利姆');
  expect(historicalDetail('byzantium',1455)?.people.text).toContain('奥斯曼臣民');expect(historicalDetail('byzantium',1517)?.language.text).toContain('不把所有传本');expect(historicalDetail('bursa',1517)?.people.text).toContain('不能移成本城');
  expect(partitionRealmAt(1517,'straits')?.status).toContain('缺乏历史依据');expect(partitionLabels(1517).find(l=>l.id==='partition:straits')?.name).toBe('奥斯曼：海峡核心');
 });
});
