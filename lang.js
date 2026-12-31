const lang = new URLSearchParams(location.search).get('lang');
if (lang === 'en' || lang === 'ar') {
  const root = document.documentElement;
  root.dataset.lang = lang;
  root.lang = lang;
  root.dir = lang === 'en' ? 'ltr' : 'rtl';
}
