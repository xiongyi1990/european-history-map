import {keyYearStates,keyYearCores,keyYearComparisonIds,keyYearReading} from './early-modern-key-years';
import {earlyModernKeySources} from './early-modern-key-sources';
import type {HistoricalDetail,HistoricalFact,HistorySource} from './history-details';
import type {GazetteerPlace} from './model';
const fact=(text:string,sources:string[]=[]):HistoricalFact=>({text,sources:[...new Set(sources)] as HistorySource[]});
export const keyYearPlaces:GazetteerPlace[]=[{
 id:'fornovo-taro',name:'福尔诺沃—塔罗河战事地域',modern:'意大利 · 福尔诺沃迪塔罗',aliases:['Fornovo di Taro','Taro','福尔诺沃战役','福尔诺沃','1495'],coords:[10.1058747,44.6959682],
 source:earlyModernKeySources.emKeyFornovoLocation.url,kind:'近代早期历史地点',description:'意大利官方旅游平台GeoCoordinates给出的城镇代表点；1495实际交战涉及塔罗河河床，不能把旅游坐标当精确战场或全军阵线。',
}];
const neighbors:Record<string,string[]>={
 'west-francia':['paris','london','dijon'],'east-francia':['frankfurt','wittenberg','prague'],england:['london','edinburgh','paris'],scotland:['edinburgh','london'],
 'castile-crown':['toledo','valladolid','barcelona','lisbon','granada'],'aragon-crown':['barcelona','toledo','palermo'],'portugal-late':['lisbon','toledo','granada'],'navarre-late':['pamplona','barcelona','toledo'],'granada-late':['granada','toledo','lisbon'],
 'burgundy-duchy':['dijon','ghent','brussels'],flanders:['bruges','ghent','brussels','the-hague'], 'brabant-late':['brussels','ghent','mons'], 'holland-late':['the-hague','brussels','bruges'],'hainaut-late':['mons','brussels','dijon'],
 'milan-late':['milan','genoa','venice','fornovo-taro'],'florence-late':['florence','pisa','rome'],'venice-late':['venice','milan','shkoder','methoni'],'genoa-late':['genoa','milan','fornovo-taro'],'south-italy':['naples','rome','palermo','fornovo-taro'],sicily:['palermo','barcelona','naples'],italy:['rome','naples','florence'],
 'denmark-late':['copenhagen','oslo','stockholm'],'norway-late':['oslo','bergen','copenhagen'],'sweden-late':['stockholm','uppsala','copenhagen'],poland:['krakow','vilnius','prague'],lithuania:['vilnius','krakow','moscow'],bohemia:['prague','buda','krakow'],hungary:['buda','prague','belgrade'],
 'moscow-rus':['moscow','novgorod','tver','pskov','vilnius'],straits:['byzantium','hadrianople','bursa','shkoder'],
 'serbia-late':['smederevo','krusevac','belgrade'],'bosnia-late':['bobovac','jajce','belgrade'],'morea-late':['mystras','acorinth','methoni'],'albania-late':['kruja','durres','shkoder','lezhe'],'wallachia-late':['curtea-de-arges','targoviste','suceava'],'moldavia-late':['suceava','cetatea-alba','chilia','targoviste'],'tarnovo-late':['tarnovo','vidin','smederevo'],'vidin-late':['vidin','tarnovo','belgrade'],
};
export const keyYearDetails:HistoricalDetail[]=keyYearStates.flatMap(s=>keyYearCores.flatMap(c=>c.cities.map(city=>{
 const cell=s.realms[c.id],specific=cell.cities?.[city.id],community=cell.communities?.[city.id];
 const territory=city.location+(keyYearComparisonIds.includes(city.id)?'本城为固定着色核心之外的比较点，链接不决定实际政治归属。':'')+'固定阅读包络不是年度实控疆界，城市代表点不是全境或精确城墙。';
 return {id:`${city.id}-key-year-${s.year}`,placeId:city.id,title:city.name,displayName:city.displayName,from:s.year,to:s.year,focusYear:s.year,period:s.moment,kind:city.id==='rome'?'教廷驻地':'历史城市',
  polity:fact(specific?.text??cell.ruler+'。'+cell.status,specific?.sources??cell.sources),territory:fact(territory),
  people:fact(community?.people?.text??cell.people?.text??'本年君主、地方官、城市机构、驻军、教会与城乡居民有不同身份；没有本城完整人口、祖源或居民比例材料。',community?.people?.sources??cell.people?.sources),
  language:fact(community?.language?.text??cell.language?.text??'本城本年完整居民口语分布仍待核；统治者语言、宗教身份及现代地名不替代居民母语调查。',community?.language?.sources??cell.language?.sources),
  nameNote:fact('异名用于古今检索；今天所在国家不回填历史疆界或全体居民身份。'),
  related:(neighbors[c.id]??[]).filter(id=>id!==city.id&&(s.year===1495||id!=='fornovo-taro')),
  reading:keyYearReading,readingNote:'本年政治矩阵与地方交接独立核验，未从邻年插值或复制状态。明确持续时期支持其中的所选时点；不表示每年新发现文书、守军和疆界调查。具体文书的证据日期与当前年份分别显示。',
 } as HistoricalDetail;
})));
keyYearDetails.push({
 id:'fornovo-taro-key-year-1495',placeId:'fornovo-taro',title:'福尔诺沃：1495年7月6日与继续撤退',displayName:'Fornovo / Taro',from:1495,to:1495,focusYear:1495,period:'1495年7月6日战事；与年底治理分开',kind:'事件地点',
 polity:fact('查理八世自那不勒斯北返时，在塔罗河与意大利同盟军交战。贡扎加指挥同盟军，法军随后继续撤退；双方胜利叙事不同，不能用单场“胜负”替代那不勒斯各城与堡垒年底的控制。',['emKeyFornovo','emKeyCharlesVIII']),
 territory:fact('塔罗河下谷、帕尔马西南。点位采用福尔诺沃城镇旅游元数据；实际战事涉及河床、涉渡和周边地域，不标为精确阵地，也没有虚构逐段行军路线。',['emKeyFornovoLocation','emKeyFornovo']),
 people:fact('参战军队、雇佣兵、统治家族和当地居民是不同层次；不把法军/同盟军两方换成人种分类。'),language:fact('战事记录不提供当地居民语言比例。'),nameNote:fact('福尔诺沃与塔罗河为同一战事的地名线索；1495战役和1945同地区战事不能混同。',['emKeyFornovoLocation']),
 related:['naples','milan','venice','genoa'],reading:keyYearReading,readingNote:'课程仅提示1494意大利战争起点；本战日期、法国撤退与双方叙事另据独立来源。1932百科的民族主义评价、伤亡估计和把贡扎加称公爵的段落未采用。',
});
