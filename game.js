const box=document.getElementById('box');
const el=(t,x,c,f)=>{const e=document.createElement(t);e.textContent=x;if(c)e.className=c;if(f)e.onclick=f;return e};
function menu(){box.replaceChildren(el('p','Pilih level. Setiap level 10 soal.'),...Object.keys(LEVEL).map(k=>el('button',k,'',()=>play(k,mix(LEVEL[k]()).slice(0,10),0,0))))}
function play(k,qs,n,skor){
 if(n===qs.length){
  const gelar=skor>=80?'Bintang Ngaji 🌟':skor>=50?'Semangat Istiqamah 💪':'Pejuang Iqra 🌱';
  const teks='Skorku '+skor+'/100 di level '+k+' game Ayo Mengaji. Yuk coba! '+location.href;
  box.replaceChildren(el('h2',gelar),el('p','Skor kamu '+skor+'/100 di level '+k+'.'),
   el('button','Salin skor','',e=>{const b=e.target;(navigator.clipboard?navigator.clipboard.writeText(teks):Promise.reject()).then(()=>b.textContent='Tersalin',()=>b.textContent=teks)}),
   el('button','Main lagi','',menu),el('small','Untuk pelafalan yang tepat, belajarlah langsung kepada guru ngaji.'));
  return;
 }
 const [arab,benar,salah]=qs[n],info=el('p','');info.setAttribute('aria-live','polite');
 const tombol=mix([benar,...salah]).map(a=>el('button',a,'',e=>{
  tombol.forEach(b=>{b.disabled=true;if(b.textContent===benar)b.className='ok'});
  if(a===benar){skor+=10;info.textContent='Benar, masya Allah!'}else{e.target.className='bad';info.textContent='Belum tepat. Jawabannya: '+benar}
  box.append(el('button','Lanjut','',()=>play(k,qs,n+1,skor)));
 }));
 const huruf=el('div',arab,'arab');huruf.lang='ar';
 box.replaceChildren(el('small',k+' · soal '+(n+1)+'/10'),huruf,el('div','Bagaimana bacaannya?'),...tombol,info);
}
menu();
