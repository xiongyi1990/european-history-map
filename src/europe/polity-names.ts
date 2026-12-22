/** Snapshot names that are states but carry no word like "Kingdom" or "Republic", so the pattern check used to hide them. */
export const statePolities=new Set(['Abdelouadides','Algiers','Anhalt','Armenia','Austria Hungary','Austrian Netherlands','Baden','Beylik of Aydin','Bosnia','Bosnia and Herzegovina','Bosnia-Herzegovina','Bremen','Britany','Brunswick','Bulgar Khanate','Burgandy','Byelarus','Castile','Castilla','Celtic kingdoms','Croatia','Croatian kingdom','Czechoslovakia','Dutchy of Benevento','East Francia','West Francia','East Germany','West Germany','Electoral Hesse','England and Ireland','English territory','Estonia','Florence','Genoa','Germany (Soviet)','Germany (USA)','Germany (UK)','Germany (France)','Granada','Great Moravia','Habsburg Austria','Habsburg Netherlands','Hamburg','Hanover','Holstein','Kalmar Union','Khanate of the Golden Horde','Kievan Rus','Kyivan Rus','Latvia','León','Lippe-Detmold','Lithuania','Lombard principalities','Lombard duchies','Lombardy','Lucca','Lübeck','Macedonia','Malta','Mecklenburg-Schwerin','Mecklenburg-Strelitz','Milan','Modena','Moldova','Naples','Nassau','Nogai Horde','Novgorod','Novgorod-Seversky','Oldenburg','Palatinate','Parma','Poland-Llituania','Polish–Lithuanian Commonwealth','Pskov','Raška','Ryazan','Sardinia-Piedmont','Savoy','Savoy-Piedmont','Scottalnd','Sicily','Slovakia','Slovenia','Spanish Habsburg','Thuringia','Trebizond','Tsardom of Muscovy','Tunis','Tuscany','UK','USA','USSR','Ukraine','Venetia','Württemberg','Yugoslavia',
 'Principality of Galicia-Volhynia','Principality of Kyiv','Principality of Novgorod','Principality of Polotsk','Principality of Vladimir-Suzdal','Principality of Wallachia']);
/** The snapshots call Balkan Bulgaria a "Bulgar Khanate" and tag Corsica in 1600 as the Holy Roman Empire; readers get the usual name. */
export function correctedArea(original:string,year:number|undefined,bounds:[[number,number],[number,number]]):{name:string;subject:string}|undefined{
 if(year===undefined)return;
 if(original==='Bulgar Khanate')return {name:year===1100||year===1400?'保加利亚地区':'保加利亚',subject:year===1100?'Byzantine Empire':year===1400?'Ottoman Empire':'Bulgaria'};
 if(year===1600&&original==='Holy Roman Empire'&&bounds[1][1]<44)return {name:'科西嘉（热那亚治下）',subject:'Genoa'};
}
/** Names of long-lived cities in periods without a dated record: [first year, common name]. Ancient names stay before that year. */
const laterNames:Record<string,[number,string][]>={
 london:[[600,'伦敦']],york:[[900,'约克']],lyon:[[550,'里昂']],massilia:[[550,'马赛']],cologne:[[500,'科隆']],mainz:[[500,'美因茨']],strasbourg:[[600,'斯特拉斯堡']],
 arles:[[600,'阿尔勒']],narbonne:[[600,'纳博讷']],clermont5:[[800,'克莱蒙']],byzantium:[[330,'君士坦丁堡'],[1930,'伊斯坦布尔']],serdica:[[1376,'索非亚']],naissus:[[900,'尼什']],
 hadrianople:[[1362,'埃迪尔内（阿德里安堡）']],nicaea:[[1331,'伊兹尼克（尼西亚）']],nicomedia:[[1337,'伊兹米特（尼科米底亚）']],gades:[[1000,'加的斯']],tarraco:[[1000,'塔拉戈纳']],'new-carthage':[[1000,'卡塔赫纳']],
 ariminum:[[600,'里米尼']],syracuse:[[1100,'锡拉库萨（叙拉古）']],emerita:[[600,'梅里达']],braga5:[[600,'布拉加']],cirta:[[330,'君士坦丁（基尔塔）']],tingis:[[700,'丹吉尔']],hadrumetum:[[800,'苏塞']],sitifis:[[700,'塞提夫']],
 salona:[[640,'萨洛纳（遗址）']],mursa:[[1100,'奥西耶克']],siscia:[[900,'锡萨克']],amida:[[1000,'迪亚巴克尔']],edessa:[[1200,'乌尔法（埃德萨）']],chalcedon5:[[1500,'卡德柯伊（迦克墩）']],
 'caesarea-cappadocia':[[1100,'开塞利']],alexandria:[[1500,'亚历山大']],aquincum:[[500,'阿昆库姆（遗址）']],
};
export function laterName(id:string,year:number){return laterNames[id]?.filter(([from])=>year>=from).pop()?.[1];}
