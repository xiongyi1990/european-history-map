import {describe,it,expect} from 'vitest';
import {bronzePlaces,historicalDetails,historicalDetail,detailsAt,detailHistory,historySources,alignmentAt} from './history-details';
import {ancientPlaces,placeContext} from './model';

describe('historical facts stay attached to their evidence period',()=>{
 it('distinguishes Knossos Linear A from the later Linear B evidence',()=>{
  expect(historicalDetail('knossos',-1500)?.language.text).toContain('线形文字 A');
  expect(historicalDetail('knossos',-1350)?.language.text).toContain('线形文字 B');
  expect(historicalDetail('knossos',-1425)).toBeUndefined();
  expect(placeContext('knossos',100)).toBeUndefined();
  expect(detailHistory('knossos')).toHaveLength(2);
 });
 it('does not backdate the mature Mycenaean palace language record',()=>{
  expect(historicalDetail('mycenae',-1500)?.kind).toBe('早期中心');
  expect(historicalDetail('mycenae',-1500)?.language.text).toContain('不能');
  expect(historicalDetail('mycenae',-1300)?.kind).toBe('宫殿中心');
  expect(historicalDetail('tiryns',-1500)).toBeUndefined();
 });
 it('does not turn an opening-war alliance into a permanent possession',()=>{
  expect(historicalDetail('plataea',-431)?.polity.text).toContain('盟友');
  expect(historicalDetail('plataea',-430)).toBeUndefined();
  expect(alignmentAt('plataea',-431)?.label).toBe('雅典一方');
  expect(alignmentAt('plataea',-430)).toBeUndefined();
  expect(historicalDetail('naupactus',-431)?.people.text).toContain('美塞尼亚人');
  expect(historicalDetail('sparta',-431)?.people.text).toContain('较晚背景');
 });
 it('lets a year card refine its longer period record and keeps the place-specific course pages',()=>{
  expect(historicalDetail('avignon',1360)?.id).toBe('avignon-transition-1360');expect(historicalDetail('avignon',1361)?.id).toBe('avignon-papal');
  expect(historicalDetail('granada',1485)?.id).toBe('granada-early-modern-1485');expect(historicalDetail('granada',1483)?.period).toContain('1482—1491');
  expect(historicalDetail('granada',1492)?.reading?.[0]).toMatchObject({chapter:233});expect(historicalDetail('wittenberg',1517)?.reading?.[0]).toMatchObject({chapter:209});
  expect(historicalDetail('byzantium',1453)?.reading?.map(r=>r.chapter)).toEqual([122,206]);
  expect(historicalDetail('granada',1492)?.readingNote??'').not.toMatch(/209|212/);expect(historicalDetail('wittenberg',1517)?.reading?.[0].note).toMatch(/^第1811页：.*维滕贝格/);
  expect(historicalDetail('granada',1483)?.period).toContain('1482—1484');expect(historicalDetail('granada',1490)?.period).toContain('1486—1491');
 });
 it('has no duplicate periods, dangling sources, or related-place IDs',()=>{
  const places=new Set(ancientPlaces.map(p=>p.id));
  expect(new Set(historicalDetails.map(d=>d.id)).size).toBe(historicalDetails.length);
  for(const d of historicalDetails){
   expect(places.has(d.placeId),d.id).toBe(true);expect(d.from).toBeLessThanOrEqual(d.to);
   for(const other of historicalDetails.filter(v=>v!==d&&v.placeId===d.placeId)){const apart=d.to<other.from||other.to<d.from,same=d.from===other.from&&d.to===other.to,nested=(d.from>=other.from&&d.to<=other.to)||(other.from>=d.from&&other.to<=d.to);expect(apart||(nested&&!same),`${d.id} overlaps ${other.id}`).toBe(true);}
   for(const f of [d.nameNote,d.polity,d.territory,d.people,d.language])for(const id of f.sources)expect(historySources[id].url).toMatch(/^https:\/\//);
   for(const id of d.related)expect(places.has(id),`${d.id} links ${id}`).toBe(true);
  }
  expect(bronzePlaces).toHaveLength(5);
  expect(detailsAt(-1500).map(d=>d.placeId).sort()).toEqual(['knossos','malia','mycenae','phaistos']);
 });
});
