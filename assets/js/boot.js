/* Runs before paint: restores theme + language (no flash) */
(function(){try{var d=document.documentElement,t=localStorage.theme,l=localStorage.lang||'ar';
if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))d.classList.add('dark');
d.lang=l;d.dir=l==='ar'?'rtl':'ltr'}catch(e){}})();
