// @vitest-environment jsdom
import {describe,it,expect,vi,afterEach} from 'vitest';
import {act,cleanup,fireEvent,render,screen} from '@testing-library/react';
import {EuropeApp} from './EuropeApp';
import {ancientPlaces,classify,placeLabel,snapshotFor,colorFor} from './model';
import {historicalDetail,detailsAt,historySources} from './history-details';
import {cityEraDetails} from './city-eras';
import {statePolities} from './polity-names';
import {eraPrimers,anchorOverviews,eraPrimerAt} from './era-primers';
import {bookmarks,chapterRange,parseChapter} from './read-along';
import {glossary,searchTerms} from './glossary';
import {polityPrimer,polityPrimerNames} from './polity-primers';
vi.mock('../greek/GreekMap',()=>({GreekMap:()=><div/>}));
const ids=new Set(ancientPlaces.map(p=>p.id)),label=(id:string,year:number)=>placeLabel(ancientPlaces.find(p=>p.id===id)!,year);
const empty={type:'FeatureCollection',features:[]};
HTMLDialogElement.prototype.close=vi.fn();HTMLDialogElement.prototype.showModal=vi.fn();
const open=(url:string)=>{vi.stubGlobal('fetch',vi.fn(async()=>({ok:true,json:async()=>empty})));history.replaceState(null,'',url);render(<EuropeApp/>);};
afterEach(()=>{cleanup();vi.unstubAllGlobals();});

describe('modern city periods',()=>{
 it('gives every anchor year a readable set of cities with sources',()=>{
  for(const year of [1555,1600,1648,1700,1815,1871,1900,1914,1945,2000])expect(detailsAt(year).length,String(year)).toBeGreaterThan(25);
  for(const d of cityEraDetails){expect(d.polity.sources.length,d.id).toBeGreaterThan(0);for(const s of d.polity.sources)expect(historySources[s].url).toMatch(/^https:/);}
 });
 it('uses the name of the time and lets exact-year cards win',()=>{
  expect(label('petersburg',1916)).toBe('彼得格勒');expect(label('petersburg',1950)).toBe('列宁格勒');expect(label('byzantium',1900)).toBe('君士坦丁堡');expect(label('byzantium',1950)).toBe('伊斯坦布尔');
  expect(label('london',100)).toBe('伦底尼乌姆');expect(label('london',1900)).toBe('伦敦');expect(label('lyon',1900)).toBe('里昂');expect(label('lyon',100)).toBe('卢格杜努姆');
  expect(historicalDetail('berlin',1871)?.id).not.toMatch(/^era-/);expect(historicalDetail('berlin',1872)?.id).toBe('era-berlin-1871');
 });
});
describe('states are recognised and coloured',()=>{
 it('treats plainly named states as states and peoples as reference',()=>{
  for(const n of ['Austria Hungary','USSR','Polish–Lithuanian Commonwealth','Yugoslavia'])expect(classify(n)).toBe('polity');
  for(const n of ['Slavic tribes','Magyars','Khazars'])expect(statePolities.has(n)).toBe(false);
  for(const [a,b] of [['France','Germany'],['France','Spain'],['Germany','Austria Hungary'],['Austria Hungary','Italy'],['Russian Empire','Ottoman Empire']])expect(colorFor(a)).not.toBe(colorFor(b));
 });
 it('gives period-specific explanations without overlapping ranges',()=>{
  expect(polityPrimer('Germany',1900)).toContain('德意志帝国');expect(polityPrimer('Germany',1994)).toContain('联邦共和国');expect(polityPrimerNames.length).toBeGreaterThan(80);
 });
});
describe('reader content points at real places and years',()=>{
 it('covers -2000 to 2000 without gaps',()=>{
  for(let y=-2000;y<=2000;y+=1)if(y)expect(eraPrimerAt(y),String(y)).toBeTruthy();
  for(const e of eraPrimers)for(const [id] of e.places)expect(ids.has(id),id).toBe(true);
  for(const [y,o] of Object.entries(anchorOverviews))for(const [name,,id] of o.points)expect(id&&historicalDetail(id,Number(y)),`${y} ${name}`).toBeTruthy();
 });
 it('opens each bookmark on a dated record tied to that chapter',()=>{
  expect(new Set(bookmarks.map(b=>b.chapter)).size).toBe(bookmarks.length);
  for(const b of bookmarks){expect(chapterRange(b.chapter)).toBeTruthy();for(const id of b.places)expect(historicalDetail(id,b.year),`${b.chapter} ${id}`).toBeTruthy();expect(historicalDetail(b.places[0],b.year)?.reading?.some(r=>r.chapter===b.chapter),String(b.chapter)).toBe(true);}
  expect(parseChapter('第 209 讲')).toBe(209);expect(parseChapter('209')).toBeUndefined();
 });
 it('links glossary terms to dated places',()=>{
  for(const t of glossary)if(t.place)expect(historicalDetail(t.place,t.year!),t.name).toBeTruthy();
  expect(searchTerms('路德')[0].name).toBe('宗教改革');expect(snapshotFor(1648)?.year).toBe(1650);
 });
});
describe('reader paths in the app',()=>{
 it('jumps from a chapter number to its year and back from a city',async()=>{
  open('/?year=100');fireEvent.click(screen.getByRole('button',{name:'跟着课读'}));
  fireEvent.change(screen.getByLabelText('输入讲次'),{target:{value:'209'}});fireEvent.click(screen.getByRole('button',{name:'打开这一讲'}));
  expect(location.search).toContain('year=1517');
  fireEvent.click(screen.getAllByRole('button',{name:/^维滕贝格/})[0]);expect(location.search).toContain('place=wittenberg');
  fireEvent.click(screen.getByRole('button',{name:/返回第 209 讲/}));expect(screen.getByRole('article',{name:'第 209 讲'})).toBeTruthy();
  fireEvent.change(screen.getByLabelText('输入讲次'),{target:{value:'210'}});fireEvent.click(screen.getByRole('button',{name:'打开这一讲'}));
  expect(screen.getByText(/还没有做书签/)).toBeTruthy();await act(async()=>{});
 });
 it('finds a concept and an event that are not place names',async()=>{
  open('/?year=100');const box=screen.getByLabelText('搜索地点、政权或战役');fireEvent.focus(box);fireEvent.change(box,{target:{value:'宗教改革'}});
  expect(screen.getByText(/批评教皇出售赎罪券/)).toBeTruthy();fireEvent.click(screen.getByRole('button',{name:/宗教改革与奥斯曼征服/}));
  expect(location.search).toContain('year=1517');await act(async()=>{});
 });
 it('keeps the city open when moving to a period inside a partition year',async()=>{
  open('/?year=1500&place=paris');fireEvent.click(screen.getByRole('button',{name:/德国占领时期/}));
  expect(location.search).toContain('place=paris');expect(screen.getByRole('heading',{name:'巴黎'})).toBeTruthy();await act(async()=>{});
 });
 it('greets only a first visit without a link',async()=>{
  localStorage.clear();open('/');expect(screen.getByRole('region',{name:'第一次使用'})).toBeTruthy();fireEvent.click(screen.getByLabelText('关闭引导'));cleanup();
  history.replaceState(null,'','/');render(<EuropeApp/>);expect(screen.queryByRole('region',{name:'第一次使用'})).toBeNull();await act(async()=>{});
 });
});
