(function(){const B=Blog,S={
ar:{name:'اسمك هنا','nav.home':'الرئيسية','nav.projects':'المشاريع','nav.gallery':'المعرض','nav.about':'من أنا',lang:'EN',theme:'تبديل الوضع',
'hero.h':'أدوّن ما أصنعه وأتعلّمه، خطوةً بعد خطوة.','hero.p':'مقالات قصيرة وتجارب ومشاريع ولقطات من الطريق، أكتبها بنفسي وأحدّثها باستمرار.','hero.b1':'أحدث المقالات','hero.b2':'تصفّح المشاريع',
'posts.h':'أحدث الكتابات',min:'دقائق قراءة',view:'عرض المشروع','projects.h':'المشاريع','projects.p':'أعمال أفتخر بها، من الفكرة إلى الإطلاق.',
'gallery.h':'المعرض','gallery.p':'لقطات من رحلتي. اضغط على أي صورة لتكبيرها.','about.h':'مرحبًا، أنا اسمك هنا','about.p':'اكتب هنا نبذة قصيرة عنك: ما تعمل عليه، وما يشغلك، ولماذا بدأت هذه المدوّنة.',
'about.skills':'مهاراتي','about.path':'مسيرتي','about.contact':'تواصل معي',rights:'جميع الحقوق محفوظة'},
en:{name:'Your Name','nav.home':'Home','nav.projects':'Projects','nav.gallery':'Gallery','nav.about':'About',lang:'ع',theme:'Toggle theme',
'hero.h':'Notes on what I make and learn, one step at a time.','hero.p':'Short essays, experiments, projects and snapshots from the road. Written by me and kept up to date.','hero.b1':'Latest posts','hero.b2':'Browse projects',
'posts.h':'Latest writing',min:'min read',view:'View project','projects.h':'Projects','projects.p':'Work I am proud of, from idea to launch.',
'gallery.h':'Gallery','gallery.p':'Snapshots from my journey. Tap any image to enlarge it.','about.h':'Hi, I am Your Name','about.p':'Write a short bio here: what you work on, what drives you, and why you started this blog.',
'about.skills':'Skills','about.path':'Journey','about.contact':'Get in touch',rights:'All rights reserved'}};
B.lang=localStorage.lang||'ar';
B.t=k=>S[B.lang][k]||k;
B.L=a=>a[B.lang==='ar'?0:1];
})();
