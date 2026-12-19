const languages = {
  en: { name: 'English', dir: 'ltr', files: {
    general: 'content/en/general.md', specialized: 'content/en/specialized.md', 'medicine-index': 'content/en/medicine-index.md', medicine: 'content/en/medicine.md', report: 'content/en/report.md'
  }},
  fa: { name: 'فارسی', dir: 'rtl', files: {
    general: 'content/fa/general.md', specialized: 'content/fa/specialized.md', 'medicine-index': 'content/en/medicine-index.md', medicine: 'content/fa/medicine.md', report: 'content/fa/report.md'
  }},
  ar: { name: 'العربية', dir: 'rtl', files: {
    general: 'content/ar/general.md', specialized: 'content/ar/specialized.md', 'medicine-index': 'content/en/medicine-index.md', medicine: 'content/ar/medicine.md', report: 'content/ar/report.md'
  }},
  zh: { name: '中文', dir: 'ltr', files: {
    general: 'content/zh/general.md', specialized: 'content/zh/specialized.md', 'medicine-index': 'content/en/medicine-index.md', medicine: 'content/zh/medicine.md', report: 'content/zh/report.md'
  }},
  fr: { name: 'Français', dir: 'ltr', files: {
    general: 'content/fr/general.md', specialized: 'content/fr/specialized.md', 'medicine-index': 'content/en/medicine-index.md', medicine: 'content/fr/medicine.md', report: 'content/fr/report.md'
  }},
  de: { name: 'Deutsch', dir: 'ltr', files: {
    general: 'content/de/general.md', specialized: 'content/de/specialized.md', 'medicine-index': 'content/en/medicine-index.md', medicine: 'content/de/medicine.md', report: 'content/de/report.md'
  }},
  hi: { name: 'हिन्दी', dir: 'ltr', files: {
    general: 'content/hi/general.md', specialized: 'content/hi/specialized.md', 'medicine-index': 'content/en/medicine-index.md', medicine: 'content/hi/medicine.md', report: 'content/hi/report.md'
  }},
  ja: { name: '日本語', dir: 'ltr', files: {
    general: 'content/ja/general.md', specialized: 'content/ja/specialized.md', 'medicine-index': 'content/en/medicine-index.md', medicine: 'content/ja/medicine.md', report: 'content/ja/report.md'
  }},
  ko: { name: '한국어', dir: 'ltr', files: {
    general: 'content/ko/general.md', specialized: 'content/ko/specialized.md', 'medicine-index': 'content/en/medicine-index.md', medicine: 'content/ko/medicine.md', report: 'content/ko/report.md'
  }},
  pt: { name: 'Português', dir: 'ltr', files: {
    general: 'content/pt/general.md', specialized: 'content/pt/specialized.md', 'medicine-index': 'content/en/medicine-index.md', medicine: 'content/pt/medicine.md', report: 'content/pt/report.md'
  }},
  es: { name: 'Español', dir: 'ltr', files: {
    general: 'content/es/general.md', specialized: 'content/es/specialized.md', 'medicine-index': 'content/en/medicine-index.md', medicine: 'content/es/medicine.md', report: 'content/es/report.md'
  }}
};

