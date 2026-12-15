(function(){const B=Blog,t=B.t,N=['home','projects','gallery','about'];
B.header=()=>{const p=document.body.dataset.page;return `
<header class="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
<div class="glass mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-y-1 rounded-3xl px-3 py-2 sm:flex-nowrap sm:rounded-full sm:ps-5">
<a href="index.html" class="flex items-center gap-2 font-display font-semibold"><span class="grid size-8 place-items-center rounded-full bg-brand text-sm text-onbrand">${t('name')[0]}</span>${t('name')}</a>
<nav id="nav" class="relative order-3 grid w-full grid-cols-4 text-sm sm:order-none sm:flex sm:w-auto"><i id="pill" class="absolute inset-y-0 rounded-full bg-brand/10"></i>
${N.map(n=>`<a href="${n=='home'?'index':n}.html" data-n="${n}" ${n==p?'aria-current="page"':''} class="relative rounded-full px-4 py-2 text-center transition-colors hover:text-brand ${n==p?'font-semibold text-brand':'text-soft'}">${t('nav.'+n)}</a>`).join('')}</nav>
<div class="flex gap-1"><button id="lang" class="grid size-9 place-items-center rounded-full font-display text-sm font-semibold hover:bg-brand/10">${t('lang')}</button>
<button id="theme" aria-label="${t('theme')}" class="grid size-9 place-items-center rounded-full hover:bg-brand/10"><svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg></button></div>
</div></header>`};
B.footer=()=>`<footer class="border-t border-line py-8 text-center text-sm text-soft">© 2026 ${t('name')}. ${t('rights')}</footer>`;
B.bind=()=>{const nav=document.getElementById('nav'),pill=document.getElementById('pill'),act=nav.querySelector('[aria-current]')||nav.firstElementChild.nextElementSibling;
const mv=a=>{pill.style.left=a.offsetLeft+'px';pill.style.width=a.offsetWidth+'px'};
nav.querySelectorAll('a').forEach(a=>a.onmouseenter=()=>mv(a));nav.onmouseleave=()=>mv(act);
mv(act);document.fonts.ready.then(()=>mv(act));addEventListener('resize',()=>mv(act));
document.getElementById('lang').onclick=()=>{localStorage.lang=B.lang=B.lang=='ar'?'en':'ar';B.render()};
document.getElementById('theme').onclick=()=>{localStorage.theme=document.documentElement.classList.toggle('dark')?'dark':'light'}};
})();
