import {turningPointAt} from './historical-chronology';
import {courseSources} from './course-sources';
import {Contemporary1000} from './Contemporary1000';
import {partitionAt,partitionSources,partitionStageYears,partitionTopic} from './frankish-partitions';

interface FrankishPartitionsProps {
 year:number;active:boolean;selected?:string;context?:string;onContext?:(id:string|undefined)=>void;
 onOpen:()=>void;onClose:()=>void;onYear:(year:number)=>void;
 onSelect:(id:string|undefined)=>void;onPlace:(id:string)=>void;
}

export function FrankishPartitions({year,active,selected,context,onContext,onOpen,onClose,onYear,onSelect,onPlace}:FrankishPartitionsProps){
 const frame=partitionAt(year);
 if(!frame)return null;
 if(active&&year===1000&&context&&onContext)return <Contemporary1000 selected={context} onSelect={onContext} onPlace={onPlace}/>;
 const point=turningPointAt(year);
 const successors=year>=900;
 const topic=year>1000?partitionTopic(year):successors?'法兰克继承诸国':'法兰克分裂';
 const realm=active?frame.realms.find(r=>r.id===selected):undefined;
 return <section className="frankish-partitions" aria-label={`${topic}地图`}>
  <header><small>{year>=1455?'1455—1519 · 王朝与意大利战争':year>=1360?'1360—1453 · 王权、分裂与终局':year>=1285?'1285—1356 · 战争、教廷与选帝':year>=1190?'1190—1282 · 诸王国与继承':year>1100?'1105—1183 · 叙任、城市与和约':year>1000?'1002—1100 · 王权、继承与教皇':successors?'900—1000 · 中西欧地域关系':'加洛林王朝 · 分国地图'}</small><h2>{frame.title}</h2></header>
  {!active?<><p>{year>=1190?'跨过英吉利海峡、阿尔卑斯和西西里海峡，比较王位、封地、战争与地方治理。':year>1100?'从沃尔姆斯协约到伦巴第城市同盟，连起来看谁在治理、在哪里交战、怎样和解。':year>1000?'从王位继承到教皇冲突，在同一张地图理解11世纪的王权层次。':successors?'接着880年的分国往下看：洛塔林吉亚转向何处？奥托为什么既是国王又是皇帝？':'从凡尔登三分，到中部王国继续分割。在同一张地图比较王国范围、组成地域和统治者。'}</p><button className="e-primary" onClick={onOpen}>查看{topic}示意 →</button></>:<>
   <div className="frankish-stages" role="group" aria-label="选择历史阶段"><button aria-pressed={!successors} onClick={()=>onYear(843)}>843—880 分国</button><button aria-pressed={successors&&year<=1000} onClick={()=>onYear(900)}>900—1000 继承诸国</button><button aria-pressed={year>1000&&year<=1100} onClick={()=>onYear(1002)}>1002—1100 帝国与教皇</button><button aria-pressed={year>1100&&year<1190} onClick={()=>onYear(1105)}>1105—1183 帝国与城市</button><button aria-pressed={year>=1190&&year<1285} onClick={()=>onYear(1190)}>1190—1282 诸王国与继承</button><button aria-pressed={year>=1285&&year<1360} onClick={()=>onYear(1285)}>1285—1356 战争与教廷</button><button aria-pressed={year>=1360&&year<=1453} onClick={()=>onYear(1360)}>1360—1453 王权与分裂</button><button aria-pressed={year>=1455} onClick={()=>onYear(1455)}>1455—1519 王朝与战争</button></div>
   <nav className={`frankish-years${successors?' successor-years':''}`} aria-label={`${topic}关键年份`}>{partitionStageYears(year).map(y=><button key={y} aria-current={year===y?'date':undefined} onClick={()=>onYear(y)}>{y}</button>)}</nav>
   {year===1000&&onContext&&<button className="e-primary millennium-context-entry" onClick={()=>onContext('all')}>同时代欧洲：看英格兰、伊比利亚与东方 →</button>}
   <p className="frankish-event-date">{frame.eventDate}</p>
   <p>{frame.summary}</p>
   {successors&&<p className="frankish-scope"><strong>这张图怎么读</strong>{year>=1455?'本阶段有38处阅读核心，已展开巴尔干公国、混合控制地域与沿海比较点。先看年末君主与制度，再点两座城市比较归属和交接；其他地域、完整北方和海外仍未展开，留白不等于无人治理。色块是固定地理参照，不是年度实控疆界。':'色块定位部分欧洲历史地域，颜色与资料说明所选年份的王权关系。它不是每年的实控疆界；未着色地区仍有居民和政权。'}</p>}
   <div className="frankish-change"><strong>这一次变了什么？</strong><p>{frame.change}</p></div>
   {frame.relationships&&<section className="frankish-relations" aria-label="此时的政治关系"><h3>先看谁与谁相连</h3>{frame.relationships.map(relation=><article key={relation.title}><strong>{relation.title}</strong><p>{relation.text}</p><div>{relation.realmIds.map(id=>{const item=frame.realms.find(r=>r.id===id);return item?<button key={id} onClick={()=>onSelect(id)} style={{borderLeftColor:item.color}}>{item.name} →</button>:null;})}</div></article>)}</section>}
   {frame.focusPlaces&&<section className="frankish-relations" aria-label="本年事件地点"><h3>本年先找这些地点</h3><div className="h-site-links">{frame.focusPlaces.map(p=><button key={p.placeId} onClick={()=>onPlace(p.placeId)}>{p.label}<span>定位并看当年情况 →</span></button>)}</div></section>}
   {frame.electors&&<section aria-label="1356年七位选帝侯" className="frankish-relations"><h3>七位选帝侯在哪里？</h3><p>七个身份与代表地点；并非覆盖帝国全部土地的七个省。选王在法兰克福，王冠传统在亚琛。</p><div className="h-site-links">{frame.electors.map(e=><button key={e.placeId} onClick={()=>onPlace(e.placeId)}>{e.title}<span>{e.label} →</span></button>)}</div></section>}
   {point&&<details className="frankish-reading frankish-year-event"><summary>本年事件：{point.title}</summary><p>{point.after}</p><p>{point.spatial}</p><p>{point.people}</p><div className="h-site-links">{point.places.map(([id,name])=><button key={id} onClick={()=>onPlace(id)}>{name}<span>事件地点与参照城市 →</span></button>)}</div>{point.sources.map(id=><a key={id} href={courseSources[id].url} target="_blank" rel="noreferrer">{courseSources[id].title} ↗</a>)}</details>}
   <p className="frankish-instruction">点选一个色块或下方名称，查看它在哪里、由哪些地域组成。</p>
   <div className="frankish-legend" role="group" aria-label="分国颜色与范围">{frame.realms.map(r=><button key={r.id} aria-pressed={realm?.id===r.id} onClick={()=>onSelect(r.id)} style={{borderLeftColor:r.color}}><span className="frankish-swatch" style={{backgroundColor:r.color}} aria-hidden="true"/><span><strong>{r.name}</strong><small>定位并展开 →</small></span></button>)}</div>
   {realm&&<article className="frankish-realm" aria-label="分国地域详情">
    <button className="e-back" onClick={()=>onSelect(undefined)}>← 查看全部{successors?'地域':'分国'}</button>
    <h3>{realm.name}</h3><p className="frankish-dates">{realm.dates}</p>
    <h4>在哪里？</h4><p>{realm.geography}</p>
    <h4>由哪些地域组成？</h4><ul>{realm.parts.map(part=><li key={part}>{part}</li>)}</ul>
    <h4>统治者与王国层次</h4><p><strong>{realm.ruler}</strong></p><p>{realm.status}</p>
    <details className="frankish-people"><summary>居民、身份与语言</summary><dl><dt>居民与身份</dt><dd>{realm.people}</dd><dt>语言</dt><dd>{realm.language}</dd></dl></details>
    <h4>从城市辨认位置</h4><div className="h-site-links">{realm.places.map(([id,name])=><button key={id} onClick={()=>onPlace(id)}>{name}<span>古今地名与当时情况 →</span></button>)}</div>
   </article>}
   <p className="frankish-limit">{frame.note}</p>
   <details className="frankish-reading"><summary>对照顾衡课程阅读</summary>{frame.reading.map((r,i)=><p key={r.chapter+':'+i}>第 {r.chapter} 讲 · PDF {r.pages[0]}{r.pages[1]!==r.pages[0]?`—${r.pages[1]}`:''} 页{r.note&&<small>{r.note}</small>}</p>)}<small>页码从你提供的 PDF 第一页起计。</small></details>
   <details className="frankish-sources"><summary>地图依据与范围说明</summary><p>色块帮助比较这些年份的政治空间，边缘为概略示意；不是现代民族国界，也不表示居民具有同一种身份。</p>{(frame.sources??partitionSources).map(s=><a key={s.url} href={s.url} target="_blank" rel="noreferrer">{s.title} ↗</a>)}</details>
   <button className="e-back frankish-close" onClick={onClose}>返回欧洲概览 →</button>
  </>}
 </section>;
}

