import { GALLERY_CLIPS } from '../data/galleryClips';
import { TRILINGUAL_DICTIONARY } from '../data/trilingualMap';
import { ALL_LESSONS } from '../data/lessons';
import { LEVELS } from '../data/levels';
import { AppProgress } from '../types';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Exports a genuinely portable single-file offline HTML version containing all levels, lessons, grammar, dialogues, gallery clips, and trilingual dictionary!
export function downloadStandaloneHtml(): void {
  const levelMap = Object.fromEntries(LEVELS.map((l) => [l.id, l.labelFa]));
  const serializedLessons = JSON.stringify(ALL_LESSONS).replace(/</g, '\\u003c');
  const serializedDict = JSON.stringify(TRILINGUAL_DICTIONARY).replace(/</g, '\\u003c');
  const serializedGallery = JSON.stringify(GALLERY_CLIPS).replace(/</g, '\\u003c');
  const serializedLevelMap = JSON.stringify(levelMap).replace(/</g, '\\u003c');

  const html = `<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1.0" />
<title>کیاشا Germany — نسخه آفلاین مستقل</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;background:#F7F8FA;color:#111827;line-height:1.7}
  header{background:#1E3A8A;color:#fff;padding:18px 24px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px}
  header h1{margin:0;font-size:20px}
  nav button{background:rgba(255,255,255,.15);color:#fff;border:0;padding:8px 16px;border-radius:8px;cursor:pointer;font-family:inherit;margin-inline-start:6px}
  nav button.active{background:#fff;color:#1E3A8A;font-weight:700}
  main{max-width:1080px;margin:24px auto;padding:0 16px}
  .card{background:#fff;border:1px solid #E5E7EB;border-radius:12px;padding:18px;margin-bottom:16px}
  .de{direction:ltr;unicode-bidi:isolate;font-weight:600;color:#1E3A8A}
  .en{direction:ltr;unicode-bidi:isolate;color:#475569;font-size:13px}
  input{width:100%;padding:12px 14px;border:1px solid #D1D5DB;border-radius:10px;font-size:15px;font-family:inherit;margin-bottom:16px}
  .row{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;border-bottom:1px solid #F3F4F6;padding:10px 0}
  .btn-say{background:#EEF2FF;color:#1E3A8A;border:0;padding:6px 12px;border-radius:6px;cursor:pointer;font-family:inherit;margin-inline-start:4px}
  .hidden{display:none}
  .tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px}
  .tabs button{padding:7px 14px;border:1px solid #D1D5DB;background:#fff;border-radius:8px;cursor:pointer;font-family:inherit}
  .tabs button.active{background:#1E3A8A;color:#fff;border-color:#1E3A8A}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px}
  .emoji{font-size:36px;line-height:1}
</style>
</head>
<body>
<header>
  <h1>کیاشا Germany — نسخه آفلاین مستقل</h1>
  <nav>
    <button id="t-lessons" class="active" onclick="showTab('lessons')">دروس (${ALL_LESSONS.length})</button>
    <button id="t-gallery" onclick="showTab('gallery')">گالری (${GALLERY_CLIPS.length})</button>
    <button id="t-dict" onclick="showTab('dict')">دیکشنری (${TRILINGUAL_DICTIONARY.length})</button>
  </nav>
</header>
<main>
  <section id="v-lessons">
    <div class="tabs" id="level-tabs"></div>
    <div id="lessons-list"></div>
  </section>
  <section id="v-gallery" class="hidden">
    <input id="gallery-search" placeholder="جستجو در ${GALLERY_CLIPS.length} کارت آموزشی کودکانه..." oninput="renderGallery()" />
    <div id="gallery-list" class="grid"></div>
  </section>
  <section id="v-dict" class="hidden">
    <input id="dict-search" placeholder="جستجوی آلمانی، فارسی یا انگلیسی..." oninput="renderDict()" />
    <div id="dict-list" class="card"></div>
  </section>
</main>
<script>
const LESSONS = ${serializedLessons};
const DICT = ${serializedDict};
const GALLERY = ${serializedGallery};
const LEVELS = ${serializedLevelMap};
let activeLevel = 'starter';

function say(t, lang){
  if('speechSynthesis' in window){
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t);
    u.lang = lang || 'de-DE'; u.rate = u.lang === 'de-DE' ? 0.8 : 0.9;
    speechSynthesis.speak(u);
  }
}
function showTab(t){
  ['lessons','gallery','dict'].forEach(id => {
    document.getElementById('v-'+id).classList.toggle('hidden', t!==id);
    document.getElementById('t-'+id).classList.toggle('active', t===id);
  });
}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function renderLevelTabs(){
  const wrap = document.getElementById('level-tabs');
  wrap.innerHTML = Object.keys(LEVELS).map(k =>
    '<button class="'+(k===activeLevel?'active':'')+'" onclick="activeLevel=\\''+k+'\\';renderLevelTabs();renderLessons()">'+esc(LEVELS[k])+'</button>'
  ).join('');
}
function renderLessons(){
  const list = document.getElementById('lessons-list');
  const items = LESSONS.filter(l => l.level === activeLevel);
  list.innerHTML = items.map(l => '<div class="card">' +
    '<h2 style="margin:0 0 6px">' + l.order + '. ' + esc(l.titleFa) + '</h2>' +
    '<div class="de" style="margin-bottom:10px">' + esc(l.titleDe) + ' <button class="btn-say" onclick="say(\\''+esc(l.titleDe).replace(/'/g,"\\\\'")+'\\',\\'de-DE\\')">تلفظ</button></div>' +
    '<p>' + esc(l.summaryFa) + '</p>' +
    '<h4>واژگان کلیدی</h4>' +
    l.vocabulary.map(v => '<div class="row"><div><span class="de">'+esc((v.article?v.article+' ':'')+v.de)+'</span> — '+esc(v.fa)+' ('+esc(v.phonetic)+')</div><button class="btn-say" onclick="say(\\''+esc((v.article?v.article+' ':'')+v.de).replace(/'/g,"\\\\'")+'\\',\\'de-DE\\')">شنیدن</button></div>').join('') +
    '<h4>مکالمه</h4>' +
    l.dialogue.map(d => '<div style="margin:8px 0"><strong>'+esc(d.speaker)+':</strong> <span class="de">'+esc(d.de)+'</span> — '+esc(d.fa)+'</div>').join('') +
    '</div>').join('');
}
function renderGallery(){
  const q = document.getElementById('gallery-search').value.trim().toLowerCase();
  const list = document.getElementById('gallery-list');
  const hits = GALLERY.filter(c => !q || c.wordDe.toLowerCase().includes(q) || c.wordFa.toLowerCase().includes(q) || c.wordEn.toLowerCase().includes(q) || c.categoryFa.toLowerCase().includes(q)).slice(0, 200);
  list.innerHTML = hits.map(c => {
    const fullDe = (c.article ? c.article + ' ' : '') + c.wordDe;
    return '<div class="card">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span class="emoji">'+esc(c.emoji)+'</span><small>'+esc(c.categoryFa)+'</small></div>' +
      '<div class="de" style="font-size:20px">'+esc(fullDe)+'</div>' +
      '<div><strong>'+esc(c.wordFa)+'</strong> · <span class="en">'+esc(c.wordEn)+'</span></div>' +
      '<div style="font-size:12px;color:#64748B;margin:6px 0 8px">'+esc(c.phoneticFa)+'</div>' +
      '<div>' +
      '<button class="btn-say" onclick="say(\\''+esc(fullDe).replace(/'/g,"\\\\'")+'\\',\\'de-DE\\')">DE</button>' +
      '<button class="btn-say" onclick="say(\\''+esc(c.wordEn).replace(/'/g,"\\\\'")+'\\',\\'en-US\\')">EN</button>' +
      '</div></div>';
  }).join('') || '<p>نتیجه‌ای یافت نشد.</p>';
}
function renderDict(){
  const q = document.getElementById('dict-search').value.trim().toLowerCase();
  const list = document.getElementById('dict-list');
  const hits = DICT.filter(v => !q || v.de.toLowerCase().includes(q) || v.fa.toLowerCase().includes(q) || (v.en||'').toLowerCase().includes(q)).slice(0, 140);
  list.innerHTML = hits.map(v => {
    const fullDe = (v.article ? v.article + ' ' : '') + v.de;
    return '<div class="row"><div><span class="de">'+esc(fullDe)+'</span> — <strong>'+esc(v.fa)+'</strong> '+(v.en?'<span class="en">('+esc(v.en)+')</span> ':'')+'<small>('+esc(v.phonetic)+')</small><div style="font-size:13px;color:#4B5563"><span class="de">'+esc(v.examples[0]?.de||'')+'</span> · '+esc(v.examples[0]?.fa||'')+'</div></div><div><button class="btn-say" onclick="say(\\''+esc(fullDe).replace(/'/g,"\\\\'")+'\\',\\'de-DE\\')">DE</button>'+(v.en?'<button class="btn-say" onclick="say(\\''+esc(v.en).replace(/'/g,"\\\\'")+'\\',\\'en-US\\')">EN</button>':'')+'</div></div>';
  }).join('') || '<p>نتیجه‌ای یافت نشد.</p>';
}
renderLevelTabs();
renderLessons();
renderGallery();
renderDict();
</script>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Kiasha-Germany-Offline.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export function exportProgressJson(progress: AppProgress): void {
  const payload = {
    app: 'کیاشا Germany',
    exportedAt: new Date().toISOString(),
    progress,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `kiasha-germany-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export { escapeHtml };
