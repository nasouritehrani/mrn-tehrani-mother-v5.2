const content = document.getElementById('content');
const status = document.getElementById('status');
const languageLabel = document.getElementById('language-label');
const eyebrow = document.getElementById('eyebrow');
const introTitle = document.getElementById('intro-title');
const introText = document.getElementById('intro-text');
const footerText = document.getElementById('footer-text');
const buttons = [...document.querySelectorAll('[data-language]')];

const copy = {
  en: {
    name: 'English', direction: 'ltr', label: 'Language', eyebrow: 'Integrated protocol suite',
    title: 'All protocol sections in one page',
    intro: 'The complete general protocol, specialized catalog, medicine v7 protocol, evaluation report, PDF, and LLM limitations analysis are integrated below.',
    loading: 'Loading…', footer: 'The English and Persian suite documents remain available in the repository.'
  },
  fa: {
    name: 'فارسی', direction: 'rtl', label: 'زبان', eyebrow: 'مجموعهٔ یکپارچهٔ پروتکل‌ها',
    title: 'همهٔ بخش‌های پروتکل در یک صفحه',
    intro: 'پروتکل عمومی، فهرست تخصصی، پروتکل پزشکی v7، گزارش آزمون، PDF و تحلیل محدودیت‌های مدل‌های زبانی در همین صفحه یکپارچه شده‌اند.',
    loading: 'در حال بارگذاری…', footer: 'نسخه‌های کامل فارسی و انگلیسی در مخزن نیز حفظ شده‌اند.'
  }
};

function setLanguage(lang) {
  const t = copy[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = t.direction;
  languageLabel.textContent = t.label;
  eyebrow.textContent = t.eyebrow;
  introTitle.textContent = t.title;
  introText.textContent = t.intro;
  footerText.textContent = t.footer;
  status.textContent = t.name;
  buttons.forEach(button => button.classList.toggle('active', button.dataset.language === lang));
  localStorage.setItem('protocol-suite-language', lang);
  loadContent(lang);
}

async function loadContent(lang) {
  const t = copy[lang];
  content.innerHTML = `<div class="loading">${t.loading}</div>`;
  try {
    const response = await fetch(`content/${lang}.md`, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
    const markdown = await response.text();
    content.innerHTML = marked.parse(markdown, { headerIds: true, mangle: false });
    content.querySelectorAll('a[href="#language-toggle"]').forEach(link => {
      link.addEventListener('click', event => {
        event.preventDefault();
        document.getElementById('language-toggle').scrollIntoView({ behavior: 'smooth' });
      });
    });
  } catch (error) {
    content.innerHTML = `<div class="error"><strong>${lang === 'fa' ? 'بارگذاری محتوا انجام نشد.' : 'Unable to load the content.'}</strong><br><code>${error.message}</code></div>`;
  }
}

buttons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language)));
const initial = localStorage.getItem('protocol-suite-language') || 'en';
setLanguage(copy[initial] ? initial : 'en');