/** Keep the map overlay compact as reviewed years grow. Full names remain in the sidebar. */
export function FrankishMapYears({year,onYear}:{year:number;onYear:(year:number)=>void}){
 const years=partitionStageYears(year),i=years.indexOf(year as typeof years[number]);
 return <div className="control-map-switch" role="group" aria-label="地图分国年份">{year<900?years.map(y=><button key={y} aria-pressed={year===y} onClick={()=>onYear(y)}>{y}</button>):<>
  <button aria-label="上一个已核对节点" disabled={i<=0} onClick={()=>onYear(years[i-1])}>← {i>0?years[i-1]:'起点'}</button>
  <select aria-label={year>=1455?"跳转王朝与战争年份":year>=1360?"跳转王权与分裂年份":year>=1285?"跳转战争与教廷年份":year>=1190?"跳转诸王国与继承年份":year>1100?"跳转帝国与城市年份":year>1000?"跳转帝国与教皇年份":"跳转继承诸国年份"} value={year} onChange={e=>onYear(Number(e.target.value))}>{years.map(y=><option key={y} value={y}>{y} 年 · {partitionAt(y)!.treaty}</option>)}</select>
  <button aria-label="下一个已核对节点" disabled={i<0||i===years.length-1} onClick={()=>onYear(years[i+1])}>{i<years.length-1?years[i+1]:'终点'} →</button>
 </>}</div>;
}
