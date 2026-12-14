/* ===== BUAT APK dari proyek HTML (dirakit dan ditandatangani di perangkat, tanpa server) ===== */
(()=>{
const TPL={'AndroidManifest.xml':'AwAIAPQHAAABABwAbAQAACEAAAAAAAAAAAAAAKAAAAAAAAAAAAAAABoAAAA0AAAAUgAAAHYAAACCAAAAkAAAAKoAAAC4AAAAzAAAAOoAAAD8AAAAVAEAAFgBAABqAQAAngEAANIBAADmAQAABgIAABACAAAYAgAAJgIAADoCAABcAgAAlgIAALACAADOAgAA4gIAAAwDAAAqAwAAOgMAAHIDAACGAwAACwB2AGUAcgBzAGkAbwBuAEMAbwBkAGUAAAALAHYAZQByAHMAaQBvAG4ATgBhAG0AZQAAAA0AbQBpAG4AUwBkAGsAVgBlAHIAcwBpAG8AbgAAABAAdABhAHIAZwBlAHQAUwBkAGsAVgBlAHIAcwBpAG8AbgAAAAQAbgBhAG0AZQAAAAUAbABhAGIAZQBsAAAACwBhAGwAbABvAHcAQgBhAGMAawB1AHAAAAAFAHQAaABlAG0AZQAAAAgAZQB4AHAAbwByAHQAZQBkAAAADQBjAG8AbgBmAGkAZwBDAGgAYQBuAGcAZQBzAAAABwBhAG4AZAByAG8AaQBkAAAAKgBoAHQAdABwADoALwAvAHMAYwBoAGUAbQBhAHMALgBhAG4AZAByAG8AaQBkAC4AYwBvAG0ALwBhAHAAawAvAHIAZQBzAC8AYQBuAGQAcgBvAGkAZAAAAAAAAAAHAHAAYQBjAGsAYQBnAGUAAAAYAHAAbABhAHQAZgBvAHIAbQBCAHUAaQBsAGQAVgBlAHIAcwBpAG8AbgBDAG8AZABlAAAAGABwAGwAYQB0AGYAbwByAG0AQgB1AGkAbABkAFYAZQByAHMAaQBvAG4ATgBhAG0AZQAAAAgAbQBhAG4AaQBmAGUAcwB0AAAADgBjAG8AbQAuAGsAbwBkAGUAawB1AC4AYQBwAHAAAAADADEALgAwAAAAAgAyADMAAAAFADYALgAwAC4AMQAAAAgAdQBzAGUAcwAtAHMAZABrAAAADwB1AHMAZQBzAC0AcABlAHIAbQBpAHMAcwBpAG8AbgAAABsAYQBuAGQAcgBvAGkAZAAuAHAAZQByAG0AaQBzAHMAaQBvAG4ALgBJAE4AVABFAFIATgBFAFQAAAALAGEAcABwAGwAaQBjAGEAdABpAG8AbgAAAA0ATgBBAE0AQQBfAEEAUABMAEkASwBBAFMASQAAAAgAYQBjAHQAaQB2AGkAdAB5AAAAEwBjAG8AbQAuAGsAbwBkAGUAawB1AC4AdABwAGwALgBNAGEAaQBuAAAADQBpAG4AdABlAG4AdAAtAGYAaQBsAHQAZQByAAAABgBhAGMAdABpAG8AbgAAABoAYQBuAGQAcgBvAGkAZAAuAGkAbgB0AGUAbgB0AC4AYQBjAHQAaQBvAG4ALgBNAEEASQBOAAAACABjAGEAdABlAGcAbwByAHkAAAAgAGEAbgBkAHIAbwBpAGQALgBpAG4AdABlAG4AdAAuAGMAYQB0AGUAZwBvAHIAeQAuAEwAQQBVAE4AQwBIAEUAUgAAAAAAgAEIADAAAAAbAgEBHAIBAQwCAQFwAgEBAwABAQEAAQGAAgEBAAABARAAAQEfAAEBAAEQABgAAAACAAAA/////woAAAALAAAAAgEQAIgAAAACAAAA//////////8QAAAAFAAUAAUAAAAAAAAACwAAAAAAAAD/////CAAAEAEAAAALAAAAAQAAABIAAAAIAAADEgAAAP////8NAAAAEQAAAAgAAAMRAAAA/////w4AAAATAAAACAAAEBcAAAD/////DwAAABQAAAAIAAADFAAAAAIBEABMAAAAAwAAAP//////////FQAAABQAFAACAAAAAAAAAAsAAAACAAAA/////wgAABAYAAAACwAAAAMAAAD/////CAAAECIAAAADARAAGAAAAAMAAAD//////////xUAAAACARAAOAAAAAQAAAD//////////xYAAAAUABQAAQAAAAAAAAALAAAABAAAABcAAAAIAAADFwAAAAMBEAAYAAAABAAAAP//////////FgAAAAIBEABgAAAABQAAAP//////////GAAAABQAFAADAAAAAAAAAAsAAAAHAAAA/////wgAAAFBAgMBCwAAAAUAAAAZAAAACAAAAxkAAAALAAAABgAAAP////8IAAASAAAAAAIBEABgAAAABgAAAP//////////GgAAABQAFAADAAAAAAAAAAsAAAAEAAAAGwAAAAgAAAMbAAAACwAAAAgAAAD/////CAAAEv////8LAAAACQAAAP////8IAAARoA0AAAIBEAAkAAAABwAAAP//////////HAAAABQAFAAAAAAAAAAAAAIBEAA4AAAABwAAAP//////////HQAAABQAFAABAAAAAAAAAAsAAAAEAAAAHgAAAAgAAAMeAAAAAwEQABgAAAAHAAAA//////////8dAAAAAgEQADgAAAAHAAAA//////////8fAAAAFAAUAAEAAAAAAAAACwAAAAQAAAAgAAAACAAAAyAAAAADARAAGAAAAAcAAAD//////////x8AAAADARAAGAAAAAcAAAD//////////xwAAAADARAAGAAAAAgAAAD//////////xoAAAADARAAGAAAAAkAAAD//////////xgAAAADARAAGAAAAAoAAAD//////////xAAAAABARAAGAAAAAoAAAD/////CgAAAAsAAAA=','classes.dex':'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b20va29kZWt1L3RwbC9NYWluOwAjTGRhbHZpay9hbm5vdGF0aW9uL0VuY2xvc2luZ01ldGhvZDsAHkxkYWx2aWsvYW5ub3RhdGlvbi9Jbm5lckNsYXNzOwAVTGphdmEvbGFuZy9FeGNlcHRpb247ABJMamF2YS9sYW5nL1N0cmluZzsACU1haW4uamF2YQABVgACVkwAA1ZMTAACVloAAVoAAlpMAANaTEwAC2FjY2Vzc0ZsYWdzABphbmRyb2lkLmludGVudC5hY3Rpb24uVklFVwAJY2FuR29CYWNrABZmaWxlOi8vL2FuZHJvaWRfYXNzZXQvACRmaWxlOi8vL2FuZHJvaWRfYXNzZXQvd3d3L2luZGV4Lmh0bWwAC2dldFNldHRpbmdzAAZnb0JhY2sAB2xvYWRVcmwABG5hbWUADW9uQmFja1ByZXNzZWQACG9uQ3JlYXRlABNvblNhdmVJbnN0YW5jZVN0YXRlAAVwYXJzZQAMcmVzdG9yZVN0YXRlAAlzYXZlU3RhdGUAFXNldEFsbG93Q29udGVudEFjY2VzcwAOc2V0Q29udGVudFZpZXcAEnNldERhdGFiYXNlRW5hYmxlZAAUc2V0RG9tU3RvcmFnZUVuYWJsZWQAFHNldEphdmFTY3JpcHRFbmFibGVkACNzZXRNZWRpYVBsYXliYWNrUmVxdWlyZXNVc2VyR2VzdHVyZQASc2V0V2ViQ2hyb21lQ2xpZW50ABBzZXRXZWJWaWV3Q2xpZW50ABhzaG91bGRPdmVycmlkZVVybExvYWRpbmcADXN0YXJ0QWN0aXZpdHkACnN0YXJ0c1dpdGgABnRoaXMkMAAFdmFsdWUAAXcAEwEABw4AFQIAAAcOlxz/KwAHAAcOAB4ABw4ACgEAByw8eGk8PDw8PKWrWgERDwAdAQAHDgACDQE3GhoCDgIcBAAkHgABAQEAkCAWgIAEwAcXAdwHAAEBAwECGIGABLQIGQHMCAEEgAkBBKgKEAAAAAAAAAABAAAAAAAAAAEAAAA5AAAAcAAAAAIAAAATAAAAVAEAAAMAAAARAAAAoAEAAAQAAAACAAAAbAIAAAUAAAAfAAAAfAIAAAYAAAACAAAAdAMAAAMQAAABAAAAtAMAAAEgAAAGAAAAwAMAAAYgAAABAAAATAUAAAEQAAALAAAAXAUAAAIgAAA5AAAAtAUAAAMgAAAGAAAAkAkAAAQgAAACAAAAxQkAAAAgAAACAAAA0wkAAAAQAAABAAAA/AkAAA=='};
const KEY='kodeku.apkkey',en=new TextEncoder();
const u8=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const b64=b=>{let s='';new Uint8Array(b).forEach(x=>s+=String.fromCharCode(x));return btoa(s)};
const cat=(...a)=>{const o=new Uint8Array(a.reduce((n,x)=>n+x.length,0));let p=0;for(const x of a){o.set(x,p);p+=x.length}return o};
const le16=n=>new Uint8Array([n&255,n>>>8&255]);
const le32=n=>new Uint8Array([n&255,n>>>8&255,n>>>16&255,n>>>24&255]);
const le64=n=>cat(le32(n),le32(0));
const lp=x=>cat(le32(x.length),x);
const sha=async d=>new Uint8Array(await crypto.subtle.digest('SHA-256',d));

/* 1) ganti nama paket dan nama aplikasi di AndroidManifest biner */
function manifest(b,map){
  const v=new DataView(b.buffer),P=8,size=v.getUint32(P+4,true),count=v.getUint32(P+8,true),start=P+v.getUint32(P+20,true);
  if(v.getUint32(P+16,true)&256)throw new Error('Format manifest tidak didukung');
  const data=[],offs=[];let off=0;
  for(let i=0;i<count;i++){
    const at=start+v.getUint32(P+28+i*4,true),len=v.getUint16(at,true);let s='';
    for(let j=0;j<len;j++)s+=String.fromCharCode(v.getUint16(at+2+j*2,true));
    if(Object.prototype.hasOwnProperty.call(map,s))s=map[s];
    const o=new Uint8Array(4+s.length*2),d=new DataView(o.buffer);d.setUint16(0,s.length,true);
    for(let j=0;j<s.length;j++)d.setUint16(2+j*2,s.charCodeAt(j),true);
    offs.push(le32(off));data.push(o);off+=o.length}
  let body=cat(...data);body=cat(body,new Uint8Array((4-body.length%4)%4));
  const pool=cat(le16(1),le16(28),le32(28+count*4+body.length),le32(count),le32(0),le32(0),le32(28+count*4),le32(0),...offs,body);
  const rest=b.subarray(P+size);
  return cat(le16(3),le16(8),le32(8+pool.length+rest.length),pool,rest)}

/* 2) ZIP tanpa kompresi, dipisah: isi, daftar isi, penutup */
const CT=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^(n>>>1):n>>>1;return n>>>0});
const crc32=b=>{let r=-1;for(const x of b)r=CT[(r^x)&255]^(r>>>8);return(r^-1)>>>0};
function zipParts(list){
  const A=[],C=[];let off=0;
  for(const [name,d] of list){
    const n=en.encode(name),meta=cat(le16(0x800),le16(0),le32(0x21<<16),le32(crc32(d)),le32(d.length),le32(d.length),le16(n.length),le16(0));
    const lokal=cat(le32(0x04034b50),le16(20),meta,n,d);
    C.push(cat(le32(0x02014b50),le16(20),le16(20),meta,le16(0),le16(0),le16(0),le32(0),le32(off),n));
    A.push(lokal);off+=lokal.length}
  const entries=cat(...A),cd=cat(...C);
  return{entries,cd,eocd:cat(le32(0x06054b50),le32(0),le16(list.length),le16(list.length),le32(cd.length),le32(entries.length),le16(0))}}

