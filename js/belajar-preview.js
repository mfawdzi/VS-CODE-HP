/* ===== MODE BELAJAR DI PREVIEW: sentuh elemen di layar -> sorot + kartu asal kodenya ===== */
(()=>{const s=document.createElement('style');
s.textContent='#lp{display:none;flex:none;max-height:46%;overflow:auto;background:var(--pn);border-top:2px solid #ff9f1c;padding:10px 12px 40px;font-size:15px;line-height:1.55}#lp.on{display:block}#lp .x{float:right;padding:2px 10px}#lp .bx{border-left:4px solid;padding:2px 0 2px 10px;margin:10px 0}#lp .bx.h{border-color:#7cc4ff}#lp .bx.c{border-color:#9fd88f}#lp .bx.j{border-color:#f0a07a}#lp .bx .l{display:block;font-size:12px;font-weight:700;letter-spacing:.06em}#lp .bx.h .l{color:#7cc4ff}#lp .bx.c .l{color:#9fd88f}#lp .bx.j .l{color:#f0a07a}#lp .jp{display:inline-block;padding:3px 9px;margin:2px 6px 2px 0;font-size:13px;border:1px solid var(--ac);border-radius:8px;background:transparent;color:var(--ac)}#lp .kos{color:var(--mu)}#lp small{font-family:var(--mono);font-size:12px;word-break:break-all}#lp h4{margin:12px 0 4px;font-size:12px;color:var(--mu);font-weight:600}#pl.on{border-color:#ff9f1c;color:#ff9f1c}';
document.head.appendChild(s)})();

const KID={div:'Kotak pembungkus',span:'Pembungkus teks kecil',p:'Paragraf teks',h1:'Judul besar',h2:'Judul',h3:'Sub-judul',h4:'Sub-judul kecil',button:'Tombol',a:'Tautan',img:'Gambar',ul:'Daftar',ol:'Daftar bernomor',li:'Satu isi daftar',input:'Kolom isian',textarea:'Kotak tulis',select:'Pilihan menurun',label:'Label isian',form:'Formulir',svg:'Gambar vektor (SVG)',path:'Garis gambar (SVG)',table:'Tabel',tr:'Baris tabel',td:'Sel tabel',th:'Judul kolom tabel',nav:'Bilah navigasi',header:'Bagian kepala',footer:'Bagian kaki',main:'Isi utama',section:'Satu bagian halaman',article:'Satu kartu/artikel',aside:'Panel samping',canvas:'Kanvas gambar',video:'Video',audio:'Audio',body:'Seluruh isi halaman',strong:'Teks tebal',em:'Teks miring',small:'Teks kecil',b:'Teks tebal',i:'Teks miring atau ikon',hr:'Garis pemisah',br:'Pindah baris'};
let PL=on;

/* 1) beri tiap tag nomor baris (hanya saat Mode Belajar Preview menyala) */
function annot(src){
  let last=0,line=1;
  return src.replace(/<!--[\s\S]*?-->|<(script|style)\b(?:"[^"]*"|'[^']*'|[^>"'])*>[\s\S]*?<\/\1\s*>|<([a-zA-Z][\w:-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/gi,(m,blk,tn,at,off)=>{
    if(!tn||/^(html|head|meta|title|link|base)$/i.test(tn))return m;
    line+=(src.slice(last,off).match(/\n/g)||[]).length;last=off;
    return'<'+tn+' data-kl="'+line+'"'+at+'>'})}

