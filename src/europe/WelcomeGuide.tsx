import {X} from 'lucide-react';
const KEY='atlas-welcome-seen';
export function shouldWelcome(){if(location.search)return false;try{return localStorage.getItem(KEY)!=='1'}catch{return false}}
export function rememberWelcome(){try{localStorage.setItem(KEY,'1')}catch{/* storage may be blocked; the guide simply returns next time */}}
/** One small card for a first visit without a shared link. Three ways in, then it stays away. */
export function WelcomeGuide({onRead,onEra,onSearch,onClose}:{onRead:()=>void;onEra:(year:number)=>void;onSearch:()=>void;onClose:()=>void}){
 return <section className="welcome-guide" aria-label="第一次使用"><button className="welcome-close" aria-label="关闭引导" onClick={onClose}><X size={18}/></button>
  <h2>第一次来？选一个入口</h2>
  <button onClick={onRead}><strong>我在跟着课读</strong><span>输入第几讲，地图跳到对应年份和地点</span></button>
  <button onClick={onSearch}><strong>书里遇到一个词</strong><span>搜地名、事件或名词，比如“宗教改革”</span></button>
  <div><strong>从一个时代开始</strong><p>{([[100,'罗马盛期'],[1000,'中世纪'],[1517,'宗教改革'],[1815,'拿破仑之后'],[1914,'一战前夜']] as const).map(([y,t])=><button key={y} onClick={()=>onEra(y)}>{t}</button>)}</p></div>
 </section>;
}
