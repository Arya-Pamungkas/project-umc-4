(function(){
var NAV={MasukDesktop:'masuk-desktop/MasukDesktop.html',BerandaSiswaDesktop:'beranda-siswa-desktop/BerandaSiswaDesktop.html',DasborGuruDesktop:'dasbor-guru-desktop/DasborGuruDesktop.html'};
var mem={};
function rd(k,d){try{var v=localStorage.getItem('pk3:'+k);if(v!==null)return JSON.parse(v)}catch(e){}return (k in mem)?mem[k]:d}
function wr(k,v){mem[k]=v;try{localStorage.setItem('pk3:'+k,JSON.stringify(v))}catch(e){}}
function del(k){delete mem[k];try{localStorage.removeItem('pk3:'+k)}catch(e){}}
var SW=[["0001458288", "Aisyah Putri", "112233"], ["0001458291", "Budi Santoso", "223344"], ["0001458302", "Dimas Pratama", "334455"], ["0001458305", "Nadia Kusuma", "445566"], ["0001394112", "Fajar Nugroho", "556677"]],GR=[["198503122010012001", "Ibu Siti Aminah", "654321"], ["197902152005011002", "Bapak Ahmad Fauzi", "765432"], ["198807202012022003", "Ibu Rina Wulandari", "876543"], ["199001102015031004", "Bapak Dedi Kurniawan", "987654"], ["198212052008012005", "Ibu Maya Lestari", "135790"]];
function norm(s){return s.trim().toLowerCase().replace(/^(ibu|bapak)\s+/,'').replace(/,?\s*s\.pd\.?$/,'')}
function go(n){if(window.parent!==window)parent.postMessage({pagesGo:n,hash:''},'*');else location.href='../'+NAV[n]}
function login(role,user,pin){
  var u=norm(user||''),L=role==='guru'?GR:SW;
  var a=L.filter(function(x){return x[0]===u||norm(x[1])===u})[0];
  if(a&&a[2]===pin){wr('session',{role:role,id:a[0],nama:a[1]});if(role==='siswa')saveMe(a[0],a[1]);return ''}
  return role==='guru'?'NIP/nama atau PIN guru salah.':'NISN/nama atau PIN siswa salah.';
}
function reset(){try{Object.keys(localStorage).filter(function(k){return k.indexOf('pk3:')===0}).forEach(function(k){localStorage.removeItem(k)})}catch(e){}mem={}}

var BAB=[{n:1,t:'Tabel 1–5',tb:[1,2,3,4,5],f:50,lv:'1–50'},{n:2,t:'Tabel 6 & 7',tb:[6,7],f:20,lv:'51–70'},{n:3,t:'Tabel 8, 9, & 10',tb:[8,9,10],f:30,lv:'71–100'}];
var WALI={'3A':'Ibu Siti Aminah','3B':'Bapak Ahmad Fauzi','4A':'Ibu Rina Wulandari'};
var BIO0={'0001458288':{kelas:'3A',absen:'1',jk:'Perempuan'},'0001458291':{kelas:'3A',absen:'2',jk:'Laki-laki'},'0001458302':{kelas:'3B',absen:'1',jk:'Laki-laki'},'0001458305':{kelas:'3B',absen:'2',jk:'Perempuan'},'0001394112':{kelas:'4A',absen:'1',jk:'Laki-laki'}};
function bio(id){var b={},d=BIO0[id]||{},o=rd('bio:'+id,{});['kelas','absen','jk'].forEach(function(k){b[k]=o[k]||d[k]||''});b.wali=WALI[b.kelas]||'';return b}
function saveMe(id,nama){var b=bio(id);b.id=id;b.nama=nama;wr('me',b)}
function sid(){var x=rd('session',null);return x&&x.id}
function prog(){return rd('prog:'+sid(),{})}
function psave(n,sc){var q=prog();if(!(q[n]>=sc))q[n]=sc;wr('prog:'+sid(),q)}
function popen(n){return n===1||prog()[n-1]>=80}
function pnext(){var q=prog();for(var i=1;i<3;i++)if(!(q[i]>=80))return i;return 3}
function pfacts(){var q=prog(),t=0;BAB.forEach(function(b){if(q[b.n]!=null)t+=Math.round(b.f*q[b.n]/100)});return t}
function pavg(){var q=prog(),k=Object.keys(q);return k.length?(k.reduce(function(a,x){return a+q[x]},0)/k.length).toFixed(1).replace('.',','):'–'}
function pdone(){var q=prog();return [1,2,3].filter(function(n){return q[n]>=80}).length}
function R(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function shuf(a){return a.sort(function(){return Math.random()-.5})}
function opts(c,a,b){var s=[c],d=[c+a,c-a,c+b,c-b,c+10,c-10,c+1,c-1,c+2],g=0;while(s.length<4&&g++<99){var v=d[R(0,d.length-1)];if(v>0&&s.indexOf(v)<0)s.push(v)}return shuf(s)}
function mk(q,r,c,tag,o,ans,h){var os=o.map(String);return {q:q,r:r,c:c,tag:tag,options:os,answer:os.indexOf(String(ans)),hint:h}}
function quiz(n){var B=BAB[n-1],T='Bab '+n+' • Level '+B.lv+' • ',L=[],seen={},W=[['kotak','pensil'],['piring','kue'],['tas','buku'],['baris','kursi'],['bungkus','permen'],['keranjang','apel']];
  function pick(){var a,b,k;do{a=B.tb[R(0,B.tb.length-1)];b=R(2,10);k=a+'x'+b}while(seen[k]);seen[k]=1;return [a,b]}
  for(var i=0;i<10;i++){var x=pick(),a=x[0],b=x[1],p=a*b;
    if(i<5)L.push(mk(a+' × '+b+' = ?',a,b,T+'Fakta tabel '+a,opts(p,a,b),p,b>5?a+' × '+b+' = ('+a+' × 5) + ('+a+' × '+(b-5)+')':'Hitung berulang: '+Array(b+1).join(a+' + ').slice(0,-3)+' = '+p));
    else if(i===5)L.push(mk('Jika '+a+' × '+b+' = '+p+', maka '+b+' × '+a+' = ?',b,a,T+'Sifat pertukaran',opts(p,a,b),p,'Urutan faktor boleh ditukar, hasilnya sama.'));
    else if(i<8)L.push(mk(a+' × □ = '+p+'. Berapa bilangan di dalam kotak?',a,b,T+'Kalimat matematika',shuf([b,b+1,b-1,b+2].filter(function(v){return v>0}).concat([b+3]).slice(0,4)),b,'Hitung kelipatan '+a+' sampai '+p+'. Bilangan ke-'+b+' adalah '+p+'.'));
    else{var w=W[R(0,5)];L.push(mk('Ada '+a+' '+w[0]+'. Tiap '+w[0]+' berisi '+b+' '+w[1]+'. Berapa '+w[1]+' seluruhnya?',a,b,T+'Soal cerita',opts(p,a,b),p,a+' kelompok berisi '+b+': '+a+' × '+b+' = '+p+'.'))}}
  return L}
function chip(st){return st==='done'?['Tuntas','bg-light-tertiary-container text-light-on-tertiary-container']:st==='open'?['Berjalan','bg-light-secondary-container text-light-on-secondary-container']:['Terkunci','bg-light-surface-container-low text-light-on-surface-variant']}
function stt(n){return prog()[n]>=80?'done':popen(n)?'open':'lock'}
function act(n,st){return st==='done'?'<span class="inline-flex items-center px-3 py-1 rounded-full '+chip(st)[1]+' text-label-sm">Tuntas</span>':st==='open'?'<a href="../kuis-siswa-desktop/KuisSiswaDesktop.html#bab'+n+'" class="inline-flex items-center px-4 min-h-10 rounded-full bg-light-primary text-light-on-primary font-body text-label-lg">Kerjakan Kuis</a>':'<span class="material-symbols-outlined text-light-outline text-[20px]" aria-label="Terkunci">lock</span>'}
function sub(n){var sc=prog()[n];return sc!=null?'Nilai kuis: '+sc+(sc>=80?' • Selesai':' • Butuh minimal 80'):popen(n)?'Belum dikerjakan':'Terbuka setelah nilai kuis Bab '+(n-1)+' mencapai 80'}
function bn(t){var m=/^Bab (\d)/.exec(t);return m?+m[1]:0}
function txt(el,t){if(el)el.textContent=t}
function near(h,sel){var a=h.closest('article');return a&&a.querySelector(sel)}
function render(){var H=document.querySelectorAll('h2,h3'),pg=location.pathname;
  H.forEach(function(h){var t=h.textContent.trim();
    if(/Beranda/.test(pg)&&bn(t)&&h.tagName==='H3'){var n=bn(t),a=h.closest('article'),st=stt(n),r=a.lastElementChild;txt(h.parentNode.querySelector('p'),sub(n));r.insertAdjacentHTML('afterend',act(n,st));r.remove()}
    if(/Beranda/.test(pg)&&bn(t)&&h.tagName==='H3'){var bb=document.createElement('button');bb.type='button';bb.textContent='Baca materi';bb.style.cssText='border:0;background:none;color:#1d4ed8;font:600 13px Outfit,sans-serif;padding:2px 0;cursor:pointer';bb.onclick=function(){showMateri(bn(t))};h.parentNode.appendChild(bb)}
    if(t==='Perkalian Dikuasai')txt(near(h,'p.font-mono'),pfacts()+' / 100');
    if(t==='Rata-rata Nilai Kuis'||t==='Rata-rata Kuis')txt(near(h,'p.font-mono'),pavg());
    if(t==='Bab Tuntas')txt(near(h,'p.font-mono'),pdone()+' / 3 Bab')});
  document.querySelectorAll('p,span').forEach(function(e){if(e.children.length)return;var t=e.textContent.trim();
    if(/^Kamu sudah menguasai/.test(t)){var k=pnext(),B=BAB[k-1];txt(e,pdone()===3?'Hebat! Semua bab perkalian sudah tuntas.':'Kamu sudah menguasai '+pfacts()+' dari 100 fakta perkalian. Kerjakan kuis Bab '+k+' ('+B.t+') dan capai nilai 80'+(k<3?' untuk membuka Bab '+(k+1)+'.':'.'))}
    if(/^[“"]Budi sangat teliti/.test(t)||t==='Belum ada catatan dari guru.')txt(e,cat(sid())?'“'+cat(sid())+'”':'Belum ada catatan dari guru.');
    if(/^\d+\/100 fakta dikuasai$/.test(t))txt(e,pfacts()+'/100 fakta dikuasai');
    if(/^\d+%$/.test(t)&&/mono-metric/.test(e.className))txt(e,pfacts()+'%')});
  document.querySelectorAll('[style*="width: 65%"]').forEach(function(e){e.style.width=pfacts()+'%'});
  document.querySelectorAll('#desktop-score-tbody tr').forEach(function(tr){var p=tr.querySelector('p'),n=p&&bn(p.textContent.trim());if(!n)return;var st=stt(n),c=tr.cells,sc=prog()[n];
    tr.setAttribute('data-status',st==='done'?'tuntas':'berjalan');c[1].innerHTML='<span class="text-body-md">'+(sc!=null?'Kuis terakhir':'–')+'</span>';
    c[2].innerHTML='<span class="inline-flex items-center px-3 py-1 rounded-full '+chip(st)[1]+' text-label-sm">'+chip(st)[0]+'</span>';c[3].innerHTML='<span class="font-mono text-mono-metric">'+(sc!=null?sc:'–')+'</span>'});
  document.querySelectorAll('.d-cp-card').forEach(function(a,i){if(i>2)return;var n=i+1,st=stt(n),sc=prog()[n],B=BAB[i],f=sc!=null?Math.round(B.f*sc/100):0,c=chip(st),ch=a.querySelector('span.rounded-full'),ft=a.lastElementChild;
    a.setAttribute('data-cp-status',st==='done'?'done':st==='open'?'progress':'locked');ch.className='px-gutter-sm py-gutter-xs rounded-full '+c[1]+' font-body text-label-sm';ch.textContent=c[0];
    ft.firstElementChild.textContent=f+'/'+B.f+' fakta • '+Math.round(f*100/B.f)+'%';var r=ft.lastElementChild;r.insertAdjacentHTML('afterend',act(n,st));r.remove()});
  var cp=document.querySelectorAll('.d-cp-card');if(cp.length)document.querySelectorAll('button,span').forEach(function(e){if(e.children.length)return;var m=/^(Tuntas|Berjalan) \(\d\)$/.exec(e.textContent.trim());if(m)e.textContent=m[1]+' ('+(m[1]==='Tuntas'?pdone():[1,2,3].filter(function(n){return stt(n)==='open'}).length+1)+')'});
  var tp=document.querySelectorAll('.d-tp-card');if(tp.length){var q=prog(),ok=[q[1]>=80,q[1]>=80,q[2]>=80,q[3]>=80,0,0],d=ok.filter(Boolean).length;tp.forEach(function(a,i){var c=a.querySelector('span.rounded-full');if(c)c.textContent=ok[i]?'Tercapai':'Target';a.setAttribute('data-tp-status',ok[i]?'done':'target')});
    document.querySelectorAll('p,button,span').forEach(function(e){if(e.children.length)return;var t=e.textContent.trim();if(/^\d \/ 6$/.test(t))e.textContent=d+' / 6';if(/^Tercapai \(\d\)$/.test(t))e.textContent='Tercapai ('+d+')';if(/^Target \(\d\)$/.test(t))e.textContent='Target ('+(6-d)+')'})}}

var MD0=[{id:1,bab:1,judul:'Konsep Perkalian dan Tabel 1–5',status:'Aktif',isi:'Perkalian adalah penjumlahan berulang. 3 × 4 artinya 4 + 4 + 4 = 12.\nSifat pertukaran: 3 × 4 = 4 × 3.\nTabel 2: kelipatan 2 (2, 4, 6, 8, …). Tabel 5: hasilnya selalu berakhiran 0 atau 5.'},
{id:2,bab:2,judul:'Tabel 6 dan 7',status:'Aktif',isi:'Pecah bilangannya: 6 × 7 = (6 × 5) + (6 × 2) = 30 + 12 = 42.\nTabel 7: 7, 14, 21, 28, 35, 42, 49, 56, 63, 70.\nGunakan sifat pertukaran: 7 × 6 sama dengan 6 × 7.'},
{id:3,bab:3,judul:'Tabel 8, 9, dan 10',status:'Aktif',isi:'Tabel 10: tambahkan angka 0 di belakang bilangannya.\nTabel 9: 9 × 7 = (10 × 7) − 7 = 70 − 7 = 63.\nTabel 8: dua kali tabel 4, misalnya 8 × 6 = 2 × 24 = 48.'}];
function materi(){return rd('materi',MD0)}
function cat(id){return rd('cat:'+id,'')}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var CSS='.pkm-fab{position:fixed;right:14px;bottom:78px;z-index:60;border:0;border-radius:999px;padding:12px 18px;background:#1d4ed8;color:#fff;font:700 14px Outfit,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer}.pkm-ov{position:fixed;inset:0;z-index:70;background:rgba(0,0,0,.45);display:flex;justify-content:flex-end}.pkm-pn{background:#fff;color:#1f2937;width:100%;max-width:720px;height:100%;overflow-y:auto;padding:16px;font:14px/1.45 Outfit,sans-serif;box-sizing:border-box}.pkm-pn h2{margin:0;font-size:20px}.pkm-v{position:relative;aspect-ratio:16/9;margin:8px 0 0;border-radius:10px;overflow:hidden;background:#000}.pkm-v iframe{position:absolute;inset:0;width:100%;height:100%;border:0}.pkm-tb{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.pkm-tb button,.pkm-b{border:1px solid #d0d5dd;background:#fff;border-radius:999px;padding:8px 14px;font:600 13px Outfit,sans-serif;cursor:pointer}.pkm-tb .on,.pkm-b.p{background:#1d4ed8;color:#fff;border-color:#1d4ed8}.pkm-b.d{color:#b42318}.pkm-c{border:1px solid #d0d5dd;border-radius:12px;padding:12px;margin:10px 0}.pkm-c input,.pkm-c select,.pkm-c textarea,.pkm-pn select{width:100%;box-sizing:border-box;border:1px solid #98a2b3;border-radius:8px;padding:8px;font:14px Outfit,sans-serif;margin:4px 0 8px}.pkm-r{display:flex;gap:8px;flex-wrap:wrap}.pkm-r>*{flex:1;min-width:90px}.pkm-pn table{min-width:0;width:100%;border-collapse:collapse;font-size:13px}.pkm-pn td,.pkm-pn th{border-bottom:1px solid #eaecf0;padding:6px;text-align:left}.pkm-ok{color:#067647;font-weight:600}.pkm-mt{position:fixed;inset:0;z-index:70;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px}.pkm-mt>div{background:#fff;color:#1f2937;border-radius:16px;max-width:760px;width:100%;max-height:85vh;overflow:auto;padding:18px;font:15px/1.5 Outfit,sans-serif}';
function pkStyle(){if(document.getElementById('pkm-css'))return;var s=document.createElement('style');s.id='pkm-css';s.textContent=CSS;document.head.appendChild(s)}
function showMateri(n){pkStyle();var L=materi().filter(function(m){return +m.bab===n&&m.status==='Aktif'}),B=BAB[n-1],o=document.createElement('div');o.className='pkm-mt';
  o.innerHTML='<div><h2 style="margin:0 0 8px;font-size:20px">Materi Bab '+n+': '+esc(B.t)+'</h2>'+(L.length?L.map(function(m){return '<h3 style="margin:12px 0 4px;font-size:16px">'+esc(m.judul)+'</h3><p style="margin:0;white-space:pre-line">'+esc(m.isi)+'</p>'+embed(m.link)}).join(''):'<p>Belum ada materi dari guru.</p>')+'<p style="text-align:right"><button class="pkm-b p" type="button">Tutup</button></p></div>';
  o.addEventListener('click',function(e){if(e.target===o||e.target.tagName==='BUTTON')o.remove()});document.body.appendChild(o)}
function master(){pkStyle();var ov=document.createElement('div'),tab='materi',sel=0;ov.className='pkm-ov';ov.innerHTML='<div class="pkm-pn"></div>';var pn=ov.firstChild;
  function head(){return '<div style="display:flex;justify-content:space-between;align-items:center"><h2>Master Akses Guru</h2><button class="pkm-b" data-a="x" type="button">Tutup</button></div><div class="pkm-tb"><button data-a="t:materi" class="'+(tab==='materi'?'on':'')+'" type="button">Materi</button><button data-a="t:siswa" class="'+(tab==='siswa'?'on':'')+'" type="button">Siswa: Nilai &amp; Catatan</button>'+xtabs(tab)+'</div>'}
  function draw(msg){var h=head();if(tab==='materi'){h+=materi().map(function(m,i){return '<div class="pkm-c" data-i="'+i+'"><label>Judul<input data-f="judul"></label><div class="pkm-r"><label>Bab<select data-f="bab"><option>1</option><option>2</option><option>3</option></select></label><label>Status<select data-f="status"><option>Aktif</option><option>Draf</option></select></label></div><label>Isi materi<textarea data-f="isi" rows="5"></textarea></label><label>Link Canva / YouTube / Google Drive (opsional)<input data-f="link" placeholder="https://"></label><button class="pkm-b p" data-a="sm:'+i+'" type="button">Simpan</button> <button class="pkm-b d" data-a="dm:'+i+'" type="button">Hapus</button></div>'}).join('')+'<button class="pkm-b p" data-a="am" type="button">+ Tambah Materi</button>'}
    else if(tab!=='siswa'){h+=xdraw(tab)}else{var S=SW,id=S[sel][0],q=rd('prog:'+id,{});h+='<select data-a="ss">'+S.map(function(x,i){return '<option value="'+i+'"'+(i===sel?' selected':'')+'>'+esc(x[1])+'</option>'}).join('')+'</select><div class="pkm-c"><div class="pkm-r">'+[1,2,3].map(function(n){return '<label>Nilai Bab '+n+' (0–100)<input type="number" min="0" max="100" data-n="'+n+'" value="'+(q[n]!=null?q[n]:'')+'"></label>'}).join('')+'</div><div class="pkm-r">'+(function(b){return '<label>Kelas<select data-b="kelas">'+['3A','3B','4A'].map(function(k){return '<option'+(b.kelas===k?' selected':'')+'>'+k+'</option>'}).join('')+'</select></label><label>No. absen<input data-b="absen" type="number" min="1" value="'+esc(b.absen)+'"></label><label>Jenis kelamin<select data-b="jk">'+['Laki-laki','Perempuan'].map(function(k){return '<option'+(b.jk===k?' selected':'')+'>'+k+'</option>'}).join('')+'</select></label>'})(bio(id))+'</div><label>Catatan guru<textarea data-f="cat" rows="4"></textarea></label><button class="pkm-b p" data-a="sn" type="button">Simpan</button> <button class="pkm-b d" data-a="rn" type="button">Reset progres</button></div><table><tr><th>Siswa</th><th>Kelas</th><th>B1</th><th>B2</th><th>B3</th><th>Rata-rata</th></tr>'+S.map(function(x){var v=rd('prog:'+x[0],{}),k=Object.keys(v);return '<tr><td>'+esc(x[1])+'</td><td>'+esc(bio(x[0]).kelas)+'</td>'+[1,2,3].map(function(n){return '<td>'+(v[n]!=null?v[n]:'–')+'</td>'}).join('')+'<td>'+(k.length?(k.reduce(function(a,n){return a+v[n]},0)/k.length).toFixed(1).replace('.',','):'–')+'</td></tr>'}).join('')+'</table>'}
    if(msg)h+='<p class="pkm-ok">'+msg+'</p>';pn.innerHTML=h;
    if(tab==='materi')materi().forEach(function(m,i){var c=pn.querySelector('[data-i="'+i+'"]');['judul','bab','status','isi','link'].forEach(function(f){c.querySelector('[data-f="'+f+'"]').value=m[f]!=null?m[f]:''})});
    else if(tab==='siswa')pn.querySelector('[data-f="cat"]').value=cat(SW[sel][0])}
  pn.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b||b.tagName==='SELECT')return;var a=b.getAttribute('data-a').split(':'),M;
    if(a[0]==='x'){ov.remove();return}
    if(a[0]==='t'){tab=a[1];draw();return}
    if(a[0]==='am'){M=materi().slice();M.push({id:Date.now(),bab:1,judul:'Materi baru',isi:'',status:'Draf'});wr('materi',M);draw('Materi baru ditambahkan.');return}
    if(a[0]==='sm'){M=materi().slice();var c=pn.querySelector('[data-i="'+a[1]+'"]');['judul','bab','status','isi','link'].forEach(function(f){M[a[1]][f]=c.querySelector('[data-f="'+f+'"]').value});wr('materi',M);draw('Materi disimpan.');return}
    if(a[0]==='dm'){if(!confirm('Hapus materi ini?'))return;M=materi().slice();M.splice(a[1],1);wr('materi',M);draw('Materi dihapus.');return}
    if(a[0]==='sn'){var o={},bad=0;pn.querySelectorAll('[data-n]').forEach(function(i){if(i.value!==''){var v=Math.round(+i.value);if(!(v>=0&&v<=100))bad=1;else o[i.getAttribute('data-n')]=v}});if(bad){draw('Nilai harus 0–100.');return}wr('prog:'+SW[sel][0],o);wr('cat:'+SW[sel][0],pn.querySelector('[data-f="cat"]').value);var bo={};pn.querySelectorAll('[data-b]').forEach(function(i){bo[i.getAttribute('data-b')]=i.value.trim()});wr('bio:'+SW[sel][0],bo);draw('Nilai, biodata, dan catatan '+esc(SW[sel][1])+' disimpan.');return}
    if(a[0]==='rn'){if(!confirm('Reset semua nilai siswa ini?'))return;del('prog:'+SW[sel][0]);draw('Progres direset.')}});
  pn.addEventListener('change',function(e){if(e.target.getAttribute('data-a')==='ss'){sel=+e.target.value;draw()}});
  pnExt(pn,draw);
  ov.addEventListener('click',function(e){if(e.target===ov)ov.remove()});draw();document.body.appendChild(ov)}
/* ===== Fitur tambahan: materi Canva/video, nilai games, absensi, refleksi ===== */
var RASA=['😄 Senang','🙂 Biasa','😕 Bingung','😢 Sedih'],STAT=['Hadir','Izin','Sakit','Alpa'];
function today(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
var absDate=today();
function tgl(t){return new Date(t).toLocaleString('id-ID',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})}
function games(id){return rd('game:'+id,[])}
function refl(id){return rd('refl:'+id,[])}
function absen(d){return rd('absen:'+d,{})}
function absDates(){var L=[];try{Object.keys(localStorage).forEach(function(k){if(k.indexOf('pk3:absen:')===0)L.push(k.slice(10))})}catch(e){}return L.sort().reverse()}
function embed(u){u=(u||'').trim();if(!/^https:\/\//.test(u))return '';var src='',m=/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/.exec(u),g=/drive\.google\.com\/file\/d\/([\w-]+)/.exec(u);
  if(m)src='https://www.youtube.com/embed/'+m[1];
  else if(/canva\.com\/design\//.test(u))src=u.split('?')[0].replace(/\/(edit|view)\/?$/,'')+'/view?embed';
  else if(g)src='https://drive.google.com/file/d/'+g[1]+'/preview';
  return (src?'<div class="pkm-v"><iframe src="'+esc(src)+'" title="Materi" loading="lazy" allow="fullscreen; encrypted-media" allowfullscreen></iframe></div>':'')+'<p style="margin:4px 0 0"><a class="pkm-b" href="'+esc(u)+'" target="_blank" rel="noopener">Buka di tab baru</a></p>'}
function tabs(T,tab){return T.map(function(t){return '<button data-a="t:'+t[0]+'" class="'+(tab===t[0]?'on':'')+'" type="button">'+t[1]+'</button>'}).join('')}
function xtabs(tab){return tabs([['games','Nilai Games'],['absen','Absensi'],['refleksi','Refleksi']],tab)}
function best(G,l){var v=G.filter(function(g){return g.level===l}).map(function(g){return g.skor});return v.length?Math.max.apply(0,v):'–'}
function gtable(G,nama){return G.length?'<table><tr>'+(nama?'<th>Siswa</th>':'')+'<th>Waktu</th><th>Level</th><th>Benar</th><th>Salah</th><th>Nilai</th></tr>'+G.map(function(g){return '<tr>'+(nama?'<td>'+esc(g.nama)+'</td>':'')+'<td>'+tgl(g.t)+'</td><td>'+g.level+'</td><td>'+g.benar+'</td><td>'+g.salah+'</td><td><b>'+g.skor+'</b></td></tr>'}).join('')+'</table>':'<p>Belum ada permainan yang selesai.</p>'}
function rcard(r,nama){return '<div class="pkm-c"><b>'+(nama?esc(nama)+' • ':'')+tgl(r.t)+'</b> • '+esc(r.rasa)+'<p style="margin:6px 0 0"><b>Sudah paham:</b> '+esc(r.paham||'–')+'</p><p style="margin:4px 0 0"><b>Masih sulit:</b> '+esc(r.sulit||'–')+'</p><p style="margin:4px 0 0"><b>Rencana:</b> '+esc(r.rencana||'–')+'</p></div>'}
function xdraw(tab){
  if(tab==='games'){var all=[];var h='<table><tr><th>Siswa</th><th>Main</th><th>Terbaik L1</th><th>L2</th><th>L3</th><th>Rata-rata</th></tr>'+SW.map(function(x){var G=games(x[0]);G.forEach(function(g){all.push({t:g.t,level:g.level,benar:g.benar,salah:g.salah,skor:g.skor,nama:x[1]})});
      return '<tr><td>'+esc(x[1])+'</td><td>'+G.length+'×</td><td>'+best(G,1)+'</td><td>'+best(G,2)+'</td><td>'+best(G,3)+'</td><td>'+(G.length?(G.reduce(function(a,g){return a+g.skor},0)/G.length).toFixed(1).replace('.',','):'–')+'</td></tr>'}).join('')+'</table>';
    all.sort(function(a,b){return b.t-a.t});return h+'<h3 style="margin:16px 0 4px;font-size:16px">Riwayat terbaru</h3>'+gtable(all.slice(0,20),1)}
  if(tab==='absen'){var A=absen(absDate),D=absDates();
    return '<div class="pkm-c"><label>Tanggal<input type="date" data-a="ad" value="'+absDate+'"></label><table><tr><th>Siswa</th><th>Status</th></tr>'+SW.map(function(x){return '<tr><td>'+esc(x[1])+'</td><td><select data-s="'+x[0]+'" style="margin:0"><option value="">–</option>'+STAT.map(function(s){return '<option'+(A[x[0]]===s?' selected':'')+'>'+s+'</option>'}).join('')+'</select></td></tr>'}).join('')+'</table><p><button class="pkm-b p" data-a="sa" type="button">Simpan absensi</button> <button class="pkm-b" data-a="sh" type="button">Tandai semua Hadir</button></p></div>'+
      '<h3 style="margin:16px 0 4px;font-size:16px">Rekap ('+D.length+' hari tercatat)</h3><table><tr><th>Siswa</th>'+STAT.map(function(s){return '<th>'+s+'</th>'}).join('')+'</tr>'+SW.map(function(x){var c={};D.forEach(function(d){var s=absen(d)[x[0]];if(s)c[s]=(c[s]||0)+1});return '<tr><td>'+esc(x[1])+'</td>'+STAT.map(function(s){return '<td>'+(c[s]||0)+'</td>'}).join('')+'</tr>'}).join('')+'</table>'}
  var R=[];SW.forEach(function(x){refl(x[0]).forEach(function(r){R.push([r,x[1]])})});R.sort(function(a,b){return b[0].t-a[0].t});
  return R.length?R.map(function(p){return rcard(p[0],p[1])}).join(''):'<p>Belum ada refleksi dari siswa.</p>'}
function pnExt(pn,draw){
  pn.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b)return;var a=b.getAttribute('data-a');
    if(a==='sh')pn.querySelectorAll('[data-s]').forEach(function(s){s.value='Hadir'});
    if(a==='sa'){var o={};pn.querySelectorAll('[data-s]').forEach(function(s){if(s.value)o[s.getAttribute('data-s')]=s.value});wr('absen:'+absDate,o);draw('Absensi '+absDate+' disimpan.')}});
  pn.addEventListener('change',function(e){if(e.target.getAttribute('data-a')==='ad'){absDate=e.target.value||today();draw()}})}
function ruang(start){pkStyle();var ov=document.createElement('div'),tab=start||'materi',id=ses.id;ov.className='pkm-ov';ov.innerHTML='<div class="pkm-pn"></div>';var pn=ov.firstChild;
  function draw(msg){var h='<div style="display:flex;justify-content:space-between;align-items:center"><h2>Ruang Belajar</h2><button class="pkm-b" data-a="x" type="button">Tutup</button></div><div class="pkm-tb">'+tabs([['bio','Biodata'],['materi','Materi'],['absen','Absensi'],['refleksi','Refleksi'],['games','Nilai Games']],tab)+'</div>';
    if(msg)h+='<p class="pkm-ok">'+msg+'</p>';
    if(tab==='bio'){var b=bio(id);h+='<div class="pkm-c"><table>'+[['Nama',ses.nama],['NISN',id],['Kelas',b.kelas],['No. absen',b.absen],['Jenis kelamin',b.jk],['Wali kelas',b.wali]].map(function(r){return '<tr><th>'+r[0]+'</th><td>'+esc(r[1]||'–')+'</td></tr>'}).join('')+'</table><p style="margin:8px 0 0">Data salah? Hubungi wali kelas.</p></div>'}
    else if(tab==='materi'){var M=materi().filter(function(m){return m.status==='Aktif'});h+=[1,2,3].map(function(n){var L=M.filter(function(m){return +m.bab===n});return '<h3 style="margin:14px 0 4px;font-size:17px">Bab '+n+': '+esc(BAB[n-1].t)+'</h3>'+(L.length?L.map(function(m){return '<div class="pkm-c"><b>'+esc(m.judul)+'</b><p style="margin:6px 0 0;white-space:pre-line">'+esc(m.isi)+'</p>'+embed(m.link)+'</div>'}).join(''):'<p>Belum ada materi.</p>')}).join('')}
    else if(tab==='absen'){var s=absen(today())[id],D=absDates().slice(0,10);
      h+='<div class="pkm-c"><b>Hari ini ('+today()+')</b><p>'+(s?'Status kamu: <span class="pkm-ok">'+s+'</span>':'Kamu belum absen hari ini.')+'</p>'+(s?'':'<button class="pkm-b p" data-a="hadir" type="button">Saya Hadir</button>')+'</div><table><tr><th>Tanggal</th><th>Status</th></tr>'+(D.length?D.map(function(d){return '<tr><td>'+d+'</td><td>'+(absen(d)[id]||'–')+'</td></tr>'}).join(''):'<tr><td colspan="2">Belum ada catatan.</td></tr>')+'</table>'}
    else if(tab==='refleksi'){h+='<div class="pkm-c"><b>Bagaimana perasaanmu setelah belajar hari ini?</b><div class="pkm-r" style="margin:8px 0">'+RASA.map(function(r,i){return '<label style="flex:none"><input type="radio" name="rasa" value="'+r+'"'+(i===0?' checked':'')+' style="width:auto;margin-right:4px">'+r+'</label>'}).join('')+'</div><label>Apa yang sudah kamu pahami?<textarea data-f="paham" rows="2"></textarea></label><label>Bagian mana yang masih sulit?<textarea data-f="sulit" rows="2"></textarea></label><label>Apa yang akan kamu lakukan agar lebih paham?<textarea data-f="rencana" rows="2"></textarea></label><button class="pkm-b p" data-a="kr" type="button">Kirim refleksi</button></div>'+refl(id).slice().reverse().map(function(r){return rcard(r)}).join('')}
    else h+='<p><a class="pkm-b p" href="../games-siswa-desktop/GamesSiswaDesktop.html">Main game</a></p>'+gtable(games(id).slice().reverse());
    pn.innerHTML=h}
  pn.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b)return;var a=b.getAttribute('data-a').split(':');
    if(a[0]==='x')ov.remove();else if(a[0]==='t'){tab=a[1];draw()}
    else if(a[0]==='hadir'){var o=absen(today());o[id]='Hadir';wr('absen:'+today(),o);draw('Absensi tercatat. Selamat belajar!')}
    else if(a[0]==='kr'){var v=function(f){return pn.querySelector('[data-f="'+f+'"]').value.trim()};if(!v('paham')&&!v('sulit')){draw('Tulis minimal apa yang sudah kamu pahami atau yang masih sulit.');return}
      var R=refl(id).slice();R.push({t:Date.now(),rasa:pn.querySelector('[name="rasa"]:checked').value,paham:v('paham'),sulit:v('sulit'),rencana:v('rencana')});wr('refl:'+id,R);draw('Refleksi terkirim ke guru.')}});
  ov.addEventListener('click',function(e){if(e.target===ov)ov.remove()});draw();document.body.appendChild(ov)}
