/* ===== MODE BELAJAR TAHAP 2: teks lebih besar + CSS / HTML / JS saling terhubung ===== */
(()=>{const s=document.createElement('style');
// Ubah angka di bawah kalau mau teks lebih besar/kecil: 16px = ukuran tulisan penjelasan
s.textContent='#bl{max-height:50%;font-size:16px;line-height:1.6;padding:12px 14px}#bl b{font-size:17px}#bl code{font-size:14px;line-height:1.5;padding:8px 10px}#bl li{margin-bottom:7px}#bl h4{font-size:13px;margin-top:16px}#bl .jp{display:inline-block;padding:4px 10px;margin:2px 6px 2px 0;font-size:14px;border:1px solid var(--ac);border-radius:8px;background:transparent;color:var(--ac)}#bl .hub{margin-top:14px;padding-top:4px;border-top:1px dashed var(--ln)}#bl .kos{color:var(--mu)}';
document.head.appendChild(s)})();


/* kamus CSS tambahan (singkatan yang sering dipakai) */
Object.assign(CX,{
font:['Singkatan: mengatur huruf sekaligus. Urutan: tebal ukuran jenis-huruf. Contoh 600 .95rem = tebal 600, ukuran .95rem.','font: 600 16px sans-serif;'],
'grid-column':['Elemen grid mulai/berakhir di kolom ke berapa. span 2 = lebar 2 kolom.','grid-column: span 2;'],
'grid-row':['Elemen grid mulai/berakhir di baris ke berapa.','grid-row: span 2;'],
'place-items':['Singkatan: posisi isi di grid/flex (tegak dan datar sekaligus).','place-items: center;'],
'place-content':['Singkatan: posisi seluruh isi dalam kotak.','place-content: center;'],
'align-self':['Posisi SATU elemen saja di dalam kotak flex/grid.','align-self: center;'],
'justify-self':['Posisi datar satu elemen di dalam grid.','justify-self: end;'],
order:['Urutan tampil elemen flex/grid. Angka kecil tampil lebih dulu.','order: 2;'],
'flex-grow':['Seberapa mau elemen melebar mengisi sisa ruang.','flex-grow: 1;'],
'flex-shrink':['Seberapa mau elemen mengecil kalau ruang sempit.','flex-shrink: 0;'],
'flex-basis':['Ukuran awal elemen flex sebelum membagi ruang.','flex-basis: 200px;'],
'row-gap':['Jarak antar BARIS di flex/grid.','row-gap: 10px;'],
'column-gap':['Jarak antar KOLOM di flex/grid.','column-gap: 10px;'],
'margin-inline':['Jarak LUAR kiri dan kanan sekaligus.','margin-inline: auto;'],
'padding-inline':['Jarak DALAM kiri dan kanan sekaligus.','padding-inline: 16px;'],
'margin-block':['Jarak LUAR atas dan bawah sekaligus.','margin-block: 10px;'],
'padding-block':['Jarak DALAM atas dan bawah sekaligus.','padding-block: 10px;'],
'text-shadow':['Bayangan pada tulisan.','text-shadow: 0 1px 2px #0006;'],
'text-indent':['Menjorokkan baris pertama paragraf.','text-indent: 2em;'],
'-webkit-line-clamp':['Memotong teks setelah sekian baris (dengan ...).','-webkit-line-clamp: 2;'],
translate:['Menggeser elemen tanpa mengubah tempat aslinya.','translate: 10px 0;'],
rotate:['Memutar elemen.','rotate: 45deg;'],
scale:['Memperbesar/memperkecil elemen.','scale: 1.2;'],
'outline-offset':['Jarak garis outline dari tepi elemen.','outline-offset: 2px;'],
'touch-action':['Gerakan sentuh yang diizinkan pada elemen.','touch-action: manipulation;'],
'overscroll-behavior':['Mencegah halaman ikut bergulir saat isi sudah mentok.','overscroll-behavior: contain;'],
'writing-mode':['Arah penulisan teks (mendatar atau tegak).','writing-mode: vertical-rl;'],
columns:['Membagi teks menjadi beberapa kolom seperti koran.','columns: 2;'],
'table-layout':['Cara tabel menghitung lebar kolom.','table-layout: fixed;'],
isolation:['Membuat elemen jadi tumpukan sendiri agar z-index tidak bocor.','isolation: isolate;'],
mask:['Menyembunyikan sebagian elemen memakai bentuk/gambar.','mask: url(bentuk.svg);'],
transform:['Menggeser, memutar, atau memperbesar elemen.','transform: scale(1.1);']});

