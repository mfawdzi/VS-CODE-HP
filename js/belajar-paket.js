/* ===== MODE BELAJAR PAKET: ketuk kode -> tampil 1 paket + penjelasan ===== */
(()=>{const s=document.createElement('style');
s.textContent='#bl mark{background:var(--ac);color:#000;border-radius:3px;padding:0 2px}#bl ul{margin:4px 0 0;padding-left:18px}#bl li{margin-bottom:3px}#bl h4{margin:12px 0 0;font-size:12px;color:var(--mu);font-weight:600}#bl .on2{color:var(--ac)}';
document.head.appendChild(s)})();

/* --- kamus tambahan (tambah sendiri di sini kapan saja) --- */
const SISI={top:'ATAS',right:'KANAN',bottom:'BAWAH',left:'KIRI'};
const CX={
top:['Jarak dari sisi ATAS (dipakai bersama position).','top: 0;'],
bottom:['Jarak dari sisi BAWAH (dipakai bersama position).','bottom: 0;'],
left:['Jarak dari sisi KIRI (dipakai bersama position).','left: 10px;'],
right:['Jarak dari sisi KANAN (dipakai bersama position).','right: 10px;'],
inset:['Jarak dari keempat sisi sekaligus (atas, kanan, bawah, kiri).','inset: 0;'],
'min-height':['Tinggi paling KECIL yang dijaga elemen.','min-height: 100px;'],
'max-height':['Tinggi paling BESAR yang boleh dicapai elemen.','max-height: 300px;'],
'min-width':['Lebar paling KECIL yang dijaga elemen.','min-width: 100px;'],
'flex-wrap':['Kalau isi flex tidak muat, boleh turun ke baris baru (wrap).','flex-wrap: wrap;'],
'grid-template-columns':['Membagi grid menjadi kolom. 1fr = satu bagian ruang.','grid-template-columns: 1fr 1fr;'],
'grid-template-rows':['Membagi grid menjadi baris.','grid-template-rows: auto 1fr;'],
'aspect-ratio':['Perbandingan lebar:tinggi elemen, misal 4/5.','aspect-ratio: 16/9;'],
content:['Isi tambahan untuk ::before atau ::after.','content: "";'],
'text-decoration':['Garis pada teks: underline, line-through, none.','text-decoration: none;'],
'text-transform':['Mengubah huruf: uppercase (BESAR), lowercase (kecil).','text-transform: uppercase;'],
'text-overflow':['Cara menampilkan teks yang kepanjangan, misal ellipsis (...).','text-overflow: ellipsis;'],
'letter-spacing':['Jarak antar huruf.','letter-spacing: 1px;'],
'white-space':['Cara teks turun baris: nowrap (tidak turun), pre-wrap (ikut enter).','white-space: nowrap;'],
'word-break':['Cara memotong kata panjang agar tidak keluar kotak.','word-break: break-all;'],
'object-fit':['Cara gambar mengisi kotaknya: cover (penuh), contain (utuh).','object-fit: cover;'],
animation:['Menjalankan animasi yang dibuat dengan @keyframes.','animation: gerak 1s infinite;'],
filter:['Efek pada tampilan: blur, kecerahan, dll.','filter: blur(4px);'],
'backdrop-filter':['Efek (misal blur) pada apa yang ada DI BELAKANG elemen.','backdrop-filter: blur(6px);'],
'list-style':['Bentuk titik pada daftar ul/ol. none = tanpa titik.','list-style: none;'],
outline:['Garis di luar tepi (mirip border, tidak makan tempat).','outline: 2px solid blue;'],
'pointer-events':['none = elemen tidak bisa diketuk/diklik.','pointer-events: none;'],
'user-select':['Boleh atau tidaknya teks diblok/dipilih.','user-select: none;'],
visibility:['hidden = tidak terlihat tapi tempatnya tetap ada.','visibility: hidden;'],
float:['Mengapungkan elemen ke kiri atau kanan (cara lama).','float: left;'],
'vertical-align':['Posisi tegak elemen sejajar teks.','vertical-align: middle;'],
'font-style':['Gaya huruf: normal atau italic (miring).','font-style: italic;'],
resize:['Boleh tidaknya kotak ditarik untuk diubah ukurannya.','resize: none;'],
appearance:['Menghilangkan tampilan bawaan browser pada tombol/isian.','appearance: none;'],
'scroll-behavior':['smooth = gulir halus saat pindah posisi.','scroll-behavior: smooth;'],
'accent-color':['Warna utama pada checkbox, radio, dll.','accent-color: teal;'],
'color-scheme':['Memberi tahu browser: tema terang atau gelap.','color-scheme: dark;'],
fill:['Warna isi gambar SVG.','fill: red;'],
stroke:['Warna garis gambar SVG.','stroke: black;'],
'clip-path':['Memotong elemen menjadi bentuk tertentu.','clip-path: circle(50%);'],
'will-change':['Memberi tahu browser bahwa properti ini akan berubah (agar mulus).','will-change: transform;'],
'border-collapse':['collapse = garis tabel menyatu.','border-collapse: collapse;']};
const VAL={
flex:'isi di dalamnya berjajar (kiri-kanan atau atas-bawah).',grid:'isi di dalamnya diatur seperti tabel (baris dan kolom).',
block:'elemen memakai satu baris penuh.','inline-block':'sejajar teks, tapi ukurannya bisa diatur.',inline:'mengalir seperti teks biasa.',
none:'tidak ada / disembunyikan.',center:'rata TENGAH.',left:'sisi KIRI.',right:'sisi KANAN.',top:'sisi ATAS.',bottom:'sisi BAWAH.',
start:'awal.',end:'akhir.','space-between':'isi disebar, sisa ruang di ANTARA isi.','space-around':'isi disebar, sisa ruang di sekeliling isi.',
'space-evenly':'isi disebar rata.',wrap:'boleh turun ke baris baru.',nowrap:'dilarang turun baris.',column:'tersusun menurun.',row:'tersusun menyamping.',
solid:'garis lurus penuh.',dashed:'garis putus-putus.',dotted:'garis titik-titik.',bold:'huruf TEBAL.',normal:'standar / bawaan.',italic:'huruf miring.',
absolute:'posisi bebas, menempel ke induk yang "relative".',relative:'posisi relatif ke tempat aslinya.',fixed:'menempel di layar, tidak ikut digulir.',
sticky:'ikut gulir lalu menempel di tepi.',static:'posisi normal.',auto:'dihitung otomatis oleh browser.',hidden:'disembunyikan / dipotong.',
scroll:'bisa digulir.',visible:'terlihat.',pointer:'kursor berbentuk tangan.',inherit:'ikut nilai milik induknya.',transparent:'bening.',
cover:'menutup penuh kotak.',contain:'muat utuh di dalam kotak.',uppercase:'HURUF BESAR.',underline:'bergaris bawah.',ellipsis:'dipotong jadi "...".',
'pre-wrap':'enter dan spasi dipertahankan.','no-repeat':'tidak diulang.',repeat:'diulang.',stretch:'diregangkan memenuhi ruang.',baseline:'sejajar dasar tulisan.',
'border-box':'padding dan border dihitung di dalam lebar.',pre:'teks apa adanya.',smooth:'halus.',infinite:'berulang terus.',ease:'mulai-akhir pelan, tengah cepat.',
linear:'kecepatan tetap.',both:'dua-duanya.',all:'semua.',dark:'tema gelap.',light:'tema terang.',medium:'sedang.',thin:'tipis.',thick:'tebal.'};
const SIM={
'=>':'Panah function: cara singkat menulis function. (a) => a*2 artinya function yang mengembalikan a dikali 2.',
'===':'Sama persis (nilai dan jenisnya). Hasilnya benar/salah.','==':'Sama nilainya (kurang ketat dari ===).',
'!==':'TIDAK sama persis.','!=':'Tidak sama nilainya.','&&':'DAN: benar jika kedua sisi benar.','||':'ATAU: benar jika salah satu sisi benar.',
'!':'TIDAK: membalik benar menjadi salah, dan sebaliknya.','=':'Mengisi nilai. a = 5 artinya a diisi dengan 5.',
'+=':'Tambah ke nilai sekarang. n += 2 sama dengan n = n + 2.','-=':'Kurangi dari nilai sekarang.','++':'Tambah 1.','--':'Kurangi 1.',
'+':'Tambah angka, atau gabung teks.','-':'Kurang.','*':'Kali.','/':'Bagi.','%':'Sisa bagi. 7 % 2 = 1.',
'>':'Lebih besar dari.','<':'Lebih kecil dari.','>=':'Lebih besar atau sama dengan.','<=':'Lebih kecil atau sama dengan.',
'?':'Bagian dari pilihan singkat: syarat ? jikaBenar : jikaSalah.',':':'Pemisah nama dan isinya (di objek), atau bagian dari pilihan singkat.',
'{':'Pembuka satu blok/paket kode.','}':'Penutup satu blok/paket kode.','(':'Pembuka isi/ argumen.',')':'Penutup isi/ argumen.',
'[':'Pembuka array (daftar) atau pengambil item.',']':'Penutup array (daftar).',';':'Akhir satu perintah.',',':'Pemisah antar item.',
'.':'Titik: masuk ke fitur milik objek di depannya.','...':'Sebar: membuka isi array/objek.'};
const AX={
lang:'Bahasa halaman (id = Indonesia).',charset:'Jenis penulisan huruf. utf-8 = mendukung hampir semua huruf.',name:'Nama sebuah isian/info.',
content:'Isi dari info (dipakai bersama name).',rel:'Hubungan file yang disambung, misal stylesheet.',value:'Isi bawaan sebuah isian atau tombol.',
for:'Menyambung label ke isian lewat id-nya.',action:'Alamat tujuan pengiriman form.',method:'Cara kirim form: get atau post.',
target:'Tempat membuka tautan, misal _blank = tab baru.',width:'Lebar.',height:'Tinggi.',disabled:'Dinonaktifkan: tidak bisa diketuk.',
checked:'Kotak sudah tercentang dari awal.',required:'Isian wajib diisi.',hidden:'Disembunyikan dari tampilan.',multiple:'Boleh memilih banyak.',
accept:'Jenis file yang boleh dipilih.',title:'Teks bantuan yang muncul saat ditunjuk.',tabindex:'Urutan fokus saat tombol Tab ditekan.',
role:'Peran elemen untuk pembaca layar.',autocomplete:'Boleh/tidaknya browser mengisi otomatis.',spellcheck:'Pemeriksa ejaan.',
rows:'Jumlah baris tampak pada kotak teks.',cols:'Jumlah kolom tampak pada kotak teks.',selected:'Pilihan sudah terpilih dari awal.',
viewBox:'Area gambar SVG: x y lebar tinggi.',fill:'Warna isi gambar SVG.',stroke:'Warna garis gambar SVG.',d:'Rangkaian perintah gambar garis (SVG).',
min:'Nilai paling kecil.',max:'Nilai paling besar.',step:'Loncatan nilai.',maxlength:'Jumlah huruf paling banyak.',readonly:'Hanya bisa dibaca.',
autofocus:'Langsung aktif saat halaman dibuka.',defer:'Script jalan setelah halaman selesai dimuat.',async:'Script jalan tanpa menunggu.',
sandbox:'Batasan keamanan untuk iframe.',style:'Gaya CSS langsung pada elemen ini.'};
const POLAH=[[/^on[a-z]+$/,'Event: menjalankan JavaScript saat kejadian ini terjadi (misal onclick = saat diketuk).'],
[/^data-/,'Data tambahan buatan sendiri; bisa dibaca lewat JavaScript.'],[/^aria-/,'Info bantuan untuk pembaca layar (aksesibilitas).']];