/* 2) skrip yang berjalan DI DALAM Preview: menyorot dan melapor elemen yang disentuh */
const LEARN=function(){
  var box=document.createElement('div'),lab=document.createElement('div'),st=document.createElement('style');
  st.textContent='#__kb{position:fixed;pointer-events:none;border:3px solid #ff9f1c;background:rgba(255,159,28,.2);border-radius:4px;z-index:2147483647;box-sizing:border-box;display:none}#__kb.p{animation:__kp .5s ease-out}@keyframes __kp{0%{box-shadow:0 0 0 0 rgba(255,159,28,.9)}100%{box-shadow:0 0 0 18px rgba(255,159,28,0)}}#__kt{position:fixed;pointer-events:none;background:#ff9f1c;color:#000;font:700 12px/1 monospace;padding:4px 7px;border-radius:5px;z-index:2147483647;white-space:nowrap;display:none}';
  box.id='__kb';lab.id='__kt';
  document.documentElement.appendChild(st);document.documentElement.appendChild(box);document.documentElement.appendChild(lab);
  var sel=null;
  function name(el){var s=el.tagName.toLowerCase();if(el.id)s+='#'+el.id;var c=(el.getAttribute('class')||'').trim().split(/\s+/).filter(Boolean);if(c.length)s+='.'+c[0];return s}
  function place(el,pulse){var r=el.getBoundingClientRect();box.style.display='block';box.style.left=r.left+'px';box.style.top=r.top+'px';box.style.width=r.width+'px';box.style.height=r.height+'px';
    lab.textContent=name(el);lab.style.display='block';var ty=r.top-24;if(ty<2)ty=r.bottom+4;lab.style.top=ty+'px';lab.style.left=Math.max(2,Math.min(r.left,innerWidth-lab.offsetWidth-2))+'px';
    if(pulse){box.classList.remove('p');void box.offsetWidth;box.classList.add('p')}}
  function path(a){var p=[];while(a&&a!==document.body&&a.parentElement){p.unshift([].indexOf.call(a.parentElement.children,a));a=a.parentElement}return p}
  function rules(el){var out=[];
    function walk(list,media){for(var i=0;i<list.length;i++){var r=list[i];
      if(r.type===1){try{if(el.matches(r.selectorText))out.push({s:r.selectorText,c:r.style.cssText.slice(0,160),m:media})}catch(e){}}
      else if(r.type===4){try{if(!window.matchMedia||matchMedia(r.media.mediaText).matches)walk(r.cssRules,r.media.mediaText)}catch(e){}}
      else if(r.type===12&&r.cssRules){walk(r.cssRules,media)}}}
    for(var k=0;k<document.styleSheets.length;k++){try{walk(document.styleSheets[k].cssRules,'')}catch(e){}}
    return out}
  function send(el){
    var kl=null,own=false,n=el;while(n&&n.getAttribute){var v=n.getAttribute('data-kl');if(v){kl=+v;own=(n===el);break}n=n.parentElement}
    var cl=(el.getAttribute('class')||'').trim().split(/\s+/).filter(Boolean),r=el.getBoundingClientRect(),ch=[],a=el;
    while(a&&a!==document.documentElement){ch.unshift({n:name(a),p:path(a)});a=a.parentElement}
    var ev=[];for(var i=0;i<el.attributes.length;i++){var at=el.attributes[i];if(/^on/i.test(at.name))ev.push(at.name+'="'+at.value.slice(0,50)+'"')}
    var tx=[].filter.call(el.childNodes,function(x){return x.nodeType===3}).map(function(x){return x.textContent}).join(' ').replace(/\s+/g,' ').trim().slice(0,50);
    parent.postMessage({k:'kodeku-pick',tag:el.tagName.toLowerCase(),id:el.id||'',cl:cl,txt:tx,kl:kl,own:own,rect:[r.left,r.top,r.width,r.height],vp:[innerWidth,innerHeight],rules:rules(el).slice(0,40),inline:el.getAttribute('style')||'',ev:ev,ch:ch.slice(-6)},'*')}
  function pick(el){sel=el;place(el,true);send(el)}
  function tgt(e){var t=e.target;if(t&&t.nodeType!==1)t=t.parentElement;return(t&&t!==box&&t!==lab&&t!==document.documentElement)?t:null}
  addEventListener('pointerdown',function(e){var t=tgt(e);if(t)place(t,false)},true);
  addEventListener('pointermove',function(e){if(e.pointerType==='mouse'){var t=tgt(e);if(t)place(t,false)}},true);
  addEventListener('pointercancel',function(){if(sel)place(sel);else{box.style.display=lab.style.display='none'}},true);
  addEventListener('click',function(e){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();var t=tgt(e);if(t)pick(t)},true);
  ['mouseup','dblclick','submit','contextmenu'].forEach(function(n){addEventListener(n,function(e){e.preventDefault();e.stopPropagation()},true)});
  addEventListener('scroll',function(){if(sel&&document.contains(sel))place(sel)},true);
  addEventListener('resize',function(){if(sel)place(sel)});
  addEventListener('message',function(e){var d=e.data;if(!d||d.k!=='kodeku-cmd')return;
    if(d.c==='select'){var el=document.body;for(var i=0;i<d.p.length&&el;i++)el=el.children[d.p[i]];if(el){if(el.scrollIntoView)el.scrollIntoView({block:'nearest'});pick(el)}}
    if(d.c==='clear'){sel=null;box.style.display=lab.style.display='none'}})
};