window.PK={bio:bio,ruang:ruang,showMateri:showMateri,master:master,login:login,go:go,reset:reset,quiz:quiz,save:psave,open:popen,next:pnext,BAB:BAB,render:render};

var page=window.PK_PAGE,ses=rd('session',null);
if(page==='masuk'){
  del('session');
  var rs=document.getElementById('reset');
  if(rs)rs.addEventListener('click',function(e){e.preventDefault();reset();var m=document.getElementById('msg');if(m)m.textContent='Data demo dikembalikan ke awal.'});
  return;
}
if(!ses||ses.role!==page){go('MasukDesktop');return}
if(page==='siswa')saveMe(ses.id,ses.nama);
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a&&/MasukDesktop/.test(a.getAttribute('href')))del('session')},true);
/* Navigasi bawah untuk layar kecil (sidebar disembunyikan di bawah lebar lg) */
(function(){
  var S=[['beranda-siswa-desktop/BerandaSiswaDesktop.html','Beranda','home'],['capaian-siswa-desktop/CapaianSiswaDesktop.html','Capaian','flag'],['tujuan-siswa-desktop/TujuanSiswaDesktop.html','Tujuan','target'],['kuis-siswa-desktop/KuisSiswaDesktop.html','Kuis','quiz'],['games-siswa-desktop/GamesSiswaDesktop.html','Games','sports_esports'],['nilai-siswa-desktop/NilaiSiswaDesktop.html','Nilai','grade']];
  var G=[['dasbor-guru-desktop/DasborGuruDesktop.html','Dasbor','dashboard'],['dasbor-guru-desktop/DasborGuruDesktop.html#kelola-materi','Materi','menu_book'],['kelola-soal-guru-desktop/KelolaSoalGuruDesktop.html','Soal','edit_note'],['dasbor-guru-desktop/DasborGuruDesktop.html#input-nilai','Nilai','grade'],['data-siswa-guru-desktop/DataSiswaGuruDesktop.html','Siswa','groups']];
  var L=page==='guru'?G:S,cur=location.pathname.split('/').pop();
  var st=document.createElement('style');
  st.textContent='.pk-bn{position:fixed;left:0;right:0;bottom:0;z-index:50;display:flex;background:#fff;border-top:1px solid #d0d5dd;padding:4px 2px env(safe-area-inset-bottom,0)}.pk-bn a{flex:1;display:flex;flex-direction:column;align-items:center;gap:1px;padding:6px 2px;font:600 11px/1.2 Outfit,sans-serif;color:#475467;text-decoration:none}.pk-bn a.on{color:#1d4ed8}.pk-bn .material-symbols-outlined{font-size:22px}@media(min-width:1024px){.pk-bn{display:none}}@media(max-width:1023px){body{padding-bottom:64px}}';
  document.head.appendChild(st);
  var nav=document.createElement('nav');nav.className='pk-bn';nav.setAttribute('aria-label','Navigasi bawah');
  nav.innerHTML=L.map(function(i){var f=i[0].split('#')[0].split('/').pop();return '<a href="../'+i[0]+'"'+(f===cur&&i[0].indexOf('#')<0?' class="on"':'')+'><span class="material-symbols-outlined" aria-hidden="true">'+i[2]+'</span>'+i[1]+'</a>'}).join('');
  document.body.appendChild(nav);
})();
/* Responsif: HP dan desktop */
(function(){
  var st=document.createElement('style');
  st.textContent='html,body{max-width:100%;overflow-x:hidden}img,canvas,svg{max-width:100%}table{min-width:520px}@media(max-width:640px){main{padding-left:12px!important;padding-right:12px!important}header{flex-wrap:wrap}h1{font-size:1.6rem!important;line-height:1.25!important}.text-display-lg{font-size:2.4rem!important;line-height:1.1!important}button,a.inline-flex{min-height:44px}.pk-back{margin-top:4px}}';
  document.head.appendChild(st);
  document.querySelectorAll('table').forEach(function(t){var p=t.parentElement;if(p){p.style.overflowX='auto';p.style.webkitOverflowScrolling='touch'}});
})();
if(page==='siswa')try{render()}catch(e){}
if(page==='guru'){pkStyle();var fb=document.createElement('button');fb.type='button';fb.className='pkm-fab';fb.textContent='Master Akses';fb.onclick=master;document.body.appendChild(fb)}
if(page==='siswa'){pkStyle();var fs=document.createElement('button');fs.type='button';fs.className='pkm-fab';fs.textContent=absen(today())[ses.id]?'Ruang Belajar':'Ruang Belajar • Absen dulu';fs.onclick=function(){ruang(absen(today())[ses.id]?'materi':'absen')};document.body.appendChild(fs)}
/* Tombol Kembali di setiap halaman */
(function(){
  var home=page==='guru'?'dasbor-guru-desktop/DasborGuruDesktop.html':'beranda-siswa-desktop/BerandaSiswaDesktop.html';
  var isHome=location.pathname.indexOf(home.split('/').pop())>-1;
  var fb='../'+(isHome?'masuk-desktop/MasukDesktop.html':home);
  var st=document.createElement('style');
  st.textContent='.pk-back{display:inline-flex;align-items:center;gap:4px;margin:0 0 6px;padding:5px 12px 5px 8px;border:1px solid #d0d5dd;border-radius:999px;background:#fff;color:#344054;font:600 13px/1.2 Outfit,sans-serif;cursor:pointer;text-decoration:none}.pk-back:hover{background:#f2f4f7}.pk-back .material-symbols-outlined{font-size:18px}';
  document.head.appendChild(st);
  var b=document.createElement('a');b.className='pk-back';b.href=fb;b.setAttribute('aria-label','Kembali ke halaman sebelumnya');
  b.innerHTML='<span class="material-symbols-outlined" aria-hidden="true">arrow_back</span>Kembali';
  b.addEventListener('click',function(e){
    var ok=false;try{ok=document.referrer&&new URL(document.referrer).origin===location.origin&&history.length>1}catch(x){}
    if(ok){e.preventDefault();history.back()}
  });
  var h=document.querySelector('header'),t=h&&h.firstElementChild;
  if(t)t.insertBefore(b,t.firstChild);
  else{var m=document.querySelector('main')||document.body;m.insertBefore(b,m.firstChild)}
})();
var sel=window.PK_SNAP||[];
sel.forEach(function(s){var h=rd('snap:'+s,null),el=document.querySelector(s);if(h!==null&&el)el.innerHTML=h});
if(sel.length){
  var tm;
  function save(){sel.forEach(function(s){var el=document.querySelector(s);if(!el)return;var c=el.cloneNode(true);
    c.querySelectorAll('.hidden').forEach(function(x){x.classList.remove('hidden')});wr('snap:'+s,c.innerHTML)})}
  new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(save,150)}).observe(document.body,{subtree:true,childList:true,characterData:true});
}
if(page==='guru'){var gi=ses.nama.replace(/^(Ibu|Bapak)\s+/,'').split(/\s+/).map(function(x){return x[0]}).join('').slice(0,2).toUpperCase();
  var gw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),gn,ga=[];while(gn=gw.nextNode())ga.push(gn);
  ga.forEach(function(n){var t=n.nodeValue;if(t.indexOf('Ibu Siti Aminah')>-1)n.nodeValue=t.replace('Ibu Siti Aminah',ses.nama);else if(t.trim()==='SA')n.nodeValue=t.replace('SA',gi)})}
if(page==='siswa'){
  var ex=rd('stars:'+ses.id,0),ini=ses.nama.split(/\s+/).map(function(x){return x[0]}).join('').slice(0,2).toUpperCase();
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n,all=[];while(n=w.nextNode())all.push(n);
  all.forEach(function(n){var t=n.nodeValue;
    if(t.indexOf('Budi Santoso')>-1)n.nodeValue=t.replace('Budi Santoso',ses.nama);
    else if(t.indexOf('0001458291')>-1)n.nodeValue=t.replace('0001458291',ses.id);
    else if(t.trim()==='BS')n.nodeValue=t.replace('BS',ini);
    else if(/^\s*12 Bintang\s*$/.test(t))n.nodeValue=t.replace('12',String(12+ex))});
  [['dStars','desktop-star-count'],['desktopStars','desktop-game-stars']].forEach(function(p){
    if(typeof window[p[0]]==='undefined')return;
    window[p[0]]=12+ex;var el=document.getElementById(p[1]);if(el)el.textContent=(12+ex)+' Bintang';
    setInterval(function(){wr('stars:'+ses.id,Math.max(0,window[p[0]]-12))},1000);
  });
}
})();
