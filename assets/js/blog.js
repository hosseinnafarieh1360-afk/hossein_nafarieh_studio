/* خواندن مقالات از پوشه content/blog (ساخته‌شده توسط Decap CMS) با API گیت‌هاب */
function fm(t){const m=t.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);const o={body:t};if(!m)return o;o.body=m[2];
  m[1].split('\n').forEach(l=>{const i=l.indexOf(':');if(i>0)o[l.slice(0,i).trim()]=l.slice(i+1).trim().replace(/^["']|["']$/g,'')});return o}
function md(s){const e=x=>x.replace(/&/g,'&amp;').replace(/</g,'&lt;');
  return e(s).split(/\n{2,}/).map(p=>{p=p.trim();if(!p)return'';
    if(/^### /.test(p))return'<h3>'+p.slice(4)+'</h3>';if(/^## /.test(p))return'<h2>'+p.slice(3)+'</h2>';if(/^# /.test(p))return'<h2>'+p.slice(2)+'</h2>';
    p=p.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\[(.+?)\]\((https?:[^)]+)\)/g,'<a href="$2" rel="noopener">$1</a>').replace(/\n/g,'<br>');return'<p>'+p+'</p>'}).join('')}
const G=SITE.github,API=`https://api.github.com/repos/${G.user}/${G.repo}/contents/content/blog?ref=${G.branch}`;
const RAW=n=>`https://raw.githubusercontent.com/${G.user}/${G.repo}/${G.branch}/content/blog/${n}`;
async function list(){const box=document.getElementById('posts');
  try{const r=await fetch(API);if(!r.ok)throw 0;const fs=(await r.json()).filter(x=>x.name.endsWith('.md')).sort((a,b)=>b.name.localeCompare(a.name));
    if(!fs.length){box.innerHTML='<p class="note">هنوز مقاله‌ای منتشر نشده است. از مسیر /admin/ اولین مقاله را بنویسید.</p>';return}
    box.innerHTML='';for(const x of fs){const t=fm(await (await fetch(RAW(x.name))).text());
      box.insertAdjacentHTML('beforeend',`<a class="card" href="post.html?f=${encodeURIComponent(x.name)}"><div class="in"><h3>${t.title||x.name}</h3><p>${t.description||''}</p><span class="price">${(t.date||'').slice(0,10)}</span></div></a>`)}
  }catch(e){box.innerHTML='<p class="note">بعد از تنظیم github.user و github.repo در assets/js/site.js، مقالات اینجا نمایش داده می‌شوند.</p>'}}
async function show(){const n=new URLSearchParams(location.search).get('f');const el=document.getElementById('post');
  if(!n||!/^[^\/\\]+\.md$/.test(n)){el.textContent='مقاله پیدا نشد.';return}
  try{const t=fm(await (await fetch(RAW(n))).text());document.title=(t.title||'مقاله')+' | استودیو حسین نفریه';
    el.innerHTML='<h1 class="gold">'+(t.title||'').replace(/</g,'&lt;')+'</h1><p class="price">'+(t.date||'').slice(0,10)+'</p>'+md(t.body)}catch(e){el.textContent='بارگذاری مقاله ممکن نشد.'}}
if(document.getElementById('posts'))list();if(document.getElementById('post'))show();