function cssInfo(p){
  if(own(C,p))return C[p];if(own(CX,p))return CX[p];
  if(p.startsWith('--'))return['Variabel buatan sendiri: nilai disimpan di sini, dipakai ulang lewat var('+p+').',p+': #ff0;'];
  let m;
  if(m=p.match(/^(margin|padding)-(top|right|bottom|left)$/))return[(m[1]==='margin'?'Jarak LUAR':'Jarak DALAM')+' elemen, sisi '+SISI[m[2]]+' saja.',p+': 10px;'];
  if(m=p.match(/^border-(top|right|bottom|left)$/))return['Garis tepi sisi '+SISI[m[1]]+' saja: tebal, jenis, warna.',p+': 2px solid gray;'];
  if(m=p.match(/^border-(top|bottom)-(left|right)-radius$/))return['Lengkung salah satu sudut saja.',p+': 12px;'];
  if(m=p.match(/^border-(width|style|color)$/))return['Garis tepi: '+{width:'TEBAL',style:'JENIS',color:'WARNA'}[m[1]]+'nya saja.',p+': ...;'];
  if(m=p.match(/^(min|max)-(width|height)$/))return[(m[1]==='min'?'Ukuran paling KECIL':'Ukuran paling BESAR')+' untuk '+(m[2]==='width'?'lebar':'tinggi')+'.',p+': 100px;'];
  const g=[[/^background-/,'Pengaturan tambahan latar belakang (gambar, ulangan, posisi, ukuran).'],[/^font-/,'Pengaturan tambahan huruf (ukuran, tebal, jenis).'],
  [/^text-/,'Pengaturan tambahan tulisan (rata, garis, bayangan).'],[/^grid-/,'Pengaturan tata letak grid (baris/kolom).'],
  [/^flex-/,'Pengaturan susunan flex (arah, bungkus, pembagian ruang).'],[/^(align|justify|place)-/,'Mengatur posisi isi di dalam kotak flex/grid.'],
  [/^transition-/,'Pengaturan tambahan efek perubahan halus.'],[/^animation-/,'Pengaturan tambahan animasi.'],[/^overflow-/,'Cara menangani isi yang melebihi kotak.'],
  [/^border-/,'Pengaturan tambahan garis tepi.'],[/^(-webkit-|-moz-)/,'Versi khusus browser tertentu dari sebuah properti.']];
  for(const [r,d] of g)if(r.test(p))return[d,p+': ...;'];
  return['Properti CSS ini belum ada di kamus. Cari di internet: "CSS '+p+'".',p+': ...;']}

