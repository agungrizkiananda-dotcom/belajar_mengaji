const HURUF='ا Alif,ب Ba,ت Ta,ث Tsa,ج Jim,ح Ha,خ Kho,د Dal,ذ Dzal,ر Ra,ز Zai,س Sin,ش Syin,ص Shad,ض Dhad,ط Tha,ظ Zha,ع Ain,غ Ghain,ف Fa,ق Qaf,ك Kaf,ل Lam,م Mim,ن Nun,و Wawu,ه Ha (besar),ي Ya'.split(',').map(x=>[x[0],x.slice(2)]);
const DASAR=[['ب','b'],['ت','t'],['م','m'],['ن','n'],['س','s'],['ل','l'],['د','d'],['ك','k'],['ف','f']];
const mix=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
const harakat=(marks,end)=>DASAR.flatMap(([h,l])=>marks.map((m,i)=>[h+m,l+'aiu'[i]+end,['a','i','u'].filter((_,j)=>j!==i).map(v=>l+v+end)]));
const LEVEL={
 'Huruf Hijaiyah':()=>HURUF.map(([h,n])=>[h,n,mix(HURUF.map(x=>x[1]).filter(x=>x!==n)).slice(0,2)]),
 'Harakat':()=>harakat(['\u064E','\u0650','\u064F'],''),
 'Tanwin':()=>harakat(['\u064B','\u064D','\u064C'],'n').map(q=>q[0].endsWith('\u064B')?[q[0]+'ا',q[1],q[2]]:q),
 'Sukun & Tasydid':()=>[['مِنْ','min',['mina','mun']],['قُلْ','qul',['qulu','qal']],['هَلْ','hal',['hala','hil']],['كَمْ','kam',['kama','kum']],['لَنْ','lan',['lana','lin']],['عَنْ','‘an',['‘ana','‘in']],['رَبَّ','rabba',['raba','rabban']],['إِنَّ','inna',['ina','innan']],['ثُمَّ','tsumma',['tsuma','tsamma']],['حَجَّ','hajja',['haja','hajjan']]]
};
