/* ---------- folder generator ---------- */
const icon = {heart:'i-heart', bolt:'i-bolt', star:'i-star', fly:'i-fly', clapperboard:'i-clapperboard'};
function folder(ic, tone){
  const c = tone==='y' ? '#EFE8B2' : '#F2D5D8', d = tone==='y' ? '#DCD393' : '#E4B7BD';
  return `<svg viewBox="0 0 120 92" aria-hidden="true">
   <path d="M6 14a6 6 0 0 1 6-6h28l8 8h60a6 6 0 0 1 6 6v58a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6z" fill="${d}" stroke="#2C1E1A" stroke-width="3"/>
   <g class="fold-front"><rect x="6" y="26" width="108" height="60" rx="6" fill="${c}" stroke="#2C1E1A" stroke-width="3"/>
   <path d="M12 32h96" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/>
   <svg x="46" y="40" width="28" height="28" viewBox="0 0 16 16" style="color:#2C1E1A"><use href="#${icon[ic]}"/></svg></g></svg>`;
}

/* ---------- data (edit me) ---------- */
const skills=[['System analysis','bolt','y'],['Film Production & Scheduling','clapperboard','p'],['Frontend Web Development','heart','y'],['Cross-functional Communication & Coordination','fly','p']];
const tools=[['Python, HTML/CSS/JS','bolt','p'],['VS Code, Git / GitHub','star','y'],['Capcut','fly','p'],['Figma, Notion, Google Workspace','heart','y']];
const languages=['Indonesian (Native)','English (Intermediate)','Spanish (Basic\u2013Conversational)'];
const badge=(a)=>a.map(([n,i,t])=>`<div class="badge"><div class="folder" style="width:64px">${folder(i,t)}</div>${n}</div>`).join('');
skillBadges.innerHTML=badge(skills); toolBadges.innerHTML=badge(tools);
languageBadges.innerHTML=languages.map(language=>`<span class="language-tag">${language}</span>`).join('');


const modal=document.getElementById('modal'),mBody=document.getElementById('mBody');
mClose.onclick=()=>modal.close();
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});

const showPhotoViewer=(src,alt,caption='')=>{
  mBody.innerHTML=`<div class="exp-viewer">
    <h3 id="mTitle">${alt}</h3>
    ${caption?`<p class="exp-viewer-caption">${caption}</p>`:''}
    <div class="exp-viewer-controls" aria-label="Photo zoom controls">
      <button type="button" data-zoom="out" aria-label="Zoom out" disabled>−</button>
      <button type="button" data-zoom="reset" aria-label="Reset zoom">Reset zoom</button>
      <button type="button" data-zoom="in" aria-label="Zoom in">+</button>
    </div>
    <div class="exp-viewer-stage"><img class="exp-viewer-image" src="${src}" alt="${alt}" data-scale="1"></div>
  </div>`;
  modal.showModal();
};

