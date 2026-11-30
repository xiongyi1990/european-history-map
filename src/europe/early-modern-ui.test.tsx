// @vitest-environment jsdom
import {afterEach,describe,it,expect,vi} from 'vitest';
import {act,cleanup,fireEvent,render,screen,within} from '@testing-library/react';
import {EuropeApp} from './EuropeApp';
vi.mock('../greek/GreekMap',()=>({GreekMap:({overlay,onAreaSelect}:{overlay:{areas:GeoJSON.FeatureCollection;labels:{id:string;name:string}[]};onAreaSelect:(id:string)=>void})=><div><div data-testid="new-stage-areas">{overlay.areas.features.map(f=>f.properties?.id).join(',')}</div>{overlay.labels.map(p=><button key={p.id} aria-label={'地图标签：'+p.name} onClick={()=>onAreaSelect(p.id)}>{p.name}</button>)}</div>}));
HTMLDialogElement.prototype.showModal=function(){this.open=true};HTMLDialogElement.prototype.close=function(){this.open=false};
vi.setConfig({testTimeout:20000});
afterEach(()=>{cleanup();vi.unstubAllGlobals();history.replaceState(null,'','/')});
const start=(url:string)=>{vi.stubGlobal('fetch',vi.fn(async()=>({ok:true,json:async()=>({type:'FeatureCollection',features:[]})})));history.replaceState(null,'',url);render(<EuropeApp/>);const menu=screen.queryByRole('button',{name:'打开探索面板'});if(menu?.getAttribute('aria-expanded')==='false')fireEvent.click(menu);};
describe('early modern novice reading flow',()=>{
 it('opens1512 Milan without hiding French fortresses and returns to its region',async()=>{
  start('/?year=1512&view=partitions&kingdom=milan-late');fireEvent.click(within(screen.getByRole('region',{name:'王朝与意大利战争地图'})).getByRole('button',{name:/米兰：斯福尔扎复归与法军堡垒/}));
  expect(location.search).toContain('place=milan');expect(screen.getByText(/12月29日正式入米兰/)).toBeTruthy();fireEvent.click(screen.getByRole('button',{name:'← 返回 1512 年王朝与意大利战争'}));expect(location.search).toContain('kingdom=milan-late');await act(async()=>{});
 });
 it('reaches1516 Cairo and does not infer Ottoman membership from an external link',async()=>{
  start('/?year=1516&view=partitions&kingdom=straits');fireEvent.click(within(screen.getByRole('region',{name:'王朝与意大利战争地图'})).getByRole('button',{name:/开罗：年末仍是马穆鲁克/}));
  expect(location.search).toContain('place=cairo');expect(screen.getByText(/年末开罗仍为马穆鲁克都城/)).toBeTruthy();expect(screen.queryByText(/本次地域示意归入/)).toBeNull();fireEvent.click(screen.getByRole('button',{name:'← 返回 1516 年王朝与意大利战争'}));expect(location.search).toContain('kingdom=straits');await act(async()=>{});
 });
 it('navigates1519 election with future coronations and preserves the selected empire context',async()=>{
  start('/?year=1519&view=partitions&kingdom=east-francia');fireEvent.click(within(screen.getByRole('region',{name:'王朝与意大利战争地图'})).getByRole('button',{name:/法兰克福：1519帝选/}));
  expect(screen.getByText(/1520亚琛、1530博洛尼亚/)).toBeTruthy();fireEvent.click(screen.getByRole('button',{name:'← 返回 1519 年王朝与意大利战争'}));expect(location.search).toContain('kingdom=east-francia');expect(screen.getByText('查理（后称五世），1519帝选当选者')).toBeTruthy();await act(async()=>{});
 });
 it('reaches1479 from1477 and retains the new Aragon inheritance context when returning',async()=>{
  start('/?year=1477&view=partitions');fireEvent.change(screen.getByRole('combobox',{name:'跳转王朝与战争年份'}),{target:{value:'1479'}});
  fireEvent.click(within(screen.getByRole('region',{name:'王朝与意大利战争地图'})).getByRole('button',{name:/巴塞罗那：1479才继承阿拉贡/}));expect(location.search).toContain('place=barcelona');expect(screen.getByText(/斐迪南继承阿拉贡王位/)).toBeTruthy();
  fireEvent.click(screen.getByRole('button',{name:'← 返回 1479 年王朝与意大利战争'}));expect(screen.getByRole('heading',{name:/1479年：继承/})).toBeTruthy();await act(async()=>{});
 });
 it('opens1495 Naples and distinguishes its recovered city from the remaining French fortress',async()=>{
  start('/?year=1495&view=partitions&kingdom=south-italy');fireEvent.click(within(screen.getByRole('region',{name:'王朝与意大利战争地图'})).getByRole('button',{name:/那不勒斯：城区与卵堡不同属/}));
  expect(location.search).toContain('place=naples');expect(screen.getByText(/卵堡仍由法军占据至1496年2月/)).toBeTruthy();fireEvent.click(screen.getByRole('button',{name:'← 返回 1495 年王朝与意大利战争'}));expect(location.search).toContain('kingdom=south-italy');await act(async()=>{});
 });
 it('opens1495 Pisa as a comparison without inheriting Florence political membership',async()=>{
  start('/?year=1495&view=partitions&kingdom=florence-late');fireEvent.click(within(screen.getByRole('region',{name:'王朝与意大利战争地图'})).getByRole('button',{name:/比萨：仍在抵抗佛罗伦萨/}));expect(location.search).toContain('place=pisa');expect(screen.getByText(/仍自行保卫独立、抵抗佛罗伦萨/)).toBeTruthy();expect(screen.queryByText(/本次地域示意归入/)).toBeNull();
  fireEvent.click(screen.getByRole('button',{name:'← 返回 1495 年王朝与意大利战争'}));expect(location.search).toContain('kingdom=florence-late');await act(async()=>{});
 });
 it('opens Hungarian Jajce and returns to the mixed Bosnia region instead of Ottoman uniform control',async()=>{
  start('/?year=1469&view=partitions&kingdom=bosnia-late');
  fireEvent.click(within(screen.getByRole('region',{name:'王朝与意大利战争地图'})).getByRole('button',{name:/亚伊采：匈牙利边防/}));
  expect(location.search).toContain('place=jajce');expect(screen.getByText(/1463年底马加什夺回后/)).toBeTruthy();
  fireEvent.click(screen.getByRole('button',{name:'← 返回 1469 年王朝与意大利战争'}));expect(location.search).toContain('kingdom=bosnia-late');expect(screen.getByText(/混合色只定位地域/)).toBeTruthy();await act(async()=>{});
 });
 it('keeps1477 Kruja Venetian before1478 and returns with the original region selected',async()=>{
  start('/?year=1477&view=partitions&kingdom=albania-late');
  fireEvent.click(within(screen.getByRole('region',{name:'王朝与意大利战争地图'})).getByRole('button',{name:/克鲁亚：1478失守尚未发生/}));
  expect(location.search).toContain('place=kruja');expect(screen.getByText(/1466从那不勒斯手中取得/)).toBeTruthy();
  fireEvent.click(screen.getByRole('button',{name:'← 返回 1477 年王朝与意大利战争'}));expect(location.search).toContain('kingdom=albania-late');expect(screen.getByText('威尼斯共和国：克鲁亚堡')).toBeTruthy();await act(async()=>{});
 });
 it('opens the1517 Swedish city document with a regent and two different November decisions',async()=>{
  start('/?year=1517&view=partitions&kingdom=sweden-late');expect(screen.getByText('小斯滕·斯图雷，摄政')).toBeTruthy();
  fireEvent.click(within(screen.getByRole('region',{name:'王朝与意大利战争地图'})).getByRole('button',{name:/斯德哥尔摩：11月城市议事簿/}));
  expect(location.search).toContain('place=stockholm');expect(screen.getByText(/11月14日城市议事簿记录/)).toBeTruthy();
  fireEvent.click(screen.getByRole('button',{name:'← 返回 1517 年王朝与意大利战争'}));expect(screen.getByText('小斯滕·斯图雷，摄政')).toBeTruthy();await act(async()=>{});
 });
 it('opens1477 Novgorod as a comparison and retains its pre1478 situation when returning',async()=>{
  start('/?year=1477&view=partitions&kingdom=moscow-rus');
  fireEvent.click(within(screen.getByRole('region',{name:'王朝与意大利战争地图'})).getByRole('button',{name:/诺夫哥罗德：1478归并尚未完成/}));
  expect(location.search).toContain('place=novgorod');expect(screen.getByText(/秋季受莫斯科军队围攻/)).toBeTruthy();expect(screen.queryByText(/本次地域示意归入/)).toBeNull();
  fireEvent.click(screen.getByRole('button',{name:'← 返回 1477 年王朝与意大利战争'}));expect(location.search).toContain('kingdom=moscow-rus');await act(async()=>{});
 });
 it('enters the new stage and preserves the 1469 marriage city context when returning',async()=>{
  start('/?year=1453&view=partitions');fireEvent.click(screen.getByRole('button',{name:'1455—1519 王朝与战争'}));
  expect(location.search).toContain('year=1455');expect(screen.getByTestId('new-stage-areas').textContent?.split(',')).toHaveLength(38);
  fireEvent.change(screen.getByRole('combobox',{name:'跳转王朝与战争年份'}),{target:{value:'1469'}});
  fireEvent.click(within(screen.getByRole('region',{name:'王朝与意大利战争地图'})).getByRole('button',{name:/巴利亚多利德：1469婚姻/}));
  expect(location.search).toContain('place=valladolid');expect(screen.getByText(/年底卡斯蒂利亚仍由恩里克四世/)).toBeTruthy();
  fireEvent.click(screen.getByRole('button',{name:'← 返回 1469 年王朝与意大利战争'}));expect(screen.getByRole('heading',{name:/1469年：联姻/})).toBeTruthy();
  await act(async()=>{});
 });
 it('opens the 1515 battle and reaches Milan without converting a comparison into a kingdom member',async()=>{
  start('/?year=1515&view=partitions');fireEvent.click(within(screen.getByRole('region',{name:'王朝与意大利战争地图'})).getByRole('button',{name:/梅莱尼亚诺：9月/}));
  expect(location.search).toContain('place=melegnano');expect(screen.getByText(/法国弗朗索瓦一世与威尼斯援军/)).toBeTruthy();
  fireEvent.click(within(screen.getByRole('article')).getByRole('button',{name:/米兰.*意大利/}));
  expect(location.search).toContain('place=milan');expect(screen.getByText(/10月4日城堡投降/)).toBeTruthy();await act(async()=>{});
 });
 it('shows 1517 as a dated letter and retains Maximilian as emperor in the realm detail',async()=>{
  start('/?year=1517&view=partitions&kingdom=east-francia');expect(screen.getByText(/当选罗马皇帝马克西米连一世（至1519）/)).toBeTruthy();
  fireEvent.click(within(screen.getByRole('region',{name:'王朝与意大利战争地图'})).getByRole('button',{name:/维滕贝格：1517信/}));
  expect(location.search).toContain('place=wittenberg');expect(screen.getByText(/传统所说把九十五条论纲/)).toBeTruthy();await act(async()=>{});
 });
});
