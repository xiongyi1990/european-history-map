import {describe,it,expect} from 'vitest';
import cores from './early-modern-balkans-cores.json';
import {earlyModernYears} from './early-modern';
import {balkanState,balkanComparisonIds} from './early-modern-balkans';
import {earlyModernBalkanDetails,earlyModernBalkanMoments} from './early-modern-balkans-places';
import {partitionAt,partitionRealmAt} from './frankish-partitions';
import {partitionAreas,partitionCityRealmAt,partitionPlaceIds,partitionLabels} from './frankish-partition-map';
import {historicalDetail,historySources} from './history-details';
import {ancientPlaces} from './model';
describe('1455-1517 Balkan regional and coastal context',()=>{
 it('adds eight cores and nineteen dated city anchors while keeping local event years separate from Europe frames',()=>{
  expect(cores).toHaveLength(8);expect(cores.flatMap(c=>c.cities)).toHaveLength(19);expect(earlyModernBalkanDetails).toHaveLength(171);expect(earlyModernBalkanMoments).toHaveLength(8);
  for(const y of earlyModernYears){expect(Object.keys(balkanState(y)!.realms)).toHaveLength(8);expect(partitionAt(y)?.realms).toHaveLength(38);expect(partitionAreas(y).features).toHaveLength(38);
   for(const c of cores)for(const p of c.cities){expect(historicalDetail(p.id,y)?.id).toBe(`${p.id}-early-modern-balkan-${y}`);expect(partitionPlaceIds(y)).toContain(p.id);}
  }
  for(const d of [...earlyModernBalkanDetails,...earlyModernBalkanMoments]){expect(ancientPlaces.filter(p=>p.id===d.placeId)).toHaveLength(1);for(const id of d.related)expect(ancientPlaces.some(p=>p.id===id),id).toBe(true);for(const f of [d.polity,d.territory,d.people,d.language,d.nameNote])for(const k of f.sources)expect(historySources[k]?.url,k).toMatch(/^https:/);}
  for(const y of [1456,1460,1463,1478,1479,1500,1501])expect(partitionAt(y)).toBeUndefined();
 });
 it('does not annex three distinct Serbian cities together in1455 or confuse1456 siege with1521 conquest',()=>{
  expect(historicalDetail('smederevo',1455)?.polity.text).toContain('久拉吉');expect(historicalDetail('krusevac',1455)?.polity.text).toContain('1454—1455');
  expect(historicalDetail('smederevo',1461)?.polity.text).toContain('1459—1683');expect(historicalDetail('belgrade',1517)?.polity.text).toContain('匈牙利');
  expect(historicalDetail('belgrade',1456)?.polity.text).toContain('本年不是奥斯曼');expect(partitionRealmAt(1455,'serbia-late')?.color).not.toBe(partitionRealmAt(1455,'straits')?.color);
 });
 it('keeps post1463 Bosnia a mixed context with Hungarian Jajce and Ottoman Bobovac',()=>{
  expect(partitionRealmAt(1461,'bosnia-late')?.status).toContain('1462');
  for(const y of earlyModernYears.filter(y=>y>=1469)){expect(historicalDetail('bobovac',y)?.polity.text).toContain('奥斯曼');expect(historicalDetail('jajce',y)?.polity.text).toContain('匈牙利边防');expect(partitionRealmAt(y,'bosnia-late')?.color).not.toBe(partitionRealmAt(y,'straits')?.color);}
  expect(historicalDetail('bobovac',1463)?.polity.text).toContain('20/21日差异');expect(partitionLabels(1517).find(l=>l.id==='partition:bosnia-late')?.name).toContain('两方据点');
 });
 it('separates the Morea interior from a Venetian port and Kruja1466 from later coastal handovers',()=>{
  expect(historicalDetail('mystras',1455)?.polity.text).toContain('德米特里奥斯');expect(historicalDetail('mystras',1461)?.polity.text).toContain('1460');expect(historicalDetail('acorinth',1461)?.polity.text).toContain('1458');
  expect(historicalDetail('methoni',1494)?.polity.text).toContain('威尼斯');expect(historicalDetail('methoni',1515)?.polity.text).toContain('1500失守');
  expect(historicalDetail('kruja',1461)?.polity.text).toContain('那不勒斯');expect(historicalDetail('kruja',1469)?.polity.text).toContain('1466');expect(historicalDetail('kruja',1477)?.polity.text).toContain('不能提前');
  expect(historicalDetail('shkoder',1479)?.polity.text).toContain('1479年1月');expect(historicalDetail('durres',1494)?.polity.text).toContain('威尼斯');expect(historicalDetail('durres',1515)?.polity.text).toContain('1501');expect(historicalDetail('lezhe',1485)?.polity.text).toContain('莱什岛1506');
 });
 it('distinguishes1477 succession,1485 homage,1517 minority and the lost ports',()=>{
  expect(partitionRealmAt(1455,'wallachia-late')?.status).not.toContain('1456决定');expect(partitionRealmAt(1477,'wallachia-late')?.ruler).toContain('年轻者');expect(partitionRealmAt(1477,'wallachia-late')?.status).toContain('1478年1月9日');
  expect(partitionRealmAt(1494,'wallachia-late')?.ruler).toContain('修士');expect(partitionRealmAt(1515,'wallachia-late')?.status).toContain('尚在后来');expect(historicalDetail('curtea-de-arges',1517)?.people.text).toContain('本年完成');
  expect(partitionRealmAt(1485,'moldavia-late')?.status).toContain('不是波兰兼并');expect(partitionRealmAt(1515,'moldavia-late')?.ruler).toBe('博格丹三世');expect(partitionRealmAt(1517,'moldavia-late')?.status).toContain('未成年');
  expect(historicalDetail('chilia',1455)?.polity.text).toContain('待核');expect(historicalDetail('chilia',1461)?.polity.text).toContain('不能');expect(historicalDetail('cetatea-alba',1455)?.polity.text).toContain('6月7日');expect(historicalDetail('chilia',1477)?.polity.text).toContain('1465取得');expect(historicalDetail('chilia',1485)?.polity.text).toContain('7月');expect(historicalDetail('cetatea-alba',1485)?.polity.text).toContain('8月');
 });
 it('keeps dated tax, church and writing evidence distinct from annual language or racial maps',()=>{
  expect(historicalDetail('vidin',1455)?.people.text).toContain('1455税册');expect(historicalDetail('tarnovo',1477)?.people.text).toContain('尚未');expect(historicalDetail('tarnovo',1485)?.people.text).toContain('1479税册');expect(historicalDetail('tarnovo',1517)?.people.text).toContain('1516');
  expect(historicalDetail('kruja',1461)?.language.text).toContain('后来');expect(historicalDetail('kruja',1469)?.language.text).toContain('1462');expect(historicalDetail('targoviste',1461)?.language.text).toContain('定年为区间');expect(historicalDetail('targoviste',1469)?.language.text).toContain('斯拉夫语');
  for(const y of earlyModernYears)for(const id of balkanComparisonIds){expect(partitionCityRealmAt(y,id)).toBeUndefined();expect(historicalDetail(id,y)?.territory.text).toContain('固定着色核心之外');}
 });
});
