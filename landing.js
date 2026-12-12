// Idioma (inglés por defecto, español si el navegador está en español), demo del panel y aparición al hacer scroll.
const ES = {
  'nav.how': 'Cómo funciona', 'nav.features': 'Funciones', 'nav.pricing': 'Precios', 'nav.faq': 'Preguntas', 'nav.get': 'Descargar',
  'store.small': 'Descárgalo en el',
  'hero.eyebrow': 'Teleprompter para iPhone',
  'hero.title': 'Lee tu guion.<br>Sin dejar de mirar a la cámara.',
  'hero.lead': 'Eyescript pone tu guion justo debajo de la cámara y lo mueve mientras hablas. Graba videos naturales sin memorizar ni una palabra.',
  'hero.note': 'Descarga gratis · Pro con 7 días gratis',
  'demo.cap': 'Las palabras se iluminan cuando las dices. Si te saltas una, se queda en rojo para que sepas dónde volver.',
  'how.title': 'Cómo funciona',
  'how.1t': 'Pega tu guion', 'how.1p': 'Escríbelo o pégalo desde cualquier app. Eyescript detecta el idioma solo.',
  'how.2t': 'Mira a la cámara', 'how.2p': 'El texto va en un panel oscuro que se funde con la Dynamic Island o el notch, justo debajo de la cámara frontal.',
  'how.3t': 'Habla', 'how.3p': 'Habla con naturalidad. El guion avanza con tu voz, aunque te equivoques o repitas una frase. Guarda la toma en Fotos.',
  'screens.title': 'Así se ve',
  'shot.4': 'Pega tu guion y empieza', 'shot.1': 'Lee sin dejar de mirar al lente', 'shot.2': '¿Te saltaste una palabra? Se pone en rojo',
  'shot.3': 'Pon el guion a la altura de tus ojos', 'shot.5': 'Sin límites, 60 FPS y 4K',
  'feat.title': 'Hecho para hablarle a la cámara',
  'feat.1t': 'Tres formas de avanzar', 'feat.1p': '<b>Voz</b> sigue lo que dices, <b>Auto</b> avanza a la velocidad que elijas y en <b>Manual</b> mueves el texto con el dedo.',
  'feat.2t': 'Errores en rojo', 'feat.2p': 'Las palabras que te saltes o cambies se quedan en rojo. Toca una para volver ahí. ¿Vas a improvisar? Apágalo.',
  'feat.3t': 'Panel a la altura de tus ojos', 'feat.3p': 'Mantén presionado el texto y arrástralo donde quieras. Un panel más estrecho mantiene tu mirada cerca del lente.',
  'feat.4t': 'Funciona sin internet', 'feat.4p': 'Usa el reconocimiento de voz de Apple, en el propio iPhone siempre que tu dispositivo lo permita.',
  'feat.5t': 'Revisa cada toma', 'feat.5p': 'Mírala, repítela, guárdala en Fotos o compártela. Añade una cuenta atrás antes de empezar.',
  'feat.6t': 'Empieza sin tocar', 'feat.6p': 'Empieza y detén la grabación con los botones de volumen, tus AirPods o un disparador Bluetooth.',
  'feat.7t': 'Privado de verdad', 'feat.7p': 'Sin cuentas, sin servidores, sin rastreo. Tus guiones y videos se quedan en tu iPhone.',
  'feat.8t': 'En tu idioma', 'feat.8p': 'Escribe en español, inglés o cualquier idioma que admita el dictado de Apple. La app está en español e inglés.',
  'price.title': 'Empieza gratis. Pásate a Pro cuando lo necesites.',
  'price.free': 'Gratis',
  'price.f1': 'Los tres modos y el seguimiento de voz', 'price.f2': 'Tomas de hasta 1 minuto', 'price.f3': 'Hasta 1080p a 30 FPS', 'price.f4': 'Pequeña marca de agua en los videos',
  'price.year': '/año', 'price.alt': '7 días gratis · o $4.99/mes',
  'price.p1': 'Grabaciones sin límite de duración', 'price.p2': '4K y 60 FPS, si tu iPhone los admite', 'price.p3': 'Sin marca de agua',
  'price.p4': 'Plan Familia: Pro para hasta 6 personas con En familia',
  'price.cta': 'Probar 7 días gratis',
  'price.fine': 'Precios en dólares estadounidenses; la App Store muestra el precio de tu país. Las suscripciones se renuevan automáticamente. Cancela cuando quieras en Ajustes del iPhone.',
  'faq.title': 'Preguntas frecuentes',
  'faq.1q': '¿Necesita internet?', 'faq.1p': 'Normalmente no. El reconocimiento funciona en el iPhone cuando tu dispositivo y el idioma lo permiten; la app te avisa si está escuchando sin internet. Si no, activa Dictado en Ajustes → General → Teclado.',
  'faq.2q': '¿Se suben mis videos o mi voz a algún sitio?', 'faq.2p': 'No. Eyescript no tiene servidores. Los videos se quedan en tu iPhone y solo pasan a Fotos cuando los guardas. Tu voz solo se usa para seguir el guion.',
  'faq.3q': '¿Y si me salgo del guion?', 'faq.3p': 'Sigue hablando: Eyescript te retoma cuando vuelves al texto. Las palabras saltadas quedan en rojo para que las toques y vuelvas. Si vas a improvisar, apaga las marcas en rojo o usa el modo Auto o Manual.',
  'faq.4q': '¿En qué iPhone funciona?', 'faq.4p': 'En cualquier iPhone con iOS 17 o posterior. El panel se adapta a la Dynamic Island, al notch o a una pantalla clásica, y solo muestra las calidades de video que tu iPhone admite.',
  'faq.5q': '¿Cómo cancelo Pro?', 'faq.5p': 'Las suscripciones las gestiona Apple. En tu iPhone, abre Ajustes → tu nombre → Suscripciones. Si cancelas durante la semana gratis, no se te cobra.',
  'faq.6q': 'Cambié de iPhone. ¿Cómo recupero Pro?', 'faq.6p': 'Inicia sesión con el mismo Apple ID, abre la pantalla Pro y toca Restaurar compras.',
  'about.title': 'Nosotros',
  'about.p': 'Eyescript lo hace Samuel Echeverría, desarrollador independiente. Hace una sola cosa: ayudarte a hablarle a la cámara con seguridad. Sin anuncios, sin cuentas, sin recoger datos.',
  'about.support': '¿Dudas, ideas o problemas?', 'about.contact': 'Escríbenos',
  'final.title': 'Tu próximo video, mirando a la cámara.',
  'foot.privacy': 'Privacidad', 'foot.terms': 'Términos', 'foot.support': 'Soporte',
};
const DEMO = {
  en: 'Today I\'m sharing three simple tricks to record better videos with your phone.',
  es: 'Hoy te cuento tres trucos sencillos para grabar mejores videos con tu teléfono.',
};
const EN = {};
document.querySelectorAll('[data-i18n]').forEach(el => { EN[el.dataset.i18n] = el.innerHTML; });