const exps=[
 {role:'Head of Marketing · Co-founder',org:'Lel-Ong',period:'Tugas Besar Manor',description:'Leading brand, content, and O2O campaigns for a preloved fashion startup.',image:'IMAGES/KELOMPOK_TERFAVORIT.jpg',alt:'Foto kelompok terfavorit Lel-Ong',tone:'y'},
 {role:'Producer & Coordinator',org:'Catatan Akhir Sekolah (CAS)',period:'Pengalaman Kepanitiaan',description:'Menjadi produser dan koordinator dalam proyek Catatan Akhir Sekolah (CAS).',image:'IMAGES/PRODUSERCAS.jpg',alt:'Foto proyek Catatan Akhir Sekolah (CAS)',tone:'y'},
 {role:'Jurnalis Sastra',org:'Organisasi Jurnalis Sastra',period:'Organisasi',description:'Writing and editing stories and features for a literary community.',image:'IMAGES/JURSAS.jpg',alt:'Foto kegiatan Jurnalis Sastra',tone:'p'},
 {role:'Wakil Ketua MPK',org:'MPK-OSIS',period:'Organisasi',description:'',image:'IMAGES/WAKILMPK.jpg',alt:'Foto Wakil MPK',tone:'p'}
];
const education=[
 {title:'Information System',institution:'Universitas Tanjungpura',period:'Currently studying',description:'Studying Information Systems, where technology, management, and business meet.'},
 {title:'SMAN 4 (TETRA)',institution:'Pontianak',period:'2023-2026'},
 {title:'SMPN 1',institution:'Pontianak',period:'2021-2023'},
 {title:'SDIT AL-HIKMAH',institution:'Pontianak',period:'2016-2021'}
];
tl.innerHTML=exps.map(e=>`<div class="exp"><div class="card ${e.tone==='p'?'p':''}">${e.image?`<img class="exp-photo" src="${e.image}" alt="${e.alt}">`:''}<div class="when">${e.period}</div><h3>${e.role}</h3><span class="tag ${e.tone==='p'?'':'p'}">${e.org}</span>${e.description?`<p style="margin-top:8px">${e.description}</p>`:''}</div></div>`).join('');
tl.querySelectorAll('.exp-photo').forEach(image=>{
  const trigger=document.createElement('button');
  trigger.type='button';
  trigger.className='exp-photo-trigger';
  trigger.setAttribute('aria-label',`View larger photo: ${image.alt}`);
  image.parentNode.insertBefore(trigger,image);
  trigger.append(image);
  trigger.addEventListener('click',()=>showPhotoViewer(image.src,image.alt));
});
document.getElementById('resume').addEventListener('click',()=>{
  mBody.innerHTML=`<div class="resume-modal">
    <h3 id="mTitle" class="resume-modal-title">Resume</h3>
    <div class="resume-sheet">
      <header class="resume-head">
        <p class="resume-eyebrow">INFORMATION SYSTEMS · FILM</p>
        <h3>Kayla N. Az-Zahra </h3>
        <p>Information Systems student at Universitas Tanjungpura · Pontianak, West Kalimantan</p>
      </header>
      <div class="resume-layout">
        <div class="resume-main">
          <div class="resume-block">
            <h3>Profile</h3>
            <p>Information Systems student combining systems analysis, design, and storytelling, with experience in marketing, film production, and student organizations.</p>
          </div>
          <div class="resume-block">
            <h3>Experience</h3>
            <div id="resumeExperience">${exps.map(e=>`<article class="resume-item">
              <h4>${e.role}</h4><p class="resume-org">${e.org}</p>${e.description?`<p>${e.description}</p>`:''}
            </article>`).join('')}</div>
          </div>
        </div>
        <aside class="resume-sidebar">
          <div class="resume-block">
            <h3>Education</h3>
            ${education.map(item=>`<article class="resume-item">
              <h4>${item.title}</h4><p class="resume-org">${item.institution} · ${item.period}</p>${item.description?`<p>${item.description}</p>`:''}
            </article>`).join('')}
          </div>
          <div class="resume-block">
            <h3>Skills &amp; tools</h3>
            <ul class="resume-list">${[...skills.map(([name])=>name),...tools.map(([name])=>name)].map(item=>`<li>${item}</li>`).join('')}</ul>
          </div>
          <div class="resume-block">
            <h3>Languages</h3>
            <ul class="resume-list">${languages.map(language=>`<li>${language}</li>`).join('')}</ul>
          </div>
        </aside>
      </div>
    </div>
  </div>`;
  modal.showModal();
});
mBody.addEventListener('click',e=>{
  const button=e.target.closest('[data-zoom]');
  if(!button) return;
  const image=mBody.querySelector('.exp-viewer-image');
  if(!image) return;
  const currentScale=Number(image.dataset.scale);
  const nextScale=button.dataset.zoom==='reset'?1:currentScale+(button.dataset.zoom==='in'?0.5:-0.5);
  const scale=Math.min(3,Math.max(1,nextScale));
  image.dataset.scale=scale;
  image.style.transform=`scale(${scale})`;
  mBody.querySelector('[data-zoom="out"]').disabled=scale===1;
  mBody.querySelector('[data-zoom="in"]').disabled=scale===3;
});