/* 3) pasang ke Preview */
const _prep=prep;
prep=function(h){let r=_prep(h);if(!PL)return r;
  try{r=annot(r)}catch(e){}
  const i=r.toLowerCase().lastIndexOf('</body>'),sc='<script>('+LEARN.toString()+')()<\/script>';
  return i>-1?r.slice(0,i)+sc+r.slice(i):r+sc};

/* 4) kartu penjelasan di bawah Preview */
const lp=document.createElement('div');lp.id='lp';$('#pw').after(lp);
const pbb=document.createElement('button');pbb.id='pl';pbb.textContent='🔎 Belajar';pbb.setAttribute('aria-label','Mode Belajar di Preview');
$('#pb').insertBefore(pbb,$('#pb .sp'));
function plUI(){pbb.classList.toggle('on',PL);if(!PL){lp.classList.remove('on');lp.innerHTML=''}fit()}
pbb.onclick=()=>{PL=!PL;plUI();if(view==='prev')run()};
plUI();
const jb=(f,l)=>'<button class="jp" data-j="'+E(f)+'|'+l+'">'+E(f)+' · baris '+l+'</button>';
function ruleLine(sel,media){
  const nz=s=>s.replace(/\s*([,>+~{}:;])\s*/g,'$1').replace(/\s+/g,' ').trim(),segs=sel.split(',').map(nz);let hit=null;
  files.forEach(f=>{const ks=kinds(f);f.content.split('\n').forEach((line,i)=>{
    if(ks[i]!=='css'||(hit&&!media))return;const t=nz(line);
    if(segs.some(s=>new RegExp('(^|[{};,])'+rx(s)+'(?=[,{])').test(t)))hit={f:f.name,l:i+1}})});
  return hit}