const ui = {
  en: { pageLabel: 'Page', languageLabel: 'Language', hubLabel: 'Multilingual protocol hub', headline: 'Read the selected page in place', intro: 'Choose a page and language. The content below changes in this same view; no language page navigation is used.', loading: 'Loading…', footer: 'The English Markdown files remain the canonical technical reference.' },
  fa: { pageLabel: 'صفحه', languageLabel: 'زبان', hubLabel: 'مرکز چندزبانهٔ پروتکل‌ها', headline: 'صفحهٔ انتخاب‌شده را همین‌جا بخوانید', intro: 'صفحه و زبان را انتخاب کنید؛ محتوا در همین نما تغییر می‌کند و به صفحهٔ زبان دیگری منتقل نمی‌شوید.', loading: 'در حال بارگذاری…', footer: 'فایل‌های Markdown انگلیسی همچنان مرجع فنی اصلی هستند.' },
  ar: { pageLabel: 'الصفحة', languageLabel: 'اللغة', hubLabel: 'مركز البروتوكولات متعدد اللغات', headline: 'اقرأ الصفحة المختارة في نفس المكان', intro: 'اختر الصفحة واللغة؛ يتغير المحتوى في هذه الواجهة نفسها دون الانتقال إلى صفحة لغة أخرى.', loading: 'جارٍ التحميل…', footer: 'تبقى ملفات Markdown الإنجليزية المرجع التقني الأساسي.' },
  zh: { pageLabel: '页面', languageLabel: '语言', hubLabel: '多语言协议中心', headline: '在当前页面阅读所选内容', intro: '选择页面和语言，内容会在当前视图中切换，不会跳转到其他语言页面。', loading: '正在加载…', footer: '英文 Markdown 文件仍是技术参考版本。' },
  fr: { pageLabel: 'Page', languageLabel: 'Langue', hubLabel: 'Centre de protocoles multilingue', headline: 'Lire la page sélectionnée sur place', intro: 'Choisissez une page et une langue; le contenu change dans cette vue sans navigation vers une autre page.', loading: 'Chargement…', footer: 'Les fichiers Markdown anglais restent la référence technique.' },
  de: { pageLabel: 'Seite', languageLabel: 'Sprache', hubLabel: 'Mehrsprachiges Protokollzentrum', headline: 'Die ausgewählte Seite direkt lesen', intro: 'Wählen Sie Seite und Sprache; der Inhalt wechselt in derselben Ansicht, ohne auf eine andere Sprachseite zu springen.', loading: 'Wird geladen…', footer: 'Die englischen Markdown-Dateien bleiben die technische Referenz.' },
  hi: { pageLabel: 'पृष्ठ', languageLabel: 'भाषा', hubLabel: 'बहुभाषी प्रोटोकॉल केंद्र', headline: 'चयनित पृष्ठ को यहीं पढ़ें', intro: 'पृष्ठ और भाषा चुनें; सामग्री इसी दृश्य में बदलेगी और किसी अलग भाषा पृष्ठ पर नहीं जाएगी।', loading: 'लोड हो रहा है…', footer: 'अंग्रेज़ी Markdown फ़ाइलें तकनीकी संदर्भ बनी रहेंगी।' },
  ja: { pageLabel: 'ページ', languageLabel: '言語', hubLabel: '多言語プロトコルハブ', headline: '選択したページをこの場で読む', intro: 'ページと言語を選択すると、別の言語ページへ移動せず同じ画面で内容が切り替わります。', loading: '読み込み中…', footer: '英語の Markdown ファイルが技術的な基準です。' },
  ko: { pageLabel: '페이지', languageLabel: '언어', hubLabel: '다국어 프로토콜 허브', headline: '선택한 페이지를 현재 화면에서 읽기', intro: '페이지와 언어를 선택하면 다른 언어 페이지로 이동하지 않고 같은 화면에서 내용이 바뀝니다.', loading: '불러오는 중…', footer: '영어 Markdown 파일이 기술적 기준 문서입니다.' },
  pt: { pageLabel: 'Página', languageLabel: 'Idioma', hubLabel: 'Central de protocolos multilíngue', headline: 'Leia a página selecionada no mesmo lugar', intro: 'Escolha uma página e um idioma; o conteúdo muda nesta mesma tela, sem navegar para outra página de idioma.', loading: 'Carregando…', footer: 'Os arquivos Markdown em inglês continuam sendo a referência técnica.' },
  es: { pageLabel: 'Página', languageLabel: 'Idioma', hubLabel: 'Centro de protocolos multilingüe', headline: 'Lea la página seleccionada en el mismo lugar', intro: 'Elija una página y un idioma; el contenido cambia en esta misma vista sin navegar a otra página de idioma.', loading: 'Cargando…', footer: 'Los archivos Markdown en inglés siguen siendo la referencia técnica.' }
};

const pageTitles = {
  en: { general: 'General protocol v5.2', specialized: 'Specialized protocols', 'medicine-index': 'Medicine protocol index', medicine: 'Clinical medicine core v7', report: 'Evaluation report' },
  fa: { general: 'پروتکل عمومی v5.2', specialized: 'پروتکل‌های تخصصی', 'medicine-index': 'فهرست پروتکل پزشکی', medicine: 'هستهٔ پزشکی بالینی v7', report: 'گزارش ارزیابی' }
};

const pageSelect = document.getElementById('page-select');
const languageSelect = document.getElementById('language-select');
const content = document.getElementById('content');
const status = document.getElementById('status');

function labels(lang) {
  const text = ui[lang] || ui.en;
  document.querySelectorAll('[data-i18n]').forEach(node => {
    const key = node.dataset.i18n;
    if (text[key]) node.textContent = text[key];
  });
  document.documentElement.lang = lang;
  document.documentElement.dir = text.pageLabel === 'صفحه' || lang === 'ar' ? 'rtl' : 'ltr';
}

function pageFromLink(href) {
  const target = href.split('#')[0].split('?')[0];
  if (!target || target.startsWith('http') || target.startsWith('mailto:')) return null;
  if (target.includes('protocol-evaluation-report')) return 'report';
  if (target.includes('medicine/README')) return 'medicine';
  if (target.endsWith('medicine.md') || target.includes('medicine-index')) return 'medicine-index';
  if (target.includes('specialized/README')) return 'specialized';
  if (target === 'README.md' || target.startsWith('README.')) return 'general';
  return Object.entries(languages[languageSelect.value].files).find(([, value]) => value === target || value.endsWith(target))?.[0] || null;
}

async function render() {
  const lang = languageSelect.value;
  const page = pageSelect.value;
  labels(lang);
  const file = languages[lang].files[page];
  const url = new URL(file, document.baseURI);
  content.innerHTML = `<div class="loading">${ui[lang].loading}</div>`;
  status.textContent = `${languages[lang].name} · ${pageTitles[lang]?.[page] || pageTitles.en[page]}`;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
    const markdown = await response.text();
    content.innerHTML = marked.parse(markdown, { headerIds: true, mangle: false });
    content.querySelectorAll('a').forEach(link => {
      const href = link.getAttribute('href') || '';
      if (!href || href.startsWith('#') || href.startsWith('http')) return;
      link.addEventListener('click', event => {
        const targetPage = pageFromLink(href);
        if (!targetPage) return;
        event.preventDefault();
        pageSelect.value = targetPage;
        render();
      });
    });
  } catch (error) {
    content.innerHTML = `<div class="error"><strong>Unable to load this language version.</strong><br><code>${error.message}</code></div>`;
  }
}

pageSelect.addEventListener('change', render);
languageSelect.addEventListener('change', render);
render();