function nilaiInfo(v){
  const h=[],seen={};const add=s=>{if(s&&!seen[s]){seen[s]=1;h.push(s)}};
  if(/!important/.test(v))add('!important = paksa aturan ini menang atas aturan lain.');
  (v.match(/var\(\s*--[\w-]+/g)||[]).forEach(x=>{const n=x.replace(/var\(\s*/,'');add('var('+n+') = pakai variabel '+n+' yang sudah dibuat (biasanya di :root).')});
  if(/calc\(/.test(v))add('calc() = hitung ukuran, boleh campur satuan (misal 100% - 20px).');
  if(/clamp\(|min\(|max\(/.test(v))add('clamp(kecil, ideal, besar) / min() / max() = ukuran yang menyesuaikan layar tapi dibatasi.');
  if(/rgba?\(|hsla?\(/.test(v))add('rgb() / hsl() = warna ditulis lewat angka.');
  if(/url\(/.test(v))add('url() = alamat file (gambar/font).');
  if(/gradient\(/.test(v))add('gradient() = warna yang berubah halus dari satu ke warna lain.');
  if(/repeat\(|minmax\(/.test(v))add('repeat(n, ukuran) = ulangi ukuran n kali. minmax(a,b) = paling kecil a, paling besar b.');
  if(/#[0-9a-f]{3,8}\b/i.test(v))add('#xxxxxx = kode warna (merah, hijau, biru).');
  if(/\d(px)\b/.test(v))add('px = ukuran tetap (pixel).');
  if(/\d\s*rem\b/.test(v))add('rem = ukuran relatif ke huruf dasar halaman.');
  if(/\d\s*em\b/.test(v))add('em = ukuran relatif ke huruf elemen itu.');
  if(/\d%/.test(v))add('% = persen dari ukuran induknya.');
  if(/\d(vh|dvh|svh)\b/.test(v))add('vh = persen tinggi layar. 100vh = setinggi layar.');
  if(/\d(vw)\b/.test(v))add('vw = persen lebar layar.');
  if(/\dch\b/.test(v))add('ch = lebar satu angka 0 pada huruf elemen itu.');
  if(/\dfr\b/.test(v))add('fr = satu bagian dari sisa ruang (grid).');
  if(/\d(ms)\b/.test(v))add('ms = milidetik. 1000ms = 1 detik.');
  else if(/\d(s)\b/.test(v))add('s = detik.');
  if(/\ddeg\b/.test(v))add('deg = derajat putaran.');
  if(/(^|[\s,(])\.?\d+\.?\d*(?![\w%.])/.test(v)&&!/\d(px|rem|em|%|vh|vw|s|ms|deg|fr|ch)/.test(v))add('Angka tanpa satuan: dipakai apa adanya (misal 1 = penuh, 0 = nol).');
  v.toLowerCase().split(/[\s,()\/]+/).forEach(k=>{
    if(!k||!/^[a-z-]+$/.test(k))return;
    if(own(VAL,k))add(k+' = '+VAL[k]);
    else if(window.CSS&&CSS.supports&&CSS.supports('color',k))add(k+' = nama warna.')});
  return h}

function selInfo(s){
  const o=[];
  if(s[0]==='@'){
    if(/^@media/i.test(s))o.push('@media = aturan bersyarat. Isinya hanya berlaku jika syarat dalam kurung terpenuhi (misal lebar layar).');
    else if(/^@keyframes/i.test(s))o.push('@keyframes = membuat animasi bernama. Isinya langkah-langkah perubahan (from/to atau persen).');
    else if(/^@font-face/i.test(s))o.push('@font-face = mendaftarkan font dari file sendiri.');
    else if(/^@import/i.test(s))o.push('@import = memasukkan file CSS lain.');
    else if(/^@supports/i.test(s))o.push('@supports = berlaku hanya jika browser mendukung fiturnya.');
    else o.push('Aturan khusus CSS (diawali @).');
    return o}
  o.push('Selector = NAMA TARGET. Semua pengaturan di dalam { } berlaku untuk elemen yang cocok dengan nama ini.');
  if(s.includes(','))o.push(', (koma) = beberapa target sekaligus; semuanya dapat aturan yang sama.');
  (s.match(/\.[A-Za-z_][\w-]*/g)||[]).forEach(x=>o.push(x+' = class: elemen yang punya class="'+x.slice(1)+'".'));
  (s.match(/#[A-Za-z_][\w-]*/g)||[]).forEach(x=>o.push(x+' = id: satu elemen yang punya id="'+x.slice(1)+'".'));
  const PS={hover:'saat disentuh/ditunjuk',active:'saat sedang ditekan',focus:'saat dipilih/sedang diketik',before:'isi tambahan SEBELUM isi elemen (butuh content)',
    after:'isi tambahan SESUDAH isi elemen (butuh content)','first-child':'hanya anak pertama','last-child':'hanya anak terakhir','nth-child':'anak urutan tertentu',
    not:'kecuali yang cocok di dalam kurung',root:'elemen paling atas; tempat umum menyimpan variabel --x',checked:'saat tercentang',disabled:'saat dinonaktifkan',
    placeholder:'teks petunjuk dalam isian',selection:'teks yang sedang diblok','focus-within':'saat ada isi di dalamnya yang dipilih'};
  (s.match(/::?[a-z-]+/g)||[]).forEach(x=>{const k=x.replace(/^:+/,'');o.push(x+' = '+(own(PS,k)||'keadaan/bagian khusus elemen')+'.')});
  if(/>/.test(s))o.push('> = anak langsung (satu tingkat di bawah).');
  if(/\+/.test(s))o.push('+ = elemen yang tepat berada sesudahnya.');
  if(/~/.test(s))o.push('~ = semua saudara sesudahnya.');
  if(/\*/.test(s))o.push('* = semua elemen.');
  if(/[\w\]\)]\s+[.#\w:\[*]/.test(s.replace(/,\s*/g,',')))o.push('Spasi = keturunan: target yang ada DI DALAM target sebelumnya.');
  (s.split(/[\s>+~,]+/)).forEach(t=>{const m=t.match(/^([a-z][a-z0-9]*)(?![\w-])/i);if(m&&own(H,m[1].toLowerCase()))o.push(m[1]+' = semua tag <'+m[1].toLowerCase()+'>.')});
  return o}

function splitDecl(b){ // pecah isi { } jadi baris-baris pengaturan
  const r=[];let from=0,dp=0,q='';
  for(let i=0;i<=b.length;i++){const ch=b[i];
    if(i<b.length){if(q){if(ch===q&&b[i-1]!=='\\')q='';continue}
      if(ch==='"'||ch==="'"){q=ch;continue}
      if(ch==='(')dp++;else if(ch===')')dp--;}
    if(i===b.length||(ch===';'&&dp<=0)){
      const raw=b.slice(from,i),t=raw.trim();
      if(t)r.push({from,to:i,txt:t});
      from=i+1}}
  return r}
function bounds(v,p,c){
  if(!/^html?$/.test(ext()))return[0,v.length];
  const k=c==='css'?'style':'script',lo=v.toLowerCase();
  let s=lo.lastIndexOf('<'+k,p);s=lo.indexOf('>',s)+1;
  let e=lo.indexOf('</'+k,p);if(e<0)e=v.length;
  return[s,e]}
function kode(code,a,b){
  if(code.length>1400){const x=Math.max(0,a-500),y=Math.min(code.length,b+500),pf=x?1:0;
    code=(x?'…':'')+code.slice(x,y)+(y<code.length?'…':'');a=a-x+pf;b=b-x+pf}
  return'<code>'+E(code.slice(0,a))+'<mark>'+E(code.slice(a,b))+'</mark>'+E(code.slice(b))+'</code>'}
const ul=a=>a.length?'<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>':'';

function pCss(v,p){
  const [s,e]=bounds(v,p,'css'),t=v.slice(s,e),q=p-s;
  const co=t.lastIndexOf('/*',q-1),cc=t.lastIndexOf('*/',q-1);
  if(co>-1&&co>cc){let ce=t.indexOf('*/',q);ce=ce<0?t.length:ce+2;const cm=t.slice(co,ce);
    return'<b>Komentar</b> <small style="color:var(--mu)">CSS</small><p>Catatan untuk manusia. Browser mengabaikannya. Ditulis di antara /* dan */.</p>'+kode(cm,0,cm.length)}
  const D=/[{};]/;let a=q-1;while(a>=0&&!D.test(t[a]))a--;
  let b=q;while(b<t.length&&!D.test(t[b]))b++;
  const seg=t.slice(a+1,b),f=a+1+(seg.length-seg.trimStart().length),l=b-(seg.length-seg.trimEnd().length);
  if(!seg.trim()||q<f||q>l)return null;
  const mid=(o)=>{let d=0,i=o;for(;i<t.length;i++){if(t[i]==='{')d++;else if(t[i]==='}'){d--;if(d===0)break}}return i};
  let open,close,sel,inSel=false;
  if(t[b]==='{'){open=b;inSel=true}
  else{let i=a,d=0;open=-1;
    for(;i>=0;i--){if(t[i]==='}')d++;else if(t[i]==='{'){if(d===0){open=i;break}d--}}
    if(open<0)return null}
  let ss=open-1;while(ss>=0&&!D.test(t[ss]))ss--;
  sel=t.slice(ss+1,open).replace(/\/\*[\s\S]*?\*\//g,'').trim();close=mid(open);
  const body=t.slice(open+1,close),ds=splitDecl(body);
  let out='';
  if(sel[0]==='@'&&inSel){ // judul at-rule: tampilkan judulnya saja
    return'<b>'+E(sel)+'</b> <small style="color:var(--mu)">CSS</small>'+ul(selInfo(sel).map(E))+kode(sel+' { ... }',0,sel.length)}
  const qb=q-(open+1);let hit=-1;
  if(!inSel)ds.forEach((d,i)=>{if(qb>=d.from&&qb<=d.to)hit=i});
  let code=sel+' {\n',hs=0,he=sel.length;
  ds.forEach((d,i)=>{if(i===hit){hs=code.length+2;he=hs+d.txt.length+1}code+='  '+d.txt+';\n'});
  code+='}';
  if(inSel){out+='<b>'+E(sel)+'</b> <small style="color:var(--mu)">SELECTOR</small>'+ul(selInfo(sel).map(E))}
  else if(hit>=0){const d=ds[hit],ix=d.txt.indexOf(':'),pr=(ix<0?d.txt:d.txt.slice(0,ix)).trim(),nv=ix<0?'':d.txt.slice(ix+1).trim(),inf=cssInfo(pr);
    out+='<b>'+E(pr)+'</b> <small style="color:var(--mu)">CSS</small><p>'+E(inf[0])+'</p>';
    if(nv){out+='<p>Nilai di sini: <b class="on2" style="font-family:var(--mono)">'+E(nv)+'</b></p>'+ul(nilaiInfo(nv).map(E))}
    out+='<p style="color:var(--mu);font-size:12px">Contoh: '+E(inf[1])+'</p>'}
  else return null;
  out+=kode(code,hs,he);
  if(ds.length){out+='<h4>SEMUA ISI PAKET INI ('+ds.length+' pengaturan)</h4><ul>';
    ds.forEach((d,i)=>{const ix=d.txt.indexOf(':'),pr=(ix<0?d.txt:d.txt.slice(0,ix)).trim(),nv=ix<0?'':d.txt.slice(ix+1).trim();
      out+='<li'+(i===hit?' class="on2"':'')+'><b>'+E(pr)+'</b>'+(nv?': '+E(nv.length>40?nv.slice(0,40)+'…':nv):'')+' → '+E(cssInfo(pr)[0])+'</li>'});
    out+='</ul>'}
  return out}

function pHtml(v,p){
  const q=Math.max(p-1,0),lt=v.lastIndexOf('<',q),gt=v.lastIndexOf('>',q);
  if(lt>-1&&lt>gt){
    const cs=v.slice(lt,lt+4)==='<!--';
    let end=v.indexOf(cs?'-->':'>',p);end=end<0?v.length:end+(cs?3:1);
    const tag=v.slice(lt,end),o=p-lt;
    if(cs)return'<b>Komentar</b> <small style="color:var(--mu)">HTML</small><p>Catatan untuk manusia. Tidak tampil di halaman.</p>'+kode(tag,0,tag.length);
    if(/^<!doctype/i.test(tag))return'<b>&lt;!DOCTYPE html&gt;</b><p>Memberi tahu browser bahwa ini halaman HTML modern. Selalu ditulis paling atas.</p>'+kode(tag,0,tag.length);
    const m=tag.match(/^<(\/?)([a-zA-Z][\w:-]*)/);if(!m)return null;
    const nm=m[2],low=nm.toLowerCase(),closing=!!m[1];
    const at=[],re=/([^\s=\/>"']+)(?:\s*=\s*("[^"]*"|'[^']*'|[^\s>"']+))?/g;let x;const rest=tag.slice(m[0].length);
    while((x=re.exec(rest)))at.push({n:x[1],val:x[2]?x[2].replace(/^["']|["']$/g,''):null,s:m[0].length+x.index,e:m[0].length+x.index+x[0].length});
    const tinfo=closing?['Tag PENUTUP: mengakhiri elemen yang dibuka dengan <'+low+'>.']:[own(H,low)?H[low][0]:'Tag ini belum ada di kamus. Tag biasanya berpasangan: <x> pembuka dan </x> penutup.'];
    const ainfo=a=>{const n=a.n;let d=own(AX,n)||(own(H,n)?H[n][0]:null);
      if(!d)for(const [r,t] of POLAH)if(r.test(n)){d=t;break}
      return d||'Atribut ini belum ada di kamus. Atribut = pengaturan tambahan di dalam tag: nama="isi".'};
    let hit=-1;at.forEach((a,i)=>{if(o>=a.s&&o<=a.e)hit=i});
    let out='',hs=0,he=m[0].length;
    if(o<=m[0].length||hit<0){out+='<b>&lt;'+(closing?'/':'')+E(nm)+'&gt;</b> <small style="color:var(--mu)">TAG HTML</small><p>'+E(tinfo[0])+'</p>'+(own(H,low)&&!closing?'<code>'+E(H[low][1])+'</code>':'')}
    else{const a=at[hit];hs=a.s;he=a.e;
      out+='<b>'+E(a.n)+'</b> <small style="color:var(--mu)">ATRIBUT</small><p>'+E(ainfo(a))+'</p>'+(a.val!==null?'<p>Isinya: <b class="on2" style="font-family:var(--mono)">'+E(a.val)+'</b></p>':'');
      if(a.n.toLowerCase()==='style'&&a.val)out+=ul(splitDecl(a.val).map(d=>{const ix=d.txt.indexOf(':'),pr=(ix<0?d.txt:d.txt.slice(0,ix)).trim();return'<b>'+E(pr)+'</b> → '+E(cssInfo(pr)[0])}))}
    out+=kode(tag,hs,he);
    out+='<h4>SEMUA ISI TAG INI</h4><ul><li><b>&lt;'+(closing?'/':'')+E(nm)+'&gt;</b> → '+E(tinfo[0])+'</li>'+at.map((a,i)=>'<li'+(i===hit?' class="on2"':'')+'><b>'+E(a.n)+'</b>'+(a.val!==null?'="'+E(a.val.length>30?a.val.slice(0,30)+'…':a.val)+'"':'')+' → '+E(ainfo(a))+'</li>').join('')+'</ul>';
    return out}
  // di luar tag = teks isi halaman
  let a=p,b=p;while(a>0&&/[^\s<>]/.test(v[a-1]))a--;while(b<v.length&&/[^\s<>]/.test(v[b]))b++;
  const w=v.slice(a,b);if(!w)return null;
  return'<b>'+E(w)+'</b> <small style="color:var(--mu)">TEKS</small><p>Teks isi halaman. Tampil di layar apa adanya, bukan perintah.</p>'}

function pJs(v,p){
  const [s,e]=bounds(v,p,'js'),t=v.slice(s,e),q=p-s;
  const ls=t.lastIndexOf('\n',q-1)+1;let le=t.indexOf('\n',q);if(le<0)le=t.length;
  const line=t.slice(ls,le),cp=q-ls;
  // komentar /* */
  const co=t.lastIndexOf('/*',q-1),cc=t.lastIndexOf('*/',q-1);
  if(co>-1&&co>cc)return'<b>Komentar</b> <small style="color:var(--mu)">JS</small><p>Catatan untuk manusia. Tidak dijalankan.</p>';
  // status kutip sampai kursor (untuk // dan string)
  let qs='',cm=false;for(let i=0;i<cp;i++){const ch=line[i];
    if(qs){if(ch==='\\'){i++;continue}if(ch===qs)qs='';continue}
    if(ch==='"'||ch==="'"||ch==='`'){qs=ch;continue}
    if(ch==='/'&&line[i+1]==='/'){cm=true;break}}
  const lead=line.length-line.trimStart().length,tl=line.trim();
  const pk=(a,b)=>kode(tl,Math.max(0,a-lead),Math.max(0,b-lead));
  if(cm)return'<b>Komentar</b> <small style="color:var(--mu)">JS</small><p>Catatan untuk manusia setelah //. Tidak dijalankan.</p>'+pk(line.indexOf('//'),line.length);
  const re=/[\w$]/;let a=cp,b=cp;while(a>0&&re.test(line[a-1]))a--;while(b<line.length&&re.test(line[b]))b++;
  const w=line.slice(a,b);
  const kn=()=>{const seen={},r=[];(tl.match(/[A-Za-z_$][\w$]*/g)||[]).forEach(k=>{if(!seen[k]&&own(J,k)){seen[k]=1;r.push('<b>'+E(k)+'</b> → '+E(J[k][0]))}});
    return r.length?'<h4>KATA DIKENAL DI BARIS INI</h4>'+ul(r.slice(0,8)):''};
  if(qs&&!w)return'<b>Teks (string)</b><p>Tulisan di dalam tanda kutip. Dibaca apa adanya, bukan perintah.</p>'+pk(cp,cp);
  if(!w){ // simbol
    const set='=!<>&|+-*/%?:.,;(){}[]';let i=cp;if(!set.includes(line[i]||'')&&set.includes(line[i-1]||''))i--;
    if(!set.includes(line[i]||''))return null;
    let r0=i,r1=i;while(r0>0&&set.includes(line[r0-1]))r0--;while(r1<line.length-1&&set.includes(line[r1+1]))r1++;
    for(let n=3;n>=1;n--)for(let st=Math.max(r0,i-n+1);st<=Math.min(i,r1-n+1);st++){const k=line.slice(st,st+n);
      if(own(SIM,k))return'<b>'+E(k)+'</b> <small style="color:var(--mu)">SIMBOL</small><p>'+E(SIM[k])+'</p>'+pk(st,st+n)+kn()}
    return null}
  let d;
  if(qs)d=['Teks (string): tulisan di dalam tanda kutip. Dibaca apa adanya, bukan perintah.'];
  else if(own(J,w))d=J[w];
  else if(/^\d/.test(w))d=['Angka.'];
  else{const bf=line.slice(0,a),af=line.slice(b);let m;
    if(/\.\s*$/.test(bf)){const ob=(bf.replace(/\.\s*$/,'').match(/([\w$\]\)]+)$/)||[])[1]||'objek di depannya';
      d=[/^\s*\(/.test(af)?'Function milik '+ob+', dipanggil di sini.':'Properti/fitur milik '+ob+'.']}
    else if(/\b(function|class)\s+$/.test(bf))d=['Nama yang kamu buat untuk '+(/class\s+$/.test(bf)?'class':'function')+' ini. Dipanggil lewat nama ini.']
    else if(/\b(const|let|var)\s+$/.test(bf))d=['Nama variabel baru buatanmu: wadah untuk menyimpan nilai.']
    else if(/^\s*\(/.test(af))d=['Nama function, dipanggil di sini (buatan sendiri atau bawaan browser).']
    else if(/^\s*:/.test(af)&&/[{,]\s*$/.test(bf))d=['Nama isi di dalam objek { nama: nilai }.']
    else d=['Nama buatan sendiri: variabel atau function. Cari tulisan "const '+w+'" atau "function '+w+'" untuk melihat asalnya.']}
  return'<b>'+E(w)+'</b> <small style="color:var(--mu)">JS</small><p>'+E(d[0])+'</p>'+(d[1]?'<code>'+E(d[1])+'</code>':'')+
    '<h4>SATU BARIS INI</h4>'+pk(a,b)+kn()}

function tampil(){
  if(!on||view!=='edit'){bl.classList.remove('on');return}
  const v=ta.value,p=ta.selectionStart,c=ctx(v,p);
  if(!c){bl.classList.remove('on');return}
  let h=null;try{h=c==='css'?pCss(v,p):c==='js'?pJs(v,p):pHtml(v,p)}catch(x){h=null}
  if(!h){bl.classList.remove('on');return}
  bl.innerHTML='<button class="x" id="blx" aria-label="Tutup">×</button>'+h;
  bl.scrollTop=0;bl.classList.add('on')}