/* 3) kunci dan sertifikat (dibuat sekali, dipakai lagi agar APK bisa di-update) */
const der=(tag,...p)=>{const b=cat(...p),n=b.length;const h=n<128?[n]:n<256?[0x81,n]:[0x82,n>>8,n&255];return cat(new Uint8Array([tag,...h]),b)};
const RSA={name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'};
async function kunci(){
  const s=localStorage.getItem(KEY);
  if(s){const k=JSON.parse(s);return{priv:await crypto.subtle.importKey('jwk',k.jwk,RSA,false,['sign']),cert:u8(k.cert),pub:u8(k.pub)}}
  const g=await crypto.subtle.generateKey({...RSA,modulusLength:2048,publicExponent:new Uint8Array([1,0,1])},true,['sign','verify']);
  const pub=new Uint8Array(await crypto.subtle.exportKey('spki',g.publicKey));
  const alg=der(0x30,der(6,new Uint8Array([42,134,72,134,247,13,1,1,11])),der(5));
  const nama=der(0x30,der(0x31,der(0x30,der(6,new Uint8Array([85,4,3])),der(12,en.encode('KodeKu')))));
  const serial=crypto.getRandomValues(new Uint8Array(8));serial[0]=(serial[0]&0x7f)|1;
  const tbs=der(0x30,der(0xa0,der(2,new Uint8Array([2]))),der(2,serial),alg,nama,
    der(0x30,der(0x17,en.encode('200101000000Z')),der(0x18,en.encode('20600101000000Z'))),nama,pub);
  const sig=new Uint8Array(await crypto.subtle.sign(RSA,g.privateKey,tbs));
  const cert=der(0x30,tbs,alg,der(3,new Uint8Array([0]),sig));
  localStorage.setItem(KEY,JSON.stringify({jwk:await crypto.subtle.exportKey('jwk',g.privateKey),cert:b64(cert),pub:b64(pub)}));
  return{priv:g.privateKey,cert,pub}}

/* 4) tanda tangan APK Signature Scheme v2 */
async function sign(z,k){
  const d=[];
  for(const bag of [z.entries,z.cd,z.eocd])for(let i=0;i<bag.length;i+=1048576){
    const c=bag.subarray(i,i+1048576);d.push(await sha(cat(new Uint8Array([0xa5]),le32(c.length),c)))}
  const top=await sha(cat(new Uint8Array([0x5a]),le32(d.length),...d));
  const signed=cat(lp(lp(cat(le32(0x103),lp(top)))),lp(lp(k.cert)),lp(new Uint8Array(0)));
  const sig=new Uint8Array(await crypto.subtle.sign(RSA,k.priv,signed));
  const signer=cat(lp(signed),lp(lp(cat(le32(0x103),lp(sig)))),lp(k.pub));
  const val=lp(lp(signer)),pair=cat(le64(4+val.length),le32(0x7109871a),val),n=le64(pair.length+24);
  const blok=cat(n,pair,n,en.encode('APK Sig Block 42'));
  const eocd=z.eocd.slice();new DataView(eocd.buffer).setUint32(16,z.entries.length+blok.length,true);
  return cat(z.entries,blok,z.cd,eocd)}

/* 5) rakit */
async function buatAPK(nama,proyek,utama){
  let id=nama.toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,30);
  if(!/^[a-z]/.test(id))id='app'+id;
  const list=[['AndroidManifest.xml',manifest(u8(TPL['AndroidManifest.xml']),{'com.kodeku.app':'com.kodeku.u.'+id,'NAMA_APLIKASI':nama})],
    ['classes.dex',u8(TPL['classes.dex'])]];
  proyek.forEach(f=>{if(f.name!=='index.html'||f===utama)list.push(['assets/www/'+f.name,en.encode(f.content)])});
  if(utama.name!=='index.html'){
    const naik='../'.repeat(utama.name.split('/').length-1);
    const isi=naik?'<meta http-equiv="refresh" content="0;url='+encodeURI(utama.name)+'">':utama.content;
    list.push(['assets/www/index.html',en.encode(isi)])}
  return sign(zipParts(list),await kunci())}

/* 6) tombol */
const btn=document.createElement('button');btn.id='apk';btn.textContent='Buat APK';
document.querySelector('#zp').after(btn);
btn.onclick=()=>{
  const html=files.filter(f=>/\.html?$/i.test(f.name));
  const utama=html.find(f=>f.name==='index.html')||(html.includes(files[cur])?files[cur]:html[0]);
  if(!utama){alert('Belum ada file .html di proyek.');return}
  if(!window.crypto||!crypto.subtle){alert('Perangkat ini tidak mendukung pembuatan APK. Buka lewat https atau Chrome terbaru.');return}
  ask('Nama aplikasi (nama yang sama = update aplikasi yang sama)','Aplikasiku',async n=>{
    n=n.slice(0,40)||'Aplikasiku';btn.disabled=true;btn.textContent='Membuat…';
    try{const apk=await buatAPK(n,files,utama);
      dl(new Blob([apk],{type:'application/vnd.android.package-archive'}),(n.replace(/[^\w-]+/g,'-')||'aplikasi')+'.apk')}
    catch(e){alert('Gagal membuat APK: '+e.message)}
    btn.disabled=false;btn.textContent='Buat APK'})};
})();
