'use strict';
const $=s=>document.querySelector(s);
const all=s=>Array.from(document.querySelectorAll(s));
const glyphs={
 book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',
 share:'M8.5 10.5 16 6M8.5 13.5 16 18M9 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0M21 5a3 3 0 1 1-6 0a3 3 0 1 1 6 0M21 19a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
 down:'M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4',
 calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0a7.5 7.5 0 1 1 15 0M16 16l5 5',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 list:'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13',
 expand:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
 info:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M12 11v5m0-9v.4',
 x:'M5 5l14 14M19 5 5 19',prev:'m15 6-6 6 6 6',next:'m9 6 6 6-6 6',plus:'M5 12h14M12 5v14',minus:'M5 12h14',
 link:'M10 14l4-4M8 10l-3 3a4.25 4.25 0 0 0 6 6l3-3M16 14l3-3a4.25 4.25 0 0 0-6-6l-3 3'
};
all('[data-ico]').forEach(i=>{
 i.setAttribute('aria-hidden','true');
 i.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+glyphs[i.dataset.ico]+'"/></svg>';
});
const list=all('article'), viewer=$('#viewer'), poster=$('#poster'), input=$('#query'), sharing=$('#sharing');
const normalize=s=>s.normalize('NFC').toLowerCase().replace(/[^가-힣a-z0-9]/g,'');
const index=list.map(a=>normalize(a.textContent+' '+a.dataset.keywords+' 정부 R&D 산업부 중기부 2027 기회지도'));
const id=a=>a.querySelector('a').hash;
const nameOf=a=>a.querySelector('h3').textContent+' 기회지도';
function filter(){
 const words=input.value.trim().split(/\s+/).map(normalize);
 list.forEach((a,j)=>a.hidden=!words.every(w=>index[j].includes(w)));
 const n=list.filter(a=>!a.hidden).length;
 $('#count').textContent=n;
 $('#empty').hidden=n!==0;
}
input.oninput=filter;
$('#reset').onclick=()=>{input.value='';filter();input.focus()};
all('[data-mode]').forEach(btn=>btn.onclick=()=>{
 $('#cards').classList.toggle('list',btn.dataset.mode==='list');
 all('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b===btn));
});
const baseTitle=document.title;
let zoom=1, current, group;
function scale(value,reset=false){
 const frame=$('.frame'), mobile=matchMedia('(max-width:720px)').matches;
 const scroller=mobile?$('.content'):frame;
 const factor=value/zoom;
 const left=(frame.scrollLeft+frame.clientWidth/2)*factor-frame.clientWidth/2;
 const top=(scroller.scrollTop+scroller.clientHeight/2)*factor-scroller.clientHeight/2;
 zoom=value;
 poster.style.width=(100*zoom)+'%';
 poster.style.cursor=zoom>1?'zoom-out':'zoom-in';
 $('#fit').textContent=Math.round(zoom*100)+'%';
 $('#minus').disabled=zoom<=1;$('#plus').disabled=zoom>=3;
 frame.scrollLeft=reset?0:left;
 scroller.scrollTop=reset?0:top;
}
$('#plus').onclick=()=>scale(Math.min(3,zoom+.25));
$('#minus').onclick=()=>scale(Math.max(1,zoom-.25));
$('#fit').onclick=()=>scale(1);
poster.onclick=()=>scale(zoom>1?1:2);
function render(){
 const card=list.find(a=>id(a)===location.hash);
 if(!card){viewer.close();document.title=baseTitle;return}
 current=card;
 group=card.hidden?list:list.filter(a=>!a.hidden);
 const title=nameOf(card);
 document.title='2027 정부 R&D '+title;
 $('#viewer-title').textContent=title;
 $('#position').textContent=(group.indexOf(current)+1)+' / '+group.length;
 $('.step').style.display=group.length===1?'none':'flex';
 const text=card.querySelector('div[hidden]');
 $('#detailTitle').textContent=text.querySelector('b').textContent;
 $('#detail').replaceChildren(...[...text.querySelectorAll('p')].map(p=>p.cloneNode(true)));
 const path='assets/'+id(card).slice(1)+'.png';
 poster.src=path;
 poster.alt=document.title+' — '+card.querySelector('a p').textContent;
 $('#save').href=path;
 $('#save').download='2027_정부_RnD_기회지도_'+['연간','1분기','기업유형별','기술분야별','컨소시엄','지역별','신설사업','예산증액'][list.indexOf(card)]+'.png';
 if(!viewer.open)viewer.showModal();
 scale(1,true);
 $('aside').scrollTop=0;
}
function go(n){
 const card=group[(group.indexOf(current)+n+group.length)%group.length];
 history.replaceState(history.state,'',id(card));render()
}
function closeViewer(){
 if(history.state?.fromGrid)history.back();
 else {history.replaceState(null,'',location.href.split('#')[0]);render()}
}
list.forEach(a=>a.querySelector('a').onclick=e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 history.pushState({fromGrid:true},'',id(a));
 render()
});
window.addEventListener('popstate',render);
window.addEventListener('hashchange',()=>{if(!viewer.open||location.hash!==id(current)) render()});
$('#next').onclick=()=>go(1);$('#prev').onclick=()=>go(-1);
document.addEventListener('keydown',e=>{
 if(viewer.open&&!sharing.open&&zoom===1&&!e.altKey){
  if(e.key==='ArrowRight')go(1);
  if(e.key==='ArrowLeft')go(-1);
 }
});
$('#sources').onclick=()=>$('#source').showModal();
viewer.oncancel=e=>{e.preventDefault();closeViewer()};
all('dialog').forEach(d=>{
 const close=()=>d===viewer?closeViewer():d.close();
 d.querySelector('.close').onclick=close;
 d.onclick=e=>{
  if(e.target!==d)return;
  const r=d.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()
 }
});
async function share(){
 const url=location.protocol==='file:'?'https://unxlab.org/ko/rnd-map-2027/'+location.hash:location.href;
 if(navigator.share&&matchMedia('(pointer:coarse)').matches){
  try{await navigator.share({title:document.title,text:document.title,url});return}
  catch(e){if(e.name==='AbortError')return}
 }
 $('#linkName').textContent=document.title;
 $('#url').value=url;
 $('#copy').lastChild.textContent='링크 복사';
 sharing.showModal();
}
$('#share').onclick=$('#shareMap').onclick=share;
$('#url').onclick=()=>$('#url').select();
$('#copy').onclick=async()=>{
 const box=$('#url');
 let success=false;
 try{await navigator.clipboard.writeText(box.value);success=true}
 catch{box.focus();box.select();success=document.execCommand('copy')}
 $('#copy').lastChild.textContent=success?'링크를 복사했습니다':'선택된 주소를 복사하세요';
};
filter();render();
