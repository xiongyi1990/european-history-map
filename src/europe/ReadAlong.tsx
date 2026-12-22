import {useState} from 'react';
import {bookmarks,bookmarkFor,chapterRange,nearestBookmarks,type Bookmark} from './read-along';
import {yearLabel} from './model';
/** Reading beside the course: choose a chapter, the map jumps to its year and lists where to look. */
export function ReadAlong({title,current,placeName,onOpen,onPlace}:{title:string;current?:number;placeName:(id:string,year:number)=>string;onOpen:(b:Bookmark)=>void;onPlace:(id:string)=>void}){
 const [value,setValue]=useState(current?String(current):''),[asked,setAsked]=useState<number>();
 const active=bookmarks.find(b=>b.chapter===current),missing=asked!==undefined&&asked!==current?asked:undefined;
 const near=missing!==undefined?nearestBookmarks(missing):undefined;
 function go(){const n=Number(value);if(!Number.isInteger(n)||n<1)return;setAsked(n);const b=bookmarkFor(n);if(b)onOpen(b);}
 return <section className="read-along" aria-label="跟着课读">
  <h2>正在读哪一讲？</h2><p>《{title}》共 260 讲，已为 {bookmarks.length} 讲做好书签。选中后，地图会跳到对应年份，并列出该看的地点。</p>
  <form onSubmit={e=>{e.preventDefault();go()}}><label>第 <input type="number" min={1} max={260} inputMode="numeric" aria-label="输入讲次" value={value} onChange={e=>setValue(e.target.value)}/> 讲</label><button type="submit">打开这一讲</button></form>
  {missing!==undefined&&<div className="read-missing" role="status"><p>{chapterRange(missing)?`第 ${missing} 讲还没有做书签。最近的是：`:`没有第 ${missing} 讲，请输入 1—260。`}</p>{[near?.before,near?.after].map(b=>b&&chapterRange(missing)&&<button key={b.chapter} onClick={()=>{setValue(String(b.chapter));setAsked(b.chapter);onOpen(b)}}>第 {b.chapter} 讲 · {b.topic}</button>)}</div>}
  {active&&<article className="read-active" aria-label={`第 ${active.chapter} 讲`}><small>第 {active.chapter} 讲 · {yearLabel(active.year)}</small><h3>{active.topic}</h3><p>先按顺序看这些地点：</p><ol>{active.places.map(id=><li key={id}><button onClick={()=>onPlace(id)}>{placeName(id,active.year)}</button></li>)}</ol><small>PDF 第 {chapterRange(active.chapter)!.page}—{chapterRange(active.chapter)!.endPageInclusive} 页</small></article>}
  <h3>全部书签</h3><div className="read-list">{bookmarks.map(b=><button key={b.chapter} aria-current={b.chapter===current?'true':undefined} onClick={()=>{setValue(String(b.chapter));setAsked(b.chapter);onOpen(b)}}><span>{b.chapter}</span><strong>{b.topic}</strong><small>{yearLabel(b.year)}</small></button>)}</div>
  <p className="era-note">主题名按地图上已关联的资料拟定，不是课程原来的讲次标题。</p>
 </section>;
}
