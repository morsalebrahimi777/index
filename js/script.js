
const $ = (s,el=document)=>el.querySelector(s);
const $$ = (s,el=document)=>[...el.querySelectorAll(s)];


(function setActiveNav(){
  const path = location.pathname.split('/').pop() || 'index.html';
  $$('a[data-navlink]').forEach(a=>{
    if(a.getAttribute('href')===path){ a.classList.add('active'); }
  });
})();


const nav = $('.main-nav');
const navToggle = $('#navToggle');
if(navToggle){
  navToggle.addEventListener('click', ()=>{
    const expanded = nav.getAttribute('aria-expanded')==='true';
    nav.setAttribute('aria-expanded', String(!expanded));
    navToggle.setAttribute('aria-expanded', String(!expanded));
  });
}

const themeToggle = $('#themeToggle');
const root = document.documentElement;
const savedTheme = localStorage.getItem('theme') || 'dark';
if(savedTheme==='light'){ root.classList.add('light'); themeToggle?.setAttribute('aria-pressed','true'); }
themeToggle?.addEventListener('click', ()=>{
  const isLight = root.classList.toggle('light');
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
  themeToggle.setAttribute('aria-pressed', String(isLight));
});


$('#year') && ($('#year').textContent = new Date().getFullYear());


$('#newsletterForm')?.addEventListener('submit', e=>{
  e.preventDefault();
  alert(' You have successfully subscribed to the newsletter!');
});


const overlay = $('#transition-overlay');
$$('a[data-navlink]').forEach(link=>{
  link.addEventListener('click', e=>{
    const href = link.getAttribute('href');
    if(!href || href.startsWith('http')) return;
    e.preventDefault();
    overlay.classList.add('active');
    setTimeout(()=>{ window.location.href = href; }, 250);
  });
});


(function heroSlider(){
  const slider = $('#heroSlider');
  if(!slider) return;
  const slides = $$('.slide', slider);
  const prev = $('.prev', slider);
  const next = $('.next', slider);
  let i = 0;
  const show = idx => {
    slides.forEach(s=>s.classList.remove('current'));
    slides[idx].classList.add('current');
  };
  const go = dir => { i = (i + dir + slides.length) % slides.length; show(i); };
  prev.addEventListener('click', ()=>go(-1));
  next.addEventListener('click', ()=>go(1));
  let timer = setInterval(()=>go(1), 4000);
  slider.addEventListener('mouseenter', ()=>clearInterval(timer));
  slider.addEventListener('mouseleave', ()=>timer = setInterval(()=>go(1), 4000));
})();

$('#faq')?.addEventListener('click', e=>{
  const btn = e.target.closest('button'); if(!btn) return;
  const item = btn.parentElement;
  const expanded = item.getAttribute('aria-expanded')==='true';
  $$('.accordion .item').forEach(i=>i.removeAttribute('aria-expanded'));
  if(!expanded){ item.setAttribute('aria-expanded','true'); }
});

(function coursesPage(){
  const grid = $('#courseGrid');
  if(!grid) return;
  const data = [
    {id:1,title:' Basic JavaScript',cat:'frontend',price:0,tag:'Free'},
    {id:2,title:' Advanced CSS ',cat:'frontend',price:49},
    {id:3,title:' Semantic HTML and SEO',cat:'frontend',price:29},
    {id:4,title:'Node.js fast',cat:'backend',price:59},
    {id:5,title:'Modern Build tools',cat:'tooling',price:39},
    {id:6,title:'React in action',cat:'frontend',price:79}
  ];
  const render = (items)=>{
    grid.innerHTML = items.map(c=>`
      <a class="card" data-navlink href="course.html">
        <h4 class="text-light">${c.title}</h4>
        <p class="text-secondary">Category: ${c.cat}</p>
        <p class="muted">${c.price ? c.price + ' Dollar' :' Free' }</p>
      </a>
    `).join('');
  };
  const search = $('#search'), category = $('#category');
  render(data);
  const update = ()=>{
    const q = (search.value||'').trim();
    const cat = category.value;
    const filtered = data.filter(d=>(cat==='all'||d.cat===cat) && d.title.includes(q));
    render(filtered);
  };
  search?.addEventListener('input', update);
  category?.addEventListener('change', update);
  $('#resetFilters')?.addEventListener('click', ()=>{ search.value=''; category.value='all'; render(data); });
})();


(function courseDetail(){
  const enrollBtn = $('#enrollBtn');
  if(!enrollBtn) return;
  enrollBtn.addEventListener('click', ()=>{
    localStorage.setItem('enrolled:js-hero', 'true');
    alert(' Your registration was successful!');
  });

  const modal = $('#videoModal');
  $('#previewBtn')?.addEventListener('click', ()=>{ modal.setAttribute('aria-hidden','false'); });
  modal?.addEventListener('click', e=>{ if(e.target.matches('[data-close], .modal-backdrop')) modal.setAttribute('aria-hidden','true'); });

  const key = 'reviews:js-hero';
  const reviewsEl = $('#reviews');
  const render = ()=>{
    const list = JSON.parse(localStorage.getItem(key)||'[]');
    reviewsEl.innerHTML = list.length ? list.map(r=>`
      <div class="card"><strong>${r.name}</strong> — <span>${'★'.repeat(r.rating)}</span><p>${r.text}</p></div>
    `).join('') : '<p class="muted">No comments yet.</p>';
  };
  render();
  $('#reviewForm')?.addEventListener('submit', e=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const item = {name:fd.get('name'), rating:Number(fd.get('rating')), text:fd.get('text')};
    const list = JSON.parse(localStorage.getItem(key)||'[]');
    list.unshift(item);
    localStorage.setItem(key, JSON.stringify(list));
    e.target.reset();
    render();
  });
})();


(function blogList(){
  const list = $('#blogList'); if(!list) return;
  const posts = [
    {title:' Frontend getting started guide', href:'post.html'},
    {title:'Flexbox or Grid؟', href:'post.html'},
    {title:'10 tips for clean coding ', href:'post.html'}
  ];
  list.innerHTML = posts.map(p=>`
    <a class="card" data-navlink href="${p.href}"><h4>${p.title}</h4><p class="muted">5 minutes of reading</p></a>
  `).join('');
})();


$('#contactForm')?.addEventListener('submit', e=>{
  e.preventDefault();
  const msg = $('#formMsg');
  setTimeout(()=>{ msg.textContent = 'Your message has been received. We will respond in a few hours.'; }, 300);
});


const darkBtn = document.getElementById('darkModeBtn');
const body = document.body;

if (localStorage.getItem('darkMode') === 'true') {
  body.classList.add('dark-mode');
  darkBtn.textContent = '☀️ Light Mode';
}

darkBtn.addEventListener('click', () => {
  body.classList.toggle('dark-mode');
  const isDark = body.classList.contains('dark-mode');
  darkBtn.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
  localStorage.setItem('darkMode', isDark);
});

