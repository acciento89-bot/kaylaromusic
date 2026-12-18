const translations = {
  de: {
    nav: 'Hauptnavigation', language: 'Sprache', legal: 'Rechtliches',
    navMusic: 'Musik', navVideos: 'Videos', single: 'Single',
    christmas: 'Eine Weihnachtsballade auf Polnisch, Deutsch und Englisch.',
    lyricVideo: 'YouTube · Offizielles Lyric-Video',
    cta: 'Zum Release', stream: 'Jetzt anhören', catalogue: 'Singles',
    platforms: 'Alle Plattformen', video: 'Offizielles Musikvideo', moreVideos: 'Alle Videos auf YouTube',
    dates: 'Veröffentlichungen', coming: 'Demnächst', releaseLink: 'Zum Release',
    albumCopy: 'Neun Dance-Pop-Songs auf Englisch, Deutsch und Polnisch. Die erste Single heißt „Somewhere in the Glow“.',
    albumLink: 'Album vormerken', about: 'Über KAYLARO',
    bio: 'KAYLARO verbindet polnischen Dance-Pop mit Afro House und singt auf Polnisch, Deutsch und Englisch. Manche Songs gehören auf die Tanzfläche. Andere auf den Heimweg.',
    follow: 'KAYLARO folgen', imprint: 'Impressum', privacy: 'Datenschutz'
  },
  pl: {
    nav: 'Menu główne', language: 'Język', legal: 'Informacje prawne',
    navMusic: 'Muzyka', navVideos: 'Klipy', single: 'Singiel',
    christmas: 'Świąteczna ballada po polsku, niemiecku i angielsku.',
    lyricVideo: 'YouTube · Oficjalne wideo z tekstem',
    cta: 'Zapisz przed premierą', stream: 'Posłuchaj', catalogue: 'Single',
    platforms: 'Wszystkie serwisy', video: 'Oficjalny teledysk', moreVideos: 'Wszystkie klipy na YouTube',
    dates: 'Kalendarz premier', coming: 'Już wkrótce', releaseLink: 'O singlu',
    albumCopy: 'Dziewięć piosenek w stylu dance-pop po angielsku, niemiecku i polsku. Album zapowiada singiel „Somewhere in the Glow”.',
    albumLink: 'Zapisz album', about: 'O KAYLARO',
    bio: 'KAYLARO łączy polski dance-pop z afro house’em i śpiewa po polsku, niemiecku i angielsku. Jedne piosenki są na parkiet. Inne na drogę do domu.',
    follow: 'Obserwuj KAYLARO', imprint: 'Dane wydawcy', privacy: 'Prywatność'
  },
  en: {
    nav: 'Main navigation', language: 'Language', legal: 'Legal',
    navMusic: 'Music', navVideos: 'Videos', single: 'Single',
    christmas: 'A Christmas ballad in Polish, German and English.',
    lyricVideo: 'YouTube · Official Lyric Video',
    cta: 'Pre-save', stream: 'Listen now', catalogue: 'Singles',
    platforms: 'All platforms', video: 'Official music video', moreVideos: 'All videos on YouTube',
    dates: 'Release calendar', coming: 'Coming up', releaseLink: 'Release & links',
    albumCopy: 'Nine dance-pop tracks in English, German and Polish, led by “Somewhere in the Glow”.',
    albumLink: 'Pre-save the album', about: 'About KAYLARO',
    bio: 'KAYLARO moves between Polish dance pop and Afro house, singing in Polish, German and English. Some songs belong on the dance floor. Others are for the way home.',
    follow: 'Follow KAYLARO', imprint: 'Imprint', privacy: 'Privacy'
  }
};

const featured = document.querySelector('.poster');
const calendarFeature = document.querySelector('.calendar-feature');
calendarFeature.href = featured.querySelector('a').href;
calendarFeature.querySelector('h3').textContent = featured.querySelector('h1').textContent;
calendarFeature.querySelector('time').dateTime = featured.querySelector('time').dateTime;
if (featured.dataset.state === 'live') {
  document.querySelectorAll('[data-i18n="cta"]').forEach(el => { el.dataset.i18n = 'stream'; });
  document.querySelector('#music .records').prepend(calendarFeature);
}

function setLanguage(lang) {
  const copy = translations[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = copy[el.dataset.i18n]; });
  document.querySelectorAll('[data-label]').forEach(el => { el.setAttribute('aria-label', copy[el.dataset.label]); });
  document.querySelectorAll('[data-lang]').forEach(btn => btn.setAttribute('aria-pressed', btn.dataset.lang === lang));
  const date = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : lang, {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
  });
  document.querySelectorAll('time[datetime]').forEach(el => {
    el.textContent = date.format(new Date(el.dateTime));
  });
}

let saved;
try { saved = localStorage.getItem('kaylaro-lang'); } catch { /* Browser storage is optional. */ }
const preferred = (navigator.language || 'en').toLowerCase().split('-')[0];
setLanguage([saved, preferred, 'en'].find(key => Object.hasOwn(translations, key)));
document.querySelectorAll('[data-lang]').forEach(btn => btn.addEventListener('click', () => {
  setLanguage(btn.dataset.lang);
  try { localStorage.setItem('kaylaro-lang', btn.dataset.lang); } catch { /* Keep the in-page selection. */ }
}));
