import {modernHistorySources} from './modern-history-sources';
import {cityEraSources} from './city-eras-sources';
export const chronologySources={
 ...modernHistorySources,
 ...cityEraSources,
 timelineCharlemagneDeath:{title:'莱茵地区历史门户：814 年查理曼在亚琛去世',url:'https://www.rheinische-geschichte.lvr.de/chronicle/814'},
 timelinePrague1618:{title:'德国历史研究所：1618 年布拉格掷窗的原始叙述',url:'https://germanhistorydocs.org/en/from-the-reformations-to-the-thirty-years-war-1500-1648/ghdi:document-4394'},
 timelineHeraclius:{title:'大都会博物馆：希拉克略与七世纪战争',url:'https://www.metmuseum.org/exhibitions/listings/2012/byzantium-and-islam/blog/characters/posts/heraclius'},
 timelineUmayyad:{title:'大都会博物馆：倭马亚王朝（661—750）',url:'https://www.metmuseum.org/essays/the-art-of-the-umayyad-period-661-750'},
 timelineEgypt:{title:'大都会博物馆：埃及（500—1000）政治分期',url:'https://www.metmuseum.org/toah/ht/06/afe.html'},
 timelineOttoman:{title:'大都会博物馆：1600 年以前的奥斯曼帝国',url:'https://www.metmuseum.org/essays/the-art-of-the-ottomans-before-1600'},
 timelineMeerssen:{title:'莱茵地区历史门户：870 年梅尔森条约',url:'https://www.rheinische-geschichte.lvr.de/chronicle/870'},
 timelineWestphalia:{title:'德国历史研究所：1648 年威斯特伐利亚和约节选',url:'https://germanhistorydocs.org/en/from-the-reformations-to-the-thirty-years-war-1500-1648/peace-treaties-of-westphalia-october-14-24-1648'},
} as const;
