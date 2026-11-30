import {describe,it,expect} from 'vitest';
import cores from './early-modern-cores.json';
import {earlyModernFrames,earlyModernYears} from './early-modern';
import {earlyModernPlaces,earlyModernDetails} from './early-modern-places';
import {partitionAt,partitionRealmAt,partitionStageYears} from './frankish-partitions';
import {partitionAreas,partitionPlaceIds,partitionCityRealmAt,partitionLabels} from './frankish-partition-map';
import {ancientPlaces} from './model';
import {historicalDetail,historySources} from './history-details';

describe('1455-1517 independently dated Western and Italian reading frames',()=>{
 it('connects nine exact moments, 30 cores and every dated city without interpolating gaps',()=>{
  expect(earlyModernYears).toEqual([1455,1461,1469,1477,1485,1492,1494,1515,1517]);
  expect(partitionStageYears(1517)).toEqual([...earlyModernYears,1479,1495,1512,1516,1519].sort((a,b)=>a-b));expect(partitionStageYears(1453)).toHaveLength(27);
  expect(cores).toHaveLength(21);expect(earlyModernDetails).toHaveLength(221);expect(earlyModernPlaces).toHaveLength(6);
  for(const f of earlyModernFrames){expect(partitionAreas(f.year).features).toHaveLength(38);expect(f.eventDate).toContain('年末');expect(f.note).toContain('不能当作完整欧洲疆界');
   for(const id of partitionPlaceIds(f.year))expect(ancientPlaces.filter(p=>p.id===id),id).toHaveLength(1);
   for(const p of f.focusPlaces??[])expect(historicalDetail(p.placeId,f.year)?.from,p.placeId+f.year).toBe(f.year);
   for(const c of cores)for(const p of c.cities)expect(historicalDetail(p.id,f.year)?.id).toBe(`${p.id}-early-modern-${f.year}`);
   for(const rel of f.relationships??[])for(const id of rel.realmIds)expect(partitionRealmAt(f.year,id)).toBeDefined();
  }
  for(const y of [1454,1460,1478,1518]){expect(partitionAt(y)).toBeUndefined();expect(partitionAreas(y).features).toHaveLength(0);}
  for(const d of earlyModernDetails){for(const id of d.related)expect(ancientPlaces.some(p=>p.id===id),id).toBe(true);for(const key of [d.polity,d.territory,d.people,d.language,d.nameNote].flatMap(f=>f.sources))expect(historySources[key]?.url,key).toMatch(/^https:/);}
 });
 it('does not promote a protector, a marriage, an imperial king or a later election into an emperor',()=>{
  expect(partitionRealmAt(1455,'england')?.ruler).toContain('亨利六世');expect(partitionRealmAt(1455,'england')?.status).toContain('从未成为英王');
  expect(partitionRealmAt(1469,'castile-crown')?.ruler).toContain('恩里克四世');expect(partitionRealmAt(1469,'aragon-crown')?.ruler).toBe('胡安二世');expect(historicalDetail('valladolid',1469)?.polity.text).toContain('婚姻不是');
  expect(partitionRealmAt(1477,'portugal-late')?.ruler).toContain('复位');expect(partitionRealmAt(1494,'east-francia')?.ruler).toContain('尚非皇帝');
  expect(partitionRealmAt(1517,'east-francia')?.ruler).toContain('马克西米连');expect(partitionRealmAt(1517,'castile-crown')?.ruler).toContain('胡安娜');expect(partitionRealmAt(1517,'castile-crown')?.status).toContain('1518');
  expect(partitionLabels(1517).find(l=>l.id==='partition:east-francia')?.name).toBe('帝国诸侯与城市');
 });
 it('splits Dijon control, low-country institutions and post-conquest Granada and Navarre',()=>{
  expect(partitionRealmAt(1477,'burgundy-duchy')?.ruler).toContain('法国');expect(partitionRealmAt(1477,'flanders')?.ruler).toContain('玛丽');
  expect(partitionRealmAt(1485,'flanders')?.status).toContain('冲突并未消失');expect(partitionRealmAt(1492,'flanders')?.ruler).toContain('亲政前');expect(partitionRealmAt(1494,'flanders')?.ruler).toContain('认可亲政');
  expect(partitionRealmAt(1485,'granada-late')?.ruler).toContain('竞争');expect(historicalDetail('granada',1485)?.polity.text).toContain('城');expect(partitionRealmAt(1492,'granada-late')?.ruler).toContain('卡斯蒂利亚');
  expect(partitionRealmAt(1515,'navarre-late')?.status).toContain('1512占领、1513法制宣誓、1515');expect(partitionRealmAt(1517,'navarre-late')?.status).toContain('亨利二世');
  expect(historicalDetail('the-hague',1477)?.language.text).toContain('行政文书规定');expect(historicalDetail('lisbon',1492)?.people.text).not.toContain('1496年12月5日');
 });
 it('keeps Milan law and government, republican office and the two Sicilies distinct',()=>{
  expect(partitionRealmAt(1469,'sicily')?.ruler).toContain('1468');expect(partitionRealmAt(1469,'aragon-crown')?.ruler).toBe('胡安二世');
  expect(partitionRealmAt(1477,'milan-late')?.ruler).toContain('博娜');expect(partitionRealmAt(1492,'milan-late')?.ruler).toContain('法定公爵');expect(partitionRealmAt(1494,'milan-late')?.ruler).toContain('卢多维科');expect(partitionRealmAt(1515,'milan-late')?.status).toContain('10月4日');
  expect(partitionRealmAt(1494,'south-italy')?.ruler).toBe('阿方索二世');expect(partitionRealmAt(1494,'florence-late')?.status).toContain('萨伏纳罗拉');expect(partitionRealmAt(1517,'florence-late')?.status).toContain('不是佛罗伦萨公爵');
  expect(historicalDetail('genoa',1517)?.people.text).toContain('未获法国公民权');expect(historicalDetail('palermo',1517)?.polity.text).toContain('共同王号');expect(historicalDetail('rome',1517)?.polity.text).toContain('利奥十世');
  expect(partitionCityRealmAt(1517,'rome')).toBeUndefined();expect(partitionCityRealmAt(1517,'wittenberg')).toBeUndefined();expect(historicalDetail('wittenberg',1517)?.territory.text).toContain('块外比较');expect(partitionCityRealmAt(1515,'melegnano')).toBeUndefined();expect(partitionCityRealmAt(1517,'milan')?.id).toBe('milan-late');
 });
 it('separates battle regions, modern memorials and disputed 1517 door-posting from political borders',()=>{
  expect(historicalDetail('bosworth',1485)?.polity.text).toContain('22日');expect(historicalDetail('bosworth',1485)?.territory.text).toContain('游客中心');
  expect(historicalDetail('nancy',1477)?.people.text).toContain('1497');expect(historicalDetail('melegnano',1515)?.polity.text).toContain('1516');
  expect(historicalDetail('wittenberg',1517)?.polity.text).toContain('史料解释仍有争论');expect(historicalDetail('london',1477)?.language.text).toContain('1477');
 });
});
