import {anchorOverviews,eraPrimerAt} from './era-primers';
/** First thing in the "年代" panel: what kind of world this year belongs to, in plain words. */
export function EraOverview({year,boundaryYear,onPlace,onBoundary}:{year:number;boundaryYear?:number;onPlace:(id:string)=>void;onBoundary?:()=>void}){
 const anchor=anchorOverviews[year],era=eraPrimerAt(year),view=anchor??era;if(!view)return null;
 return <section className="era-overview" aria-label="时代导读">
  <small>{anchor?`${year} 年导读`:`${label(era!.from)}—${label(era!.to)} · 时代导读`}</small><h2>{view.title}</h2><p>{view.summary}</p>
  <p className="era-unlike"><b>和今天最不同的地方</b>{view.unlike}</p>
  <div className="era-points">{anchor?anchor.points.map(([name,text,id])=><button key={name} onClick={()=>id&&onPlace(id)}><strong>{name}</strong><span>{text}</span></button>):era!.places.map(([id,name])=><button key={id} onClick={()=>onPlace(id)}><strong>{name}</strong></button>)}</div>
  {onBoundary&&boundaryYear!==undefined&&<button className="era-boundary" onClick={onBoundary}>看疆界：叠加最接近的 {label(boundaryYear)} 年参考图 →</button>}
  <p className="era-note">导读是编辑概述，具体说法请看各城市卡片及其来源。</p>
 </section>;
}
const label=(y:number)=>y<0?`前 ${-y}`:String(y);