const rx=n=>n.replace(/[-\/\\^$*+?.()|[\]{}]/g,'\\$&');
function kinds(f){ // tiap baris file ini termasuk html / css / js ?
  const n=f.name.toLowerCase(),L=f.content.split('\n');
  if(/\.css$/.test(n))return L.map(()=>'css');
  if(/\.(js|json)$/.test(n))return L.map(()=>'js');
  if(!/\.html?$/.test(n))return L.map(()=>'x');
  let st='html';
  return L.map(l=>{const lo=l.toLowerCase();let k=st;
    if(st==='html'){
      if(/<style\b/.test(lo)){k='css';st=/<\/style/.test(lo.slice(lo.indexOf('<style')))?'html':'css'}
      else if(/<script\b/.test(lo)&&!/<script[^>]*\bsrc=/.test(lo)){k='js';st=/<\/script/.test(lo.slice(lo.indexOf('<script')))?'html':'js'}}
    else if(/<\/(style|script)/.test(lo))st='html';
    return k})}
function hasClass(line,n){return[...line.matchAll(/class\s*=\s*\\?["']([^"']*)["']/g)].some(m=>m[1].split(/\s+/).includes(n))}
function refs(k,n){ // cari semua tempat nama ini dipakai di SEMUA file
  const r={html:[],css:[],js:[]},e=rx(n);
  files.forEach(f=>{const ks=kinds(f);
    f.content.split('\n').forEach((line,i)=>{const kd=ks[i];let ok=false;
      if(k==='class'){
        if(kd==='html')ok=hasClass(line,n);
        else if(kd==='css'){const part=line.split('{')[0];ok=(line.includes('{')||/,\s*$/.test(line.trim()))&&new RegExp('\\.'+e+'(?![\\w-])').test(part)}
        else if(kd==='js')ok=hasClass(line,n)||(/classList|className|querySelector|getElementsByClassName|closest|matches/.test(line)&&new RegExp('[\'"`.\\s(,]'+e+'(?![\\w-])').test(line))}
      else if(k==='id'){
        if(kd==='html')ok=new RegExp('\\bid\\s*=\\s*\\\\?["\']'+e+'["\']').test(line);
        else if(kd==='css'){const part=line.split('{')[0];ok=(line.includes('{')||/,\s*$/.test(line.trim()))&&new RegExp('#'+e+'(?![\\w-])').test(part)}
        else if(kd==='js')ok=new RegExp('getElementById\\(\\s*["\'`]'+e+'["\'`]|["\'`]#'+e+'(?![\\w-])').test(line)}
      else if(k==='defvar'){if(kd==='css')ok=new RegExp(e+'\\s*:').test(line)}
      else if(k==='usevar'){if(kd==='css')ok=new RegExp('var\\(\\s*'+e+'\\b').test(line)}
      if(ok){const o=kd==='x'?null:r[kd];if(o)o.push({f:f.name,l:i+1,t:line.trim().slice(0,70)})}})});
  return r}
const NM={html:'HTML',css:'CSS',js:'JS'};
function daftar(list,label){
  if(!list.length)return'<li>'+label+': <span class="kos">belum ditemukan</span></li>';
  const more=list.length>5?' <span class="kos">(+'+(list.length-5)+' lagi)</span>':'';
  return'<li>'+label+': '+list.slice(0,5).map(x=>'<button class="jp" data-j="'+E(x.f)+'|'+x.l+'">'+E(x.f)+' · baris '+x.l+'</button>').join('')+more+
    '<br><small class="kos">'+E(list[0].t)+'</small></li>'}