/* ---------- drag stickers ---------- */
document.querySelectorAll('.drag').forEach(el=>{
  let sx,sy,ox=0,oy=0;
  el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);el.classList.add('on');sx=e.clientX;sy=e.clientY;
    ox=parseFloat(el.style.getPropertyValue('--x'))||0;oy=parseFloat(el.style.getPropertyValue('--y'))||0;el.style.animation='none'});
  el.addEventListener('pointermove',e=>{if(!el.classList.contains('on'))return;
    el.style.setProperty('--x',ox+e.clientX-sx+'px');el.style.setProperty('--y',oy+e.clientY-sy+'px')});
  const up=()=>el.classList.remove('on');
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
});

/* ---------- stickers burst outward from the notebook on load ---------- */
(()=>{
  const nb=document.querySelector('.nb'); if(!nb) return;
  const b=nb.getBoundingClientRect(), cx=b.left+b.width/2, cy=b.top+b.height/2;
  document.querySelectorAll('.stage .drag').forEach(el=>{
    const r=el.getBoundingClientRect(), k=el.firstElementChild;
    el.style.setProperty('--fx',(cx-(r.left+r.width/2))+'px');
    el.style.setProperty('--fy',(cy-(r.top+r.height/2))+'px');
    k.style.animation='none'; void k.offsetWidth; k.style.animation='';
  });
})();

const asciiArt=document.querySelector('.ascii');
if(asciiArt)asciiArt.addEventListener('pointerenter',()=>asciiArt.classList.add('is-visible'));

/* ---------- scroll reveal (ink + handwriting) ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.3});
document.querySelectorAll('section,.hero,.ink,.write').forEach(n=>io.observe(n));

/* ---------- typewriter ---------- */
(()=>{
  const el=document.getElementById('typed'); if(!el) return;
  const words=['Information Systems Student','Film Producer','Content Creator', 'Startup Co-founder'];
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(still){el.textContent=words[0];return}
  let w=0,i=0,del=false;
  (function tick(){
    const word=words[w];
    el.textContent=word.slice(0,i);
    let t=del?38:85+Math.random()*70;           // uneven typing speed feels human
    if(!del&&i===word.length){del=true;t=1500}
    else if(del&&i===0){del=false;w=(w+1)%words.length;t=350}
    else i+=del?-1:1;
    setTimeout(tick,t);
  })();
})();

