// Mobil menü
const menuDugme = document.querySelector('.menu-dugme');
const menu = document.getElementById('menu');
const menuyuAyarla = (acik) => {
  menu.classList.toggle('acik', acik);
  menuDugme.setAttribute('aria-expanded', acik);
};
menuDugme.addEventListener('click', () => menuyuAyarla(!menu.classList.contains('acik')));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('acik')) {
    menuyuAyarla(false);
    menuDugme.focus();
  }
});

// Dar ekranda "Bu yazıda" listesi kapalı başlar
const icindekiler = document.querySelector('.icindekiler');
if (icindekiler && matchMedia('(max-width: 999px)').matches) icindekiler.open = false;

// Yazı boyutu; seçim bu tarayıcıda hatırlanır
const boyKutusu = document.querySelector('.yazi-boyu');
if (boyKutusu) {
  const boylar = [17, 19, 21, 23];
  let secili = 1;
  try {
    const kayit = boylar.indexOf(Number(localStorage.getItem('yaziBoyu')));
    if (kayit >= 0) secili = kayit;
  } catch {}
  const uygula = () => {
    document.documentElement.style.setProperty('--yazi-boyu', `${boylar[secili]}px`);
    boyKutusu.querySelector('[data-boy="-1"]').disabled = secili === 0;
    boyKutusu.querySelector('[data-boy="1"]').disabled = secili === boylar.length - 1;
  };
  boyKutusu.addEventListener('click', (e) => {
    const dugme = e.target.closest('[data-boy]');
    if (!dugme) return;
    secili = Math.min(boylar.length - 1, Math.max(0, secili + Number(dugme.dataset.boy)));
    try { localStorage.setItem('yaziBoyu', boylar[secili]); } catch {}
    uygula();
  });
  boyKutusu.hidden = false;
  if (secili !== 1) uygula();
}
