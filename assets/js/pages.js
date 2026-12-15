(function(){const B=Blog,{t,L}=B,D=B.D;
const dt=d=>new Date(d).toLocaleDateString(B.lang=='ar'?'ar-DZ-u-nu-latn':'en-US',{day:'numeric',month:'long',year:'numeric'});
const chip=s=>`<span class="rounded-full border border-line px-3 py-1 text-xs text-soft">${s}</span>`;
const head=(h,p)=>`<div class="rise max-w-2xl"><h1 class="font-display text-4xl font-bold leading-[1.3] sm:text-5xl">${t(h)}</h1><p class="mt-4 text-lg text-soft">${t(p)}</p></div>`;
const card=p=>`<a href="#" class="group block"><img src="assets/img/${p.c}.svg" alt="" class="aspect-[3/2] w-full rounded-2xl object-cover">
<div class="mt-4 flex gap-3 text-xs text-soft"><span class="font-medium text-brand">${L(p.k)}</span><span>${dt(p.d)}</span><span>${p.m} ${t('min')}</span></div>
<h3 class="mt-2 font-display text-lg font-semibold leading-snug transition-colors group-hover:text-brand">${L(p.t)}</h3><p class="mt-2 text-sm text-soft">${L(p.x)}</p></a>`;
const V={
home:()=>{const[f,...r]=D.posts;return `<section class="grid items-center gap-10 lg:grid-cols-2"><div class="rise"><h1 class="font-display text-4xl font-bold leading-[1.3] sm:text-6xl sm:leading-[1.25]">${t('hero.h')}</h1><p class="mt-5 max-w-lg text-lg text-soft">${t('hero.p')}</p>
<div class="mt-8 flex flex-wrap gap-3"><a href="#latest" class="rounded-full bg-brand px-6 py-3 font-medium text-onbrand transition hover:opacity-90">${t('hero.b1')}</a><a href="projects.html" class="rounded-full border border-line px-6 py-3 font-medium transition hover:bg-card">${t('hero.b2')}</a></div></div>
<div class="rise rounded-3xl border border-line bg-card p-3 [animation-delay:.15s]">${card(f)}</div></section>
<section id="latest" class="mt-24 scroll-mt-28"><h2 class="font-display text-2xl font-semibold">${t('posts.h')}</h2><div class="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">${r.map(card).join('')}</div></section>`},
projects:()=>head('projects.h','projects.p')+`<div class="mt-10 grid gap-6">${D.projects.map(p=>`<article class="grid items-center gap-6 rounded-3xl border border-line bg-card p-3 md:grid-cols-2"><img src="assets/img/${p.c}.svg" alt="" class="aspect-[3/2] w-full rounded-2xl object-cover">
<div class="p-3 md:p-6"><h2 class="font-display text-2xl font-semibold">${L(p.n)}</h2><p class="mt-3 text-soft">${L(p.d)}</p><div class="mt-4 flex flex-wrap gap-2">${p.s.map(chip).join('')}</div>
<a href="${p.u}" class="mt-6 inline-block rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-onbrand hover:opacity-90">${t('view')}</a></div></article>`).join('')}</div>`,
gallery:()=>head('gallery.h','gallery.p')+`<div class="mt-10 columns-2 gap-4 md:columns-3">${D.gallery.map(g=>`<button class="mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl" data-src="assets/img/${g}.svg"><img src="assets/img/${g}.svg" alt="" loading="lazy" class="h-auto w-full transition duration-500 hover:scale-[1.03]"></button>`).join('')}</div>
<dialog id="lb" class="m-auto max-h-[90vh] max-w-[92vw] bg-transparent p-0"><img id="lbi" alt="" class="max-h-[90vh] rounded-2xl"></dialog>`,
about:()=>`<section class="grid gap-10 md:grid-cols-[220px_1fr]"><img src="assets/img/me.svg" alt="" class="rise aspect-square w-48 rounded-3xl object-cover md:w-full"><div class="rise"><h1 class="font-display text-4xl font-bold leading-[1.3] sm:text-5xl">${t('about.h')}</h1><p class="mt-4 max-w-xl text-lg text-soft">${t('about.p')}</p></div></section>
<section class="mt-16 grid gap-12 md:grid-cols-2"><div><h2 class="font-display text-xl font-semibold">${t('about.skills')}</h2><div class="mt-4 flex flex-wrap gap-2">${D.skills.map(s=>chip(L(s))).join('')}</div>
<h2 class="mt-10 font-display text-xl font-semibold">${t('about.contact')}</h2><div class="mt-4 flex flex-wrap gap-3">${D.links.map(([n,u])=>`<a href="${u}" class="rounded-full bg-brand px-5 py-2 text-sm font-medium text-onbrand hover:opacity-90">${n}</a>`).join('')}</div></div>
<div><h2 class="font-display text-xl font-semibold">${t('about.path')}</h2><ol class="mt-4 border-s border-line">${D.path.map(([y,e])=>`<li class="relative ps-6 pb-6"><span class="absolute -start-[5px] top-2.5 size-2.5 rounded-full bg-brand"></span><b class="font-display text-brand">${y}</b><p class="text-soft">${L(e)}</p></li>`).join('')}</ol></div></section>`};
B.render=()=>{const p=document.body.dataset.page,h=document.documentElement;h.lang=B.lang;h.dir=B.lang=='ar'?'rtl':'ltr';document.title=`${t('name')} | ${t('nav.'+p)}`;
document.getElementById('app').innerHTML=B.header()+`<main class="mx-auto max-w-5xl px-5 pb-20 pt-36 sm:px-6 sm:pt-40">${V[p]()}</main>`+B.footer();B.bind();
if(p=='gallery'){const lb=document.getElementById('lb');document.querySelectorAll('[data-src]').forEach(b=>b.onclick=()=>{document.getElementById('lbi').src=b.dataset.src;lb.showModal()});lb.onclick=()=>lb.close()}};
B.render();
})();