function kartu(d){
  const nm=d.tag+(d.id?'#'+d.id:'')+(d.cl.length?'.'+d.cl[0]:'');
  let h='<button class="x" id="lpx" aria-label="Tutup">×</button><b style="font-family:var(--mono);color:#ff9f1c;font-size:17px">📍 '+E(nm)+'</b>'+
    '<p style="margin:2px 0">'+E(KID[d.tag]||(own(H,d.tag)?H[d.tag][0]:'Elemen <'+d.tag+'>'))+(d.txt?'. Tulisannya: “'+E(d.txt)+'”':'')+'</p>';
  let loc=d.kl!=null?where(d.kl):null;
  h+='<div class="bx h"><span class="l">KERANGKA · HTML</span>';
  if(loc&&d.own)h+='Elemen ini ditulis di '+jb(loc.f,loc.l);
  else if(loc)h+='Elemen ini <b>dibuat oleh JavaScript</b>, jadi tidak ada tulisannya di HTML. Wadah terdekatnya ada di '+jb(loc.f,loc.l);
  else h+='Elemen ini dibuat oleh JavaScript dan wadahnya tidak ditemukan di HTML.';
  h+='</div>';
  const seen={};let rl=d.rules.filter(r=>{const k=r.s+'|'+r.m;if(seen[k])return false;return seen[k]=1});
  rl.sort((a,b)=>(/[.#]/.test(b.s)?1:0)-(/[.#]/.test(a.s)?1:0));
  h+='<div class="bx c"><span class="l">DANDANAN · CSS</span>';
  rl.slice(0,8).forEach(r=>{const L=ruleLine(r.s,r.m);h+='<div style="margin-bottom:6px"><b style="font-size:14px;color:#9fd88f">'+E(r.s)+'</b>'+(r.m?' <span class="kos">(hanya untuk layar: '+E(r.m)+')</span>':'')+(L?' '+jb(L.f,L.l):'')+'<br><small class="kos">'+E(r.c)+'</small></div>'});
  if(rl.length>8)h+='<span class="kos">+'+(rl.length-8)+' aturan lain</span><br>';
  if(d.inline)h+='<div>Gaya langsung di tag (style="..."): <small>'+E(d.inline)+'</small></div>';
  if(!rl.length&&!d.inline)h+='<span class="kos">Tidak ada aturan CSS khusus yang mengenai elemen ini.</span>';
  h+='</div>';
  const js=[],sj={};
  d.cl.forEach(c=>refs('class',c).js.forEach(x=>{const k=x.f+x.l;if(!sj[k]){sj[k]=1;js.push(x)}}));
  if(d.id)refs('id',d.id).js.forEach(x=>{const k=x.f+x.l;if(!sj[k]){sj[k]=1;js.push(x)}});
  if(!d.own){const re=new RegExp('<'+rx(d.tag)+'[\\s>/]');
    files.forEach(f=>{const ks=kinds(f);f.content.split('\n').forEach((line,i)=>{if(ks[i]!=='js'||!re.test(line))return;const k=f.name+(i+1);if(!sj[k]&&js.length<12){sj[k]=1;js.push({f:f.name,l:i+1,t:line.trim().slice(0,70)})}})})}
  h+='<div class="bx j"><span class="l">AKSI · JAVASCRIPT</span>';
  if(d.ev.length)h+='<div>Di tag ini ada <small>'+E(d.ev.join(' '))+'</small>: saat disentuh, JS di dalamnya dijalankan.</div>';
  js.slice(0,5).forEach(x=>{h+='<div style="margin-bottom:6px">'+jb(x.f,x.l)+'<br><small class="kos">'+E(x.t)+'</small></div>'});
  if(js.length>5)h+='<span class="kos">+'+(js.length-5)+' baris lain</span><br>';
  if(!js.length&&!d.ev.length)h+='<span class="kos">Tidak ada JavaScript yang menyebut elemen ini.</span>';
  h+='</div>';
  h+='<h4>INDUKNYA (ketuk untuk memilih yang lebih besar)</h4>'+d.ch.map((c,i)=>'<button class="jp" data-p="'+c.p.join(',')+'" data-e="'+(c.p.length)+'">'+E(c.n)+'</button>').join('<span class="kos">›</span>');
  return h}
addEventListener('message',e=>{const d=e.data;if(!d||d.k!=='kodeku-pick'||e.source!==$('#fr').contentWindow||!PL)return;
  try{lp.innerHTML=kartu(d)}catch(x){lp.innerHTML='<span class="kos">Gagal membaca elemen: '+E(String(x.message))+'</span>'}
  lp.classList.add('on');lp.scrollTop=0;fit()});
lp.addEventListener('click',e=>{
  const b=e.target.closest('[data-j]');if(b){const i=b.dataset.j.lastIndexOf('|');lp.classList.remove('on');fit();jump(b.dataset.j.slice(0,i),+b.dataset.j.slice(i+1));return}
  const c=e.target.closest('[data-p]');if(c){const p=c.dataset.p?c.dataset.p.split(',').map(Number):[];$('#fr').contentWindow.postMessage({k:'kodeku-cmd',c:'select',p},'*');return}
  if(e.target.id==='lpx'){lp.classList.remove('on');try{$('#fr').contentWindow.postMessage({k:'kodeku-cmd',c:'clear'},'*')}catch(x){}fit()}});