/* ---------- active nav while scrolling ---------- */
(()=>{
  const links=[...document.querySelectorAll('.top nav a')];
  const targets=links.map(link=>({link,target:document.querySelector(link.getAttribute('href'))})).filter(item=>item.target);
  const header=document.querySelector('.top');
  let updateScheduled=false;
  const updateActiveLink=()=>{
    const activeLine=header.getBoundingClientRect().bottom+24;
    const orderedTargets=[...targets].sort((a,b)=>a.target.getBoundingClientRect().top-b.target.getBoundingClientRect().top);
    const activeTarget=orderedTargets.filter(item=>item.target.getBoundingClientRect().top<=activeLine).pop()||targets[0];
    links.forEach(link=>{
      const active=link===activeTarget.link;
      link.classList.toggle('on',active);
      if(active)link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  };
  window.addEventListener('scroll',()=>{
    if(updateScheduled)return;
    updateScheduled=true;
    requestAnimationFrame(()=>{updateActiveLink();updateScheduled=false});
  },{passive:true});
  window.addEventListener('resize',updateActiveLink);
  updateActiveLink();
})();

/* ---------- "What I look for": auto-check demo, then user can toggle ---------- */
(()=>{
  const card=document.getElementById('look-card'),list=document.getElementById('checks'),cur=document.getElementById('handCur');
  if(!card) return;
  const boxes=[...list.querySelectorAll('input')];
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){boxes.forEach(b=>b.checked=true);return}
  const move=(b)=>{const r=b.getBoundingClientRect(),l=list.getBoundingClientRect();return `translate(${r.left-l.left+8}px,${r.top-l.top+8}px)`};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  let ran=false, busy=false;
  new IntersectionObserver(async(es,ob)=>{
    if(ran||!es[0].isIntersecting) return; ran=true; ob.disconnect(); busy=true;
    cur.style.transition='none';cur.style.transform=move(boxes[0]).replace(/\(.*?,/,'(-40px,');cur.classList.add('go');
    await wait(60);cur.style.transition='';
    for(const b of boxes){
      if(b.checked) continue;                       // user got there first
      const p=move(b);cur.style.transform=p;cur.style.setProperty('--p',p);
      await wait(800);cur.classList.add('tap');await wait(130);
      b.checked=true;cur.classList.remove('tap');cur.style.transform=p;await wait(450);
    }
    cur.classList.remove('go');busy=false;
  },{threshold:.55}).observe(card);
})();

/* ---------- campus notes (ospek) ---------- */
/* ---------- campus notes (ospek): uniform structure ---------- */
const T='font-family="Gaegu,cursive" fill="#2C1E1A" text-anchor="middle"';
const campusNotes=[
 {id:'hmsi',title:'Tentang HMSI',sub:'Partisi 1 · Materi 1',ic:'star',tone:'p',t:'-2deg',
  speaker:'Nabil Nur Fauzan & Syukri Mar-Am, S.Kom.',
  visual:`<svg viewBox="0 0 300 140" role="img" aria-label="HMSI menjembatani kegiatan akademik dan non-akademik"><g stroke="#2C1E1A" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="70" width="84" height="56" rx="8" fill="#F2D5D8"/><rect x="208" y="70" width="84" height="56" rx="8" fill="#EFE8B2"/><path d="M92 96C122 40 178 40 208 96" fill="none" stroke-width="5"/><path d="M114 68v28M150 52v44M186 68v28" fill="none" stroke-width="2"/></g><g ${T} font-size="15"><text x="50" y="104">Akademik</text><text x="250" y="104">Non-akademik</text><text x="150" y="30" font-size="20" font-weight="700">HMSI</text><text x="150" y="136" fill="#B5616B">sejak 23 Juli 2016</text></g></svg>`,
  points:['HMSI (Himpunan Mahasiswa Sistem Informasi) dibentuk pada 23 Juli 2016.','Perannya sebagai sarana komunikatif dan akomodatif bagi mahasiswa.','Menjadi penyambung antara kegiatan akademik dan non-akademik.','Menyalurkan informasi tentang lomba-lomba.','Visi: mewujudkan mahasiswa Sistem Informasi MIPA yang inovatif dan adaptif.'],
  idea:'Himpunan bukan sekadar organisasi di atas kertas. Ia adalah jembatan yang menghubungkan kehidupan di kelas dengan pengembangan diri di luar kelas, sehingga mahasiswa tidak berjalan sendirian.',
  insight:'Dari sesi ini aku belajar bahwa bekal kuliah tidak berhenti di nilai. Lingkungan yang aktif membagikan informasi lomba dan kegiatan membuka peluang yang sulit kutemukan sendiri. Kata "inovatif" dan "adaptif" juga terasa dekat dengan dunia perkuliahan yang sedang kujalani.'},

 {id:'si',title:'Sistem Informasi',sub:'Partisi 1 · Materi 2',ic:'bolt',tone:'y',t:'1.5deg',
  speaker:'Devi Gusmita, S.Kom., M.Kom.',
  visual:`<svg viewBox="0 0 300 150" role="img" aria-label="Sistem Informasi berada di antara teknologi, manajemen, dan bisnis"><g stroke="#2C1E1A" stroke-width="2.5" fill-opacity=".8"><circle cx="120" cy="62" r="46" fill="#F2D5D8"/><circle cx="180" cy="62" r="46" fill="#EFE8B2"/><circle cx="150" cy="104" r="42" fill="#E9B9BD"/></g><g ${T} font-size="15"><text x="94" y="52">Teknologi</text><text x="206" y="52">Manajemen</text><text x="150" y="126">Bisnis</text><text x="150" y="86" font-size="22" font-weight="700" fill="#B5616B">SI</text></g></svg>`,
  points:['Sistem Informasi adalah hubungan antara teknologi, manajemen, dan bisnis.','Etika berkomunikasi di lingkungan kuliah: sampaikan gagasan dengan sopan santun.','Hubungi dosen, senior, atau rekan hanya pada jam kerja.'],
  idea:'Sistem Informasi bukan hanya soal membuat program. Bidang ini mengelola informasi supaya proses bisnis berjalan lebih baik, dan itu menuntut kemampuan teknis sekaligus etika dalam bekerja dengan orang lain.',
  insight:'Tiga unsur itu menjelaskan kenapa aku nyaman berpindah antara analisis sistem, desain, dan pemasaran. Etika jam kerja juga pengingat sederhana bahwa menghargai waktu orang lain adalah bagian dari profesionalisme.'},

 {id:'speak',title:'Public Speaking',sub:'Partisi 2 · Materi 1',ic:'heart',tone:'p',t:'-1deg',
  speaker:'Irwansyah',
  visual:`<svg viewBox="0 0 300 150" role="img" aria-label="Empat unsur public speaking"><g stroke="#2C1E1A" stroke-width="2.5" stroke-linejoin="round"><path d="M20 14h260a10 10 0 0 1 10 10v72a10 10 0 0 1-10 10H120l-24 28v-28H20a10 10 0 0 1-10-10V24a10 10 0 0 1 10-10z" fill="#FAF6F0"/><rect x="24" y="30" width="118" height="26" rx="13" fill="#F2D5D8"/><rect x="158" y="30" width="118" height="26" rx="13" fill="#EFE8B2"/><rect x="24" y="66" width="118" height="26" rx="13" fill="#EFE8B2"/><rect x="158" y="66" width="118" height="26" rx="13" fill="#F2D5D8"/></g><g ${T} font-size="14"><text x="83" y="48">Penampilan rapi</text><text x="217" y="48">Bahasa terstruktur</text><text x="83" y="84">Kontak mata</text><text x="217" y="84">Gestur nyaman</text></g></svg>`,
  points:['Public speaking adalah teknik memengaruhi pendengar di depan khalayak ramai.','Jaga penampilan agar rapi.','Gunakan tata bahasa yang terstruktur.','Jaga kontak mata dengan pendengar.','Gunakan gestur yang tepat supaya pendengar nyaman dan percaya pada pembicara.'],
  idea:'Kepercayaan pendengar tidak hanya dibangun oleh isi pesan, tetapi juga oleh cara menyampaikannya: penampilan, struktur kalimat, tatapan, dan bahasa tubuh bekerja bersama.',
  insight:'Keterampilan ini berguna di banyak hal yang kujalani, dari mempresentasikan strategi pemasaran dan memaparkan ide proyek sampai berkomunikasi dalam produksi film. Pesan yang bagus tetap perlu disampaikan dengan meyakinkan.'},

 {id:'psy',title:'Psikologi & Kompas Jiwa',sub:'Partisi 2 · Materi 2',ic:'fly',tone:'y',t:'2deg',
  speaker:'Fitri',
  visual:`<svg viewBox="0 0 320 150" role="img" aria-label="Lima poin Kompas Jiwa"><path d="M32 70H288" stroke="#2C1E1A" stroke-width="2.5" stroke-dasharray="5 5"/><g stroke="#2C1E1A" stroke-width="2.5"><circle cx="32" cy="70" r="15" fill="#F2D5D8"/><circle cx="96" cy="70" r="15" fill="#EFE8B2"/><circle cx="160" cy="70" r="15" fill="#F2D5D8"/><circle cx="224" cy="70" r="15" fill="#EFE8B2"/><circle cx="288" cy="70" r="15" fill="#F2D5D8"/></g><g ${T} font-size="17" font-weight="700"><text x="160" y="28" font-size="22" fill="#B5616B">Kompas Jiwa</text><text x="32" y="76">1</text><text x="96" y="76">2</text><text x="160" y="76">3</text><text x="224" y="76">4</text><text x="288" y="76">5</text></g><g ${T} font-size="12"><text x="32" y="106">Titik</text><text x="32" y="120">Balik</text><text x="96" y="106">Modal</text><text x="96" y="120">Awal</text><text x="160" y="106">Celah</text><text x="160" y="120">Pertumbuhan</text><text x="224" y="106">Potensi</text><text x="224" y="120">Diri</text><text x="288" y="106">Arah</text><text x="288" y="120">Hidup</text></g></svg>`,
  points:['Menjaga kesehatan psikologis penting, terutama saat transisi dari SMA ke perkuliahan.','Budaya belajar di kampus sangat berbeda dari SMA.','Mahasiswa bisa mengalami stres akibat tekanan besar saat kuliah.','Kompas Jiwa: menulis hal-hal yang dialami untuk mengenal diri lebih dalam, lewat lima poin: Titik Balik, Modal Awal, Celah Pertumbuhan, Potensi Diri, dan Arah Hidup.'],
  idea:'Mengenal diri adalah bekal yang sama pentingnya dengan pengetahuan akademik. Menuliskan pengalaman membantu kita melihat dari mana kita mulai, apa yang bisa dikembangkan, dan ke mana kita ingin melangkah.',
  insight:'Aku menganggap Kompas Jiwa sebagai kebiasaan kecil yang bisa diulang di setiap fase baru, bukan hanya di awal kuliah. Merawat pikiran sama pentingnya dengan merawat jadwal dan tugas.'}
];
const notesEl=document.getElementById('notes');
notesEl.innerHTML=campusNotes.map(n=>`<div class="note" data-id="${n.id}" style="--t:${n.t}"><button class="folder" aria-label="Buka catatan: ${n.title}">${folder(n.ic,n.tone)}</button><h3>${n.title}</h3><small>${n.sub}</small></div>`).join('');
notesEl.addEventListener('click',e=>{
  const card=e.target.closest('.note'); if(!card) return;
  const n=campusNotes.find(x=>x.id===card.dataset.id);
  mBody.innerHTML=`<h3 id="mTitle">${n.title}</h3><span class="tag p m-role">${n.sub}</span>${n.speaker?`<span class="tag">Narasumber: ${n.speaker}</span>`:''}
  ${n.visual?`<div class="m-visual">${n.visual}</div>`:''}
  ${n.photo?`<img class="m-photo" src="${n.photo}" alt="Dokumentasi sesi ${n.title}">`:''}
  <h4 class="m-h">Poin esensial</h4><ul>${n.points.map(p=>`<li>${p}</li>`).join('')}</ul>
  ${n.idea?`<h4 class="m-h">Gagasan utama</h4><p>${n.idea}</p>`:''}
  <h4 class="m-h">Insight pribadi</h4><p class="takeaway">${n.insight||n.take}</p>`;
  modal.showModal();
});

/* ---------- selected works: one folder that bursts open into a photo collage ---------- */
// x,y = card position (% of the board), r = tilt (deg), img = path to the photo
// Items are listed clockwise, so the dotted trail loops around the folder.
const vaultItems=[
 {title:'Kelompok Terfavorit',tag:'Business Plan Manor',tone:'p',x:0,y:0,r:-5,img:'IMAGES/KELOMPOK_TERFAVORIT.jpg',focus:'50% 65%',cap:'2026'},
 {title:'Producer Film',tag:'My JOB',tone:'y',x:20,y:0,r:3,img:'IMAGES/PRODUCER.jpg',focus:'50% 50%',cap:'2023-now'},
 {title:'Producer Film',tag:'My - JOB',tone:'p',x:40,y:0,r:-3,img:'IMAGES/PERODUSER.jpg',focus:'50% 42%',cap:'2023-now'},
 {title:'Kepanitiaan Infest 2027',tag:'KHM',tone:'y',x:60,y:0,r:4,img:'IMAGES/khm.jpg',focus:'50% 90%',cap:'Infest 2027'},
 {title:'YONOK',tag:'Our Film',tone:'p',x:80,y:0,r:-4,img:'IMAGES/FILM_YONOK.jpg',focus:'50% 60%',cap:'2026'},
 {title:'Pejuang Sampah',tag:'Our Film',tone:'y',x:82,y:32,r:4,img:'IMAGES/FILMPEJUANNGSAMPAH.jpg',focus:'50% 100%',cap:'2026'},
 {title:'Amoretra',tag:'CLASH OF 2026 (48)',tone:'p',x:80,y:64,r:-4,img:'IMAGES/AMORE.jpg',focus:'50% 54%',cap:'2026'},
 {title:'Amoretra',tag:'CLASH OF 2026 (48)',tone:'y',x:60,y:64,r:3,img:'IMAGES/AMORETR.jpg',focus:'50% 100%',cap:'2026'},
 {title:'Amoretra',tag:'CLASH OF 2026 (48)',tone:'p',x:40,y:64,r:-3,img:'IMAGES/AMORETRA.jpg',focus:'50% 42%',cap:'2026'},
 {title:'My Bestfriend',tag:'FOURTH',tone:'y',x:20,y:64,r:4,img:'IMAGES/BESTFRIEND_GW.jpg',focus:'50% 50%',cap:'Dear...'},
 {title:'SI PALING SIBUK',tag:'My Mine Film',tone:'p',x:0,y:32,r:-4,img:'IMAGES/MY_FILMGWEH.jpg',focus:'50% 48%',cap:'2026'}
];
const decor=[{ic:'star',x:27,y:12,r:-12,c:'#EFE8B2'},{ic:'heart',x:60,y:14,r:10,c:'#F2D5D8'},{ic:'star',x:92,y:62,r:14,c:'#F2D5D8'},{ic:'heart',x:28,y:50,r:-8,c:'#EFE8B2'},{ic:'star',x:73,y:50,r:8,c:'#EFE8B2'}];

const vault=document.getElementById('vault'),pile=document.getElementById('pile'),vToggle=document.getElementById('vaultToggle');
vToggle.insertAdjacentHTML('afterbegin',folder('star','y'));
const tileBg=v=>v.tone==='y'?'#EFE8B2':'#F2D5D8';
pile.innerHTML=vaultItems.map((v,i)=>`<figure class="wk" style="left:${v.x}%;top:${v.y}%;--r:${v.r}deg;--i:${i}"><button type="button" class="wk-photo-trigger" aria-label="View larger photo: ${v.title}"><span class="wk-photo" style="background:${tileBg(v)}"><img src="${v.img}" alt="${v.title}" style="object-position:${v.focus}"></span></button><figcaption class="wk-cap"><span class="wk-tag">${v.tag}</span><b>${v.title}</b><span>${v.cap}</span></figcaption></figure>`).join('')
 + decor.map((d,i)=>`<span class="dec" style="left:${d.x}%;top:${d.y}%;--r:${d.r}deg;--i:${i+8};color:${d.c}"><svg viewBox="0 0 16 16" aria-hidden="true"><use href="#${icon[d.ic]}"/></svg></span>`).join('');
pile.querySelectorAll('.wk-photo-trigger').forEach((trigger,i)=>{
  const item=vaultItems[i];
  trigger.addEventListener('click',()=>showPhotoViewer(item.img,item.title,`${item.tag} · ${item.cap}`));
});

// dotted trail through the card centers (closed loop)
(()=>{
  const P=vaultItems.map(v=>[v.x+8.5,v.y+15]), mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
  let d='M'+mid(P[P.length-1],P[0]);
  P.forEach((p,i)=>{d+=' Q'+p+' '+mid(p,P[(i+1)%P.length])});
  document.getElementById('trailPath').setAttribute('d',d);
})();

// every card starts hidden at the folder's center, so it flies out from inside it
const setOffsets=()=>pile.querySelectorAll('.wk,.dec').forEach(el=>{
  el.style.setProperty('--cx',(vault.clientWidth/2-(el.offsetLeft+el.offsetWidth/2))+'px');
  el.style.setProperty('--cy',(vault.clientHeight/2-(el.offsetTop+el.offsetHeight/2))+'px');
});
setOffsets(); addEventListener('resize',setOffsets); addEventListener('load',setOffsets);
if(document.fonts) document.fonts.ready.then(setOffsets);

vToggle.addEventListener('click',()=>{
  const open=vault.classList.toggle('open');
  vToggle.setAttribute('aria-expanded',open);
  vToggle.querySelector('.vt').textContent=open?'click to close':'click to open';
});