/* script.js
  - Kuis SMP -> rekomendasi SMA/SMK/MA
  - Simpan hasil di localStorage, print/export, dark mode, contact form
*/

const QUESTIONS = [
  // 12 pertanyaan singkat, tiap opsi punya bobot ke sekolah/jurusan
  {
    id: "minat",
    q: "Minat utama kamu?",
    type: "single",
    options: [
      {label:"Sains & eksperimen", weight: {"SMA_IPA":3,"SMK_Teknis":1,"MA_IPA":2}},
      {label:"Sosial & studi kemanusiaan", weight: {"SMA_IPS":3,"MA_IPS":3}},
      {label:"Teknologi & komputer", weight: {"SMK_Teknis":3,"SMA_IPA":1}},
      {label:"Seni & kreativitas", weight: {"SMK_Multimedia":3,"SMA_Bahasa":1}},
      {label:"Bisnis & manajemen", weight: {"SMA_IPS":2,"SMK_Akuntansi":2}},
      {label:"Perhotelan / layanan", weight: {"SMK_Perhotelan":3}}
    ]
  },
  {
    id: "mapel",
    q: "Mata pelajaran favoritmu?",
    type: "single",
    options: [
      {label:"IPA (Fisika/Biologi/Kimia)", weight: {"SMA_IPA":3,"SMK_Teknis":1,"MA_IPA":2}},
      {label:"IPS (Ekonomi/Geografi/Sejarah)", weight: {"SMA_IPS":3,"SMK_Akuntansi":1}},
      {label:"Bahasa (Indonesia/Inggris)", weight: {"SMA_Bahasa":3,"SMK_Perhotelan":1,"MA_IPS":1}},
      {label:"Seni/Desain", weight: {"SMK_Multimedia":3}},
      {label:"Komputer/TIK", weight: {"SMK_Teknis":3,"SMK_RPL":2}}
    ]
  },
  {
    id: "skill",
    q: "Kemampuan yang paling kamu kuasai?",
    type: "single",
    options: [
      {label:"Logika & analitis", weight: {"SMA_IPA":2,"SMK_RPL":2,"SMK_Teknis":1}},
      {label:"Praktik & keterampilan tangan", weight: {"SMK_Teknis":2,"SMK_TataBoga":2}},
      {label:"Desain & visual", weight: {"SMK_Multimedia":3}},
      {label:"Hafalan & teori", weight: {"MA_IPS":2,"SMA_Bahasa":1}},
      {label:"Komunikasi & presentasi", weight: {"SMA_IPS":2,"SMK_Perhotelan":2}}
    ]
  },
  {
    id: "personality",
    q: "Kepribadianmu?",
    type: "single",
    options: [
      {label:"Introvert (suka pekerjaan individu)", weight: {"SMA_IPA":1,"SMK_RPL":1,"SMA_Bahasa":1}},
      {label:"Extrovert (suka interaksi)", weight: {"SMK_Perhotelan":2,"SMA_IPS":1}},
      {label:"Kolaboratif (suka tim)", weight: {"SMK_Teknis":1,"SMA_IPS":1}},
      {label:"Praktis (suka kerja langsung)", weight: {"SMK_Teknis":2,"SMK_TataBoga":2}}
    ]
  },
  {
    id: "activity",
    q: "Aktivitas yang sering kamu lakukan di waktu luang?",
    type: "single",
    options: [
      {label:"Eksperimen / percobaan sains", weight: {"SMA_IPA":3}},
      {label:"Belajar bahasa / menulis", weight: {"SMA_Bahasa":3}},
      {label:"Membuat konten / desain", weight: {"SMK_Multimedia":3}},
      {label:"Merakit / memperbaiki peralatan", weight: {"SMK_Teknis":3}},
      {label:"Memasak / mencoba resep", weight: {"SMK_TataBoga":3}},
      {label:"Ikut organisasi / jualan kecil-kecilan", weight: {"SMA_IPS":2,"SMK_Akuntansi":1}}
    ]
  },
  {
    id: "cita",
    q: "Cita-cita (pilih yang paling mendekati)",
    type: "single",
    options: [
      {label:"Peneliti / dokter / ilmuwan", weight: {"SMA_IPA":3,"MA_IPA":2}},
      {label:"Guru / akademisi", weight: {"SMA_Bahasa":2,"MA_IPS":1}},
      {label:"Programmer / developer", weight: {"SMK_RPL":3,"SMK_Teknis":2}},
      {label:"Desainer / konten kreator", weight: {"SMK_Multimedia":3}},
      {label:"Chef / kuliner profesional", weight: {"SMK_TataBoga":3}},
      {label:"Pengusaha / wirausaha", weight: {"SMA_IPS":2,"SMK_Akuntansi":2}}
    ]
  },
  {
    id: "nilai",
    q: "Nilai mata pelajaran mana yang paling kuat di rapormu?",
    type: "single",
    options: [
      {label:"Matematika", weight: {"SMA_IPA":2,"SMK_RPL":1}},
      {label:"IPA", weight: {"SMA_IPA":3}},
      {label:"Bahasa (Ind/Inggris)", weight: {"SMA_Bahasa":3,"MA_IPS":1}},
      {label:"Prakarya / produktif", weight: {"SMK_Teknis":2,"SMK_TataBoga":2}},
      {label:"Ekonomi / bisnis", weight: {"SMA_IPS":2,"SMK_Akuntansi":3}}
    ]
  },
  {
    id: "hobby",
    q: "Hobi yang paling sering kamu lakukan?",
    type: "single",
    options: [
      {label:"Menggambar / ilustasi", weight: {"SMK_Multimedia":3}},
      {label:"Main game / coding", weight: {"SMK_RPL":3}},
      {label:"Membaca & menulis", weight: {"SMA_Bahasa":2}},
      {label:"Mencicipi & memasak", weight: {"SMK_TataBoga":3}},
      {label:"Jelajah alam / eksperimen", weight: {"SMA_IPA":2}}
    ]
  },
  {
    id: "studyPref",
    q: "Kamu lebih suka belajar bagaimana?",
    type: "single",
    options: [
      {label:"Teori & riset", weight: {"SMA_IPA":2,"MA_IPS":1}},
      {label:"Praktik & keterampilan", weight: {"SMK_Teknis":3,"SMK_TataBoga":2}},
      {label:"Proyek kreatif", weight: {"SMK_Multimedia":3}},
      {label:"Studi kasus & bisnis", weight: {"SMA_IPS":2,"SMK_Akuntansi":1}}
    ]
  },
  {
    id: "interestSchool",
    q: "Sekolah lanjutan yang kamu minati?",
    type: "single",
    options: [
      {label:"SMA (IPA/IPS/Bahasa)", weight: {"SMA_IPA":1,"SMA_IPS":1,"SMA_Bahasa":1}},
      {label:"SMK (kejuruan/praktik)", weight: {"SMK_Teknis":2,"SMK_RPL":2,"SMK_Multimedia":2}},
      {label:"MA (bernuansa keagamaan)", weight: {"MA_IPS":3,"MA_IPA":1}}
    ]
  },
  {
    id: "softskill",
    q: "Soft skill apa yang paling menonjol?",
    type: "single",
    options: [
      {label:"Teliti & sabar", weight: {"SMA_IPA":1,"SMK_Akuntansi":2}},
      {label:"Kreatif & ekspresif", weight: {"SMK_Multimedia":3}},
      {label:"Suka membantu & melayani", weight: {"SMK_Perhotelan":3}},
      {label:"Organisatoris & kepemimpinan", weight: {"SMA_IPS":2}}
    ]
  },
  {
    id: "extra",
    q: "Minat tambahan (pilih bila relevan)",
    type: "multi",
    options: [
      {label:"Robotika / hardware", weight: {"SMK_Teknis":2,"SMA_IPA":1}},
      {label:"Startup & bisnis", weight: {"SMA_IPS":2,"SMK_Akuntansi":1}},
      {label:"Fotografi / video", weight: {"SMK_Multimedia":2}},
      {label:"Kuliner / hospitality", weight: {"SMK_TataBoga":2,"SMK_Perhotelan":1}}
    ]
  }
];


/* --- Maps: jurusan labels, materi, and suggestions --- */
const TRACKS = {
  "SMA_IPA": {label:"SMA - IPA", majors: ["IPA (Umum)"], materials:["Matematika","Fisika","Kimia/Biologi","Bahasa Inggris"], suggestions:["Persiapkan eksperimen, olimpiade sains, dan les Matematika"]},
  "SMA_IPS": {label:"SMA - IPS", majors:["IPS (Ekonomi, Geografi, Sejarah)"], materials:["Ekonomi dasar","Geografi","Bahasa Indonesia","Bahasa Inggris"], suggestions:["Latih kemampuan analisa kasus sosial dan ekonomi"]},
  "SMA_Bahasa": {label:"SMA - Bahasa", majors:["Bahasa & Sastra"], materials:["Bahasa Indonesia","Bahasa Inggris","Keterampilan menulis"], suggestions:["Ikuti klub debat, baca banyak karya sastra"]},
  "SMK_Teknis": {label:"SMK - Teknik / TKJ / Mekatronik", majors:["TKJ / Teknik Elektro / Mekatronik"], materials:["Dasar TIK","Matematika dasar","Praktik elektronika"], suggestions:["Praktik merakit, kursus hardware dasar"]},
  "SMK_RPL": {label:"SMK - Rekayasa Perangkat Lunak (RPL)", majors:["RPL / Pemrograman"], materials:["Pemrograman dasar","Logika & algoritma","TIK"], suggestions:["Latihan coding sederhana, ikut ekstrakurikuler TIK"]},
  "SMK_Multimedia": {label:"SMK - Multimedia / DKV", majors:["DKV / Multimedia"], materials:["Desain grafis","Fotografi / video","Portofolio"], suggestions:["Buat portofolio karya, pelajari software desain"]},
  "SMK_Akuntansi": {label:"SMK - Akuntansi", majors:["Akuntansi"], materials:["Dasar Akuntansi","Matematika","Microsoft Excel"], suggestions:["Latih pembukuan sederhana untuk usaha kecil"]},
  "SMK_TataBoga": {label:"SMK - Tata Boga / Kuliner", majors:["Tata Boga / Kuliner"], materials:["Dasar tata boga","Higiene & sanitasi","Manajemen makanan"], suggestions:["Coba resep, ikut kursus memasak"]},
  "SMK_Perhotelan": {label:"SMK - Perhotelan & Pariwisata", majors:["Perhotelan / Hospitality"], materials:["Bahasa Inggris","Etika layanan","Dasar pariwisata"], suggestions:["Latih komunikasi & pelayanan tamu"]},
  "MA_IPS": {label:"MA - Keagamaan (IPS)", majors:["MA (Keagamaan)"], materials:["Ilmu keagamaan","Bahasa","Hafalan & pemahaman teks"], suggestions:["Ikuti pengajian dan pengembangan hafalan"]}
};

/* --- App state --- */
let answers = {};
let indexQ = 0;
let studentName = "";
const totalQ = QUESTIONS.length;

/* --- DOM --- */
const qContainer = document.getElementById('questionCard');
const startBtn = document.getElementById('startBtn');
const landing = document.getElementById('landing');
const quizSection = document.getElementById('quizSection');
const resultSection = document.getElementById('resultSection');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progressText = document.getElementById('progressText');
const studentNameInput = document.getElementById('studentNameInput');
const studentNameLabel = document.getElementById('studentNameLabel');
const resultContent = document.getElementById('resultContent');
const retryBtn = document.getElementById('retryBtn');
const saveBtn = document.getElementById('saveBtn');
const printBtn = document.getElementById('printBtn');
const loadLast = document.getElementById('loadLast');
const themeToggle = document.getElementById('themeToggle');
const yearSpan = document.getElementById('year');

yearSpan.textContent = new Date().getFullYear();

/* --- Render question --- */
function renderQuestion(){
  const q = QUESTIONS[indexQ];
  progressText.textContent = `Pertanyaan ${indexQ+1} / ${totalQ}`;
  qContainer.innerHTML = "";

  const title = document.createElement('div');
  title.className = 'q-title';
  title.innerHTML = `<div><strong>${q.q}</strong></div>`;
  qContainer.appendChild(title);

  const opts = document.createElement('div');
  opts.className = 'options';

  q.options.forEach((opt, i) => {
    const label = document.createElement('label');
    label.className = 'option';
    label.tabIndex = 0;

    if(q.type === 'single'){
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = q.id;
      input.value = i;
      input.checked = answers[q.id] === i;
      input.addEventListener('change', ()=> answers[q.id]=i);
      label.appendChild(input);
      label.insertAdjacentHTML('beforeend', `<span>${opt.label}</span>`);
    } else { // multi
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.value = i;
      if(Array.isArray(answers[q.id]) && answers[q.id].includes(i)) input.checked = true;
      input.addEventListener('change', (e)=>{
        if(!Array.isArray(answers[q.id])) answers[q.id]=[];
        const arr = answers[q.id];
        if(e.target.checked) arr.push(i);
        else {
          const idx = arr.indexOf(i);
          if(idx>-1) arr.splice(idx,1);
        }
      });
      label.appendChild(input);
      label.insertAdjacentHTML('beforeend', `<span>${opt.label}</span>`);
    }
    opts.appendChild(label);
  });

  qContainer.appendChild(opts);
  prevBtn.style.display = indexQ === 0 ? 'none' : 'inline-block';
  nextBtn.textContent = indexQ === totalQ-1 ? 'Selesai' : 'Berikutnya';
}

/* --- Navigation --- */
startBtn.addEventListener('click', ()=>{
  const name = (studentNameInput.value || "").trim();
  if(!name){ alert('Silakan isi Nama Siswa terlebih dahulu.'); studentNameInput.focus(); return; }
  studentName = name;
  studentNameLabel.textContent = `Nama: ${studentName}`;
  landing.classList.add('hidden');
  quizSection.classList.remove('hidden');
  indexQ = 0;
  answers = {};
  renderQuestion();
});

prevBtn.addEventListener('click', ()=>{
  if(indexQ>0){ indexQ--; renderQuestion(); }
});

nextBtn.addEventListener('click', ()=>{
  const q = QUESTIONS[indexQ];
  // validate required for single
  if(q.type === 'single' && (answers[q.id] === undefined || answers[q.id] === null)){
    alert('Silakan pilih sebuah opsi sebelum melanjutkan.');
    return;
  }
  if(indexQ < totalQ-1){ indexQ++; renderQuestion(); }
  else computeResult();
});

/* --- Compute recommendation --- */
function computeResult(){
  // initialize scores for all tracks
  const scores = {};
  Object.keys(TRACKS).forEach(k => scores[k]=0);

  QUESTIONS.forEach(q => {
    const ans = answers[q.id];
    if(ans === undefined || ans === null) return;
    if(q.type === 'single'){
      const opt = q.options[ans];
      if(opt && opt.weight) Object.entries(opt.weight).forEach(([k,w])=> scores[k] = (scores[k]||0) + w);
    } else if(Array.isArray(ans)){
      ans.forEach(ai=>{
        const opt = q.options[ai];
        if(opt && opt.weight) Object.entries(opt.weight).forEach(([k,w])=> scores[k] = (scores[k]||0) + w);
      });
    }
  });

  // sort tracks by score
  const ranked = Object.entries(scores).sort((a,b)=>b[1]-a[1]);
  const top = ranked.filter(r=>r[1]>0).slice(0,3);

  // build explanations: chosen track and related majors
  const explanations = top.map(([key,score])=>{
    const t = TRACKS[key];
    return { key, score, label: t.label, majors: t.majors, materials: t.materials, suggestions: t.suggestions };
  });

  showResult(explanations, scores);
}

/* --- Render result --- */
function showResult(explanations, scores){
  quizSection.classList.add('hidden');
  resultSection.classList.remove('hidden');
  resultContent.innerHTML = "";

  const title = document.getElementById('resultTitle');
  title.textContent = `Hasil Rekomendasi untuk: ${studentName}`;

  if(!explanations.length){
    resultContent.innerHTML = `<div class="result-card"><p>Tidak cukup data untuk merekomendasikan. Silakan ulangi tes dengan lengkap.</p></div>`;
    return;
  }

  const main = explanations[0];
  const summary = document.createElement('div'); summary.className='result-card';
  summary.innerHTML = `
    <h3>Direkomendasikan: ${main.label}</h3>
    <p><strong>Alasan:</strong> Berdasarkan minat dan kemampuan, ${main.label} merupakan pilihan yang sesuai (skor: ${main.score}).</p>
    <p><strong>Jurusan/Program yang cocok:</strong> ${main.majors.join(', ')}</p>
  `;
  resultContent.appendChild(summary);

  const mat = document.createElement('div'); mat.className='result-card';
  mat.innerHTML = `<h4>Materi / Pelajaran yang perlu dikuasai</h4><ul>${main.materials.map(m=>`<li>${m}</li>`).join('')}</ul>`;
  resultContent.appendChild(mat);

  const prep = document.createElement('div'); prep.className='result-card';
  prep.innerHTML = `<h4>Saran aktivitas & persiapan</h4>
    <ul>
      <li>Ikuti ekstrakurikuler atau kursus sesuai minat (mis. TIK, Prakarya, Bimbingan Matematika).</li>
      <li>Perbanyak latihan praktis (projek kecil, eksperimen, membuat portofolio).</li>
      <li>Diskusikan hasil ini dengan wali/guru BK untuk arahan lebih lanjut.</li>
    </ul>`;
  resultContent.appendChild(prep);

  // Alternative top 3
  const alt = document.createElement('div'); alt.className='result-card';
  alt.innerHTML = `<h4>Alternatif (Top)</h4>`;
  explanations.forEach(ex=>{
    const item = document.createElement('div'); item.className='result-item';
    item.innerHTML = `<strong>${ex.label}</strong>
      <p><strong>Jurusan:</strong> ${ex.majors.join(', ')}</p>
      <p><strong>Fokus materi:</strong> ${ex.materials.join(', ')}</p>
      <p class="muted"><strong>Saran:</strong> ${ex.suggestions}</p>`;
    alt.appendChild(item);
  });
  resultContent.appendChild(alt);

  // Full scores
  const scoreCard = document.createElement('div'); scoreCard.className='result-card';
  scoreCard.innerHTML = `<h4>Skor seluruh jalur</h4>` + Object.entries(scores).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="result-item"><strong>${TRACKS[k].label}</strong> — ${v} pts</div>`).join('');
  resultContent.appendChild(scoreCard);
}

/* --- Save / load / print --- */
saveBtn.addEventListener('click', ()=>{
  const snapshot = { time: new Date().toISOString(), name: studentName, answers };
  localStorage.setItem('smp_recommendation_last', JSON.stringify(snapshot));
  alert('Hasil tersimpan (localStorage).');
});

loadLast.addEventListener('click', ()=>{
  const raw = localStorage.getItem('smp_recommendation_last');
  if(!raw){ alert('Tidak ada hasil tersimpan.'); return; }
  const snap = JSON.parse(raw);
  studentName = snap.name || '';
  studentNameInput.value = studentName;
  studentNameLabel.textContent = `Nama: ${studentName}`;
  answers = snap.answers || {};
  // compute immediately
  computeResult();
});

printBtn.addEventListener('click', ()=>{
  const w = window.open('','_blank','width=900,height=700');
  const css = Array.from(document.querySelectorAll('link[rel="stylesheet"], style')).map(n => n.outerHTML).join('\n');
  const content = `
    <html><head><title>Hasil Rekomendasi</title>${css}</head><body>
    <h1>Hasil Rekomendasi</h1>
    <h3>Untuk: ${studentName}</h3>
    ${document.getElementById('resultContent').innerHTML}
    <p>Dicetak: ${new Date().toLocaleString()}</p>
    </body></html>`;
  w.document.write(content);
  w.document.close();
  setTimeout(()=> w.print(), 500);
});

/* --- Retry / back to landing --- */
retryBtn.addEventListener('click', ()=>{
  resultSection.classList.add('hidden');
  landing.classList.remove('hidden');
  studentNameInput.value = studentName;
});

/* --- contact form (simulasi) --- */
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  const name = document.getElementById('contactName').value.trim();
  const email = document.getElementById('contactEmail').value.trim();
  const status = document.getElementById('contactStatus');
  if(!name || !email){ status.textContent = 'Nama & email wajib diisi.'; return; }
  status.textContent = 'Mengirim...';
  setTimeout(()=> { status.textContent = 'Terima kasih! Konselor akan menghubungi (simulasi).'; contactForm.reset(); }, 900);
});

/* --- Dark mode persistence --- */
(function(){
  const saved = localStorage.getItem('theme');
  if(saved === 'dark') document.documentElement.setAttribute('data-theme','dark');
  updateThemeButton();
})();
themeToggle.addEventListener('click', ()=>{
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  if(isDark){ document.documentElement.removeAttribute('data-theme'); localStorage.setItem('theme','light'); }
  else { document.documentElement.setAttribute('data-theme','dark'); localStorage.setItem('theme','dark'); }
  updateThemeButton();
});
function updateThemeButton(){ const isDark = document.documentElement.getAttribute('data-theme') === 'dark'; themeToggle.textContent = isDark ? 'Light' : 'Dark'; themeToggle.setAttribute('aria-pressed', String(isDark)); }

/* --- initial render attempt --- */
renderQuestion();