const param = new URLSearchParams(location.search).get('lang');
let lang = param === 'es' || param === 'en' ? param
  : localStorage.getItem('lang') || ((navigator.language || 'en').toLowerCase().startsWith('es') ? 'es' : 'en');

function applyLang() {
  const dict = lang === 'es' ? ES : EN;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = dict[el.dataset.i18n];
    if (v !== undefined) el.innerHTML = v;
  });
  document.querySelectorAll('img[data-shot]').forEach(img => { img.src = `img/${lang}-${img.dataset.shot}.webp`; });
  document.querySelectorAll('.store').forEach(a => a.setAttribute('aria-label', lang === 'es' ? 'Descárgalo en la App Store' : 'Download on the App Store'));
  const b = document.getElementById('langBtn');
  b.textContent = lang === 'es' ? 'EN' : 'ES';
  b.setAttribute('aria-label', lang === 'es' ? 'English' : 'Español');
  document.title = lang === 'es' ? 'Eyescript — Teleprompter que sigue tu voz' : 'Eyescript — Teleprompter that follows your voice';
  startDemo();
}
document.getElementById('langBtn').addEventListener('click', () => {
  lang = lang === 'es' ? 'en' : 'es';
  localStorage.setItem('lang', lang);
  applyLang();
});

// Demo: las palabras se iluminan una a una; la cuarta se "salta" y queda en rojo.
let timer;
function startDemo() {
  clearTimeout(timer);
  const p = document.getElementById('demoText');
  p.innerHTML = DEMO[lang].split(' ').map(w => `<span class="w">${w}</span>`).join(' ');
  const words = [...p.children];
  let i = 0;
  const step = () => {
    if (i < words.length) {
      if (i > 0) words[i - 1].classList.replace('now', 'said');
      if (i === 3) { words[i].classList.add('miss'); i++; }
      words[i]?.classList.add('now');
      i++;
      timer = setTimeout(step, 420);
    } else {
      words.at(-1).classList.replace('now', 'said');
      timer = setTimeout(() => { words.forEach(w => (w.className = 'w')); i = 0; timer = setTimeout(step, 900); }, 2600);
    }
  };
  timer = setTimeout(step, 700);
}

applyLang();

// Aparición suave al entrar en pantalla
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) {
    e.target.classList.add('in');
    io.unobserve(e.target);
    setTimeout(() => { e.target.style.transitionDelay = ''; }, 1300); // que el hover de las tarjetas no herede el retraso
  }
}), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach((el, n) => {
  el.style.transitionDelay = `${(n % 4) * 70}ms`;
  io.observe(el);
});
