import ranges from './course-chapter-ranges.json';
/** Bookmarks for reading beside the course: chapter, what this map can show for it, start year, places to open in order.
 * Topics describe the map records tied to the chapter. They are not the course's own chapter titles. */
export interface Bookmark {chapter:number;topic:string;year:number;places:string[]}
const mark=(chapter:number,topic:string,year:number,...places:string[]):Bookmark=>({chapter,topic,year,places});
export const bookmarks:Bookmark[]=[
 mark(3,'克里特的宫殿',-1500,'knossos','phaistos','malia'),
 mark(4,'迈锡尼文明',-1300,'mycenae','tiryns'),
 mark(20,'吕底亚与波斯崛起',-539,'sardis','babylon'),
 mark(29,'雅典、斯巴达与各自的盟友',-431,'athens','sparta','corinth','thebes'),
 mark(38,'雅典远征西西里',-415,'syracuse'),
 mark(46,'亚历山大东征',-330,'sardis','alexandria','babylon'),
 mark(51,'塞琉古与托勒密',-200,'antioch','alexandria'),
 mark(69,'罗马与迦太基',-201,'carthage'),
 mark(73,'帕加马王国',-200,'pergamon'),
 mark(98,'四帝共治',300,'trier','milan','nicomedia','thessaloniki'),
 mark(99,'君士坦丁与新都',330,'byzantium','rome','trier'),
 mark(101,'400 年的西部帝国',400,'milan','ravenna','rome','carthage'),
 mark(129,'410 年罗马城被攻破',410,'rome','ravenna','hippo'),
 mark(131,'西罗马朝廷的终结',476,'ravenna','rome','byzantium'),
 mark(133,'汪达尔人与北非',439,'carthage','hippo'),
 mark(138,'克洛维与法兰克人',500,'tournai','paris'),
 mark(135,'教皇大格列高利',590,'rome'),
 mark(149,'阿拉伯征服地中海南岸',700,'alexandria','jerusalem','kairouan'),
 mark(150,'倭马亚王朝',700,'damascus','fustat'),
 mark(141,'查理曼的征服',800,'aachen','pavia'),
 mark(153,'巴格达与阿拔斯宫廷',762,'baghdad'),
 mark(144,'查理曼子孙分家与维京南下',843,'paris','aachen','pavia'),
 mark(155,'斯拉夫世界接受基督教',1000,'gniezno','kyiv'),
 mark(179,'诺曼征服英格兰',1066,'pevensey','battle','london'),
 mark(160,'皇帝到卡诺莎请罪',1077,'canossa'),
 mark(164,'第一次十字军',1099,'jerusalem'),
 mark(167,'主教由谁任命',1122,'worms'),
 mark(169,'红胡子皇帝与伦巴第城市',1176,'legnano'),
 mark(165,'十字军攻陷君士坦丁堡',1204,'byzantium'),
 mark(185,'布汶战役与大宪章',1214,'bouvines','london','paris'),
 mark(187,'教皇移驻阿维尼翁',1309,'avignon'),
 mark(190,'教会大分裂',1378,'rome','avignon','fondi'),
 mark(200,'百年战争后期与特鲁瓦条约',1420,'troyes','paris','london'),
 mark(204,'意大利的城市国家',1402,'venice','milan','florence'),
 mark(122,'君士坦丁堡陷落',1453,'byzantium'),
 mark(233,'西班牙双王与格拉纳达',1492,'granada','toledo','barcelona'),
 mark(209,'路德与宗教改革开端',1517,'wittenberg','rome'),
 mark(213,'三十年战争从布拉格开始',1618,'prague'),
 mark(258,'英格兰内战',1642,'london'),
];
export const chapterRange=(chapter:number)=>ranges.chapters.find(c=>c.number===chapter);
export const bookmarkFor=(chapter:number)=>bookmarks.find(b=>b.chapter===chapter);
/** Nearest bookmarks around a chapter without one, so a typed number always leads somewhere. */
export function nearestBookmarks(chapter:number){const s=[...bookmarks].sort((a,b)=>a.chapter-b.chapter);return {before:s.filter(b=>b.chapter<chapter).slice(-1)[0],after:s.find(b=>b.chapter>chapter)};}
export function parseChapter(raw:string){const m=raw.trim().match(/^第\s*(\d{1,3})\s*[讲课章]$/);return m?Number(m[1]):undefined;}