function blokNama(names,show,pesan){
  if(!names.length)return'';
  let o='<h4>TERHUBUNG KE MANA?</h4><p class="kos" style="font-size:14px">'+pesan+'</p>';
  names.forEach(x=>{const r=refs(x.k,x.n);
    o+='<p style="margin-bottom:0"><b class="on2">'+(x.k==='class'?'.':'#')+E(x.n)+'</b> <small class="kos">'+(x.k==='class'?'class':'id')+'</small></p><ul>'+show.map(s=>daftar(r[s],NM[s])).join('')+'</ul>'});
  return o}
function uniq(a){const s={};return a.filter(x=>{const k=x.k+x.n;if(s[k])return false;return s[k]=1})}
function sambungFile(){ // file ini dipasang oleh HTML yang mana?
  const f=files[cur].name,n=f.split('/').pop(),r=[];
  if(!/\.(css|js)$/i.test(f))return'';
  const re=/\.css$/i.test(f)?new RegExp('<link[^>]*href\\s*=\\s*["\'](?:\\.?/)?'+rx(f)+'["\']','i'):new RegExp('<script[^>]*src\\s*=\\s*["\'](?:\\.?/)?'+rx(f)+'["\']','i');
  files.forEach(h=>{if(/\.html?$/i.test(h.name))h.content.split('\n').forEach((l,i)=>{if(re.test(l))r.push({f:h.name,l:i+1,t:l.trim().slice(0,70)})})});
  return'<h4>FILE INI DIPASANG OLEH</h4><ul>'+(r.length?daftar(r,'HTML'):'<li><span class="kos">Belum ada HTML yang memasang file ini. Tambahkan di &lt;head&gt;: '+(/\.css$/i.test(f)?E('<link rel="stylesheet" href="'+n+'">'):E('<script src="'+n+'"><\/script>'))+'</span></li>')+'</ul>'}

function cssSel(t,q){
  const D=/[{};]/;let a=q-1;while(a>=0&&!D.test(t[a]))a--;
  let b=q;while(b<t.length&&!D.test(t[b]))b++;
  let open=-1;
  if(t[b]==='{')open=b;
  else{let d=0;for(let i=a;i>=0;i--){if(t[i]==='}')d++;else if(t[i]==='{'){if(d===0){open=i;break}d--}}}
  if(open<0)return null;
  let ss=open-1;while(ss>=0&&!D.test(t[ss]))ss--;
  return{sel:t.slice(ss+1,open).replace(/\/\*[\s\S]*?\*\//g,'').trim(),decl:t.slice(a+1,b).trim()}}
function hubungan(c,v,p){
  let o='';
  if(c==='css'){
    const [s,e]=bounds(v,p,'css'),r=cssSel(v.slice(s,e),p-s);if(!r||!r.sel||r.sel[0]==='@')return'';
    const nm=[];(r.sel.match(/\.[A-Za-z_][\w-]*/g)||[]).forEach(x=>nm.push({k:'class',n:x.slice(1)}));
    (r.sel.match(/#[A-Za-z_][\w-]*/g)||[]).forEach(x=>nm.push({k:'id',n:x.slice(1)}));
    o+=blokNama(uniq(nm).slice(0,4),['html','js'],'Aturan CSS ini hanya bekerja kalau ada elemen HTML (atau JavaScript) yang memakai nama yang sama. Ketuk tombol untuk melompat ke barisnya.');
    const d=r.decl,vm=d.match(/var\(\s*(--[\w-]+)/),dm=d.match(/^\s*(--[\w-]+)\s*:/);
    if(vm){const x=refs('defvar',vm[1]);o+='<h4>VARIABEL '+E(vm[1])+' DIBUAT DI</h4><ul>'+daftar(x.css,'CSS')+'</ul>'}
    else if(dm){const x=refs('usevar',dm[1]);o+='<h4>VARIABEL '+E(dm[1])+' DIPAKAI DI</h4><ul>'+daftar(x.css,'CSS')+'</ul>'}
    if(/\.css$/i.test(files[cur].name))o+=sambungFile();
  }else if(c==='html'){
    const q=Math.max(p-1,0),lt=v.lastIndexOf('<',q),gt=v.lastIndexOf('>',q);if(!(lt>-1&&lt>gt))return'';
    let end=v.indexOf('>',p);end=end<0?v.length:end+1;const tag=v.slice(lt,end),nm=[];let m;
    const cm=tag.match(/\bclass\s*=\s*["']([^"']*)["']/);if(cm)cm[1].split(/\s+/).filter(Boolean).forEach(x=>nm.push({k:'class',n:x}));
    const im=tag.match(/\bid\s*=\s*["']([^"']*)["']/);if(im&&im[1])nm.push({k:'id',n:im[1]});
    o+=blokNama(uniq(nm).slice(0,4),['css','js'],'CSS memberi tampilan pada elemen ini lewat nama class/id yang sama. JavaScript bisa mencari dan mengubahnya lewat nama itu juga.');
    const fm=tag.match(/^<(link|script)\b[^>]*\b(?:href|src)\s*=\s*["']([^"']+)["']/i);
    if(fm&&!/^https?:|^\/\//i.test(fm[2])){const nmf=fm[2].replace(/^\.?\//,''),ix=files.findIndex(x=>x.name===nmf);
      o+='<h4>TERSAMBUNG KE FILE</h4><ul><li>'+(ix>=0?'<button class="jp" data-j="'+E(nmf)+'|1">'+E(nmf)+'</button> <span class="kos">'+(/css$/i.test(nmf)?'berisi CSS (tampilan)':'berisi JavaScript (aksi)')+'</span>':'<b>'+E(nmf)+'</b> <span class="kos">belum ada di editor. Buat file bernama persis begitu lewat menu File.</span>')+'</li></ul>'}
  }else if(c==='js'){
    const [s,e]=bounds(v,p,'js'),t=v.slice(s,e),q=p-s,ls=t.lastIndexOf('\n',q-1)+1;let le=t.indexOf('\n',q);if(le<0)le=t.length;
    const line=t.slice(ls,le),nm=[];let m;
    const g=(re,fn)=>{re.lastIndex=0;while((m=re.exec(line)))fn(m)};
    g(/getElementById\(\s*["'`]([\w-]+)["'`]/g,m=>nm.push({k:'id',n:m[1]}));
    g(/["'`]#([\w-]+)/g,m=>nm.push({k:'id',n:m[1]}));
    g(/querySelector(?:All)?\(\s*["'`]\.([\w-]+)/g,m=>nm.push({k:'class',n:m[1]}));
    g(/(?:classList\.(?:add|remove|toggle|contains|replace)|getElementsByClassName)\(\s*["'`]([\w-]+)["'`]/g,m=>nm.push({k:'class',n:m[1]}));
    g(/className\s*\+?=\s*["'`]([\w-]+)/g,m=>nm.push({k:'class',n:m[1]}));
    g(/class\s*=\s*\\?["']([^"']+)/g,m=>m[1].split(/\s+/).filter(Boolean).forEach(x=>nm.push({k:'class',n:x})));
    o+=blokNama(uniq(nm).slice(0,4),['html','css'],'JavaScript mencari elemen lewat nama id/class. Nama itu harus sama persis dengan yang ada di HTML. Ketuk tombol untuk melompat.');
    if(/\.js$/i.test(files[cur].name))o+=sambungFile();
  }
  return o?'<div class="hub">'+o+'</div>':''}

bl.addEventListener('click',e=>{const b=e.target.closest('[data-j]');if(!b)return;
  const i=b.dataset.j.lastIndexOf('|');bl.classList.remove('on');jump(b.dataset.j.slice(0,i),+b.dataset.j.slice(i+1))});

function tampil(){
  if(!on||view!=='edit'){bl.classList.remove('on');return}
  const v=ta.value,p=ta.selectionStart,c=ctx(v,p);
  if(!c){bl.classList.remove('on');return}
  let h=null;try{h=c==='css'?pCss(v,p):c==='js'?pJs(v,p):pHtml(v,p)}catch(x){h=null}
  if(!h){bl.classList.remove('on');return}
  try{h+=hubungan(c,v,p)}catch(x){}
  bl.innerHTML='<button class="x" id="blx" aria-label="Tutup">×</button>'+h;
  bl.scrollTop=0;bl.classList.add('on')}
