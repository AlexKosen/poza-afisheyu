(() => {
  const views = [...document.querySelectorAll('[data-view]')];
  const nav = document.querySelector('.primary-nav');
  const menu = document.querySelector('.menu-toggle');
  const navSections = {
    home: 'home', about: 'about', theaters: 'theaters', 'theater-dykyi': 'theaters',
    publications: 'publications', 'article-metod': 'publications', 'article-interview': 'publications',
    'article-lekoc': 'publications', 'article-book': 'publications', 'article-sector': 'publications',
    contacts: 'contacts'
  };

  const articles = {
    'article-sector': 'sector',
    'article-metod': 'metod',
    'article-interview': 'interview',
    'article-lekoc': 'naboka',
    'article-book': 'book'
  };
  const extraArticles = window.EXTRA_ARTICLES || [];
  extraArticles.forEach((item) => {
    articles[item.id] = item.key;
    navSections[item.id] = 'publications';
  });

  function addArticleText(view, key) {
    const extraArticle = extraArticles.find((item) => item.key === key);
    const paragraphs = window.ARTICLE_CONTENT?.[key] || extraArticle?.content;
    const article = view.querySelector('.article');
    if (!paragraphs?.length || !article) return;
    const title = paragraphs[0];
    article.querySelector('h1').textContent = title;
    const content = article.querySelector('.article-content');
    let sourceSection = false;
    const sources = [
      ['Суспільне Культура', [
        ['Перформативний сектор – найтоксичніший в Україні? Про що говорили незалежні театри з Києва, Львова, Харкова та Луцька', 'https://suspilne.media/culture/1402828-performativnij-sektor-najtoksicnisij-v-ukraini-pro-so-govorili-nezalezni-teatri-z-kieva-lvova-harkova-ta-lucka/'],
        ['Чи існує дефіцит акторів-чоловіків, або Як театри долають кадрову кризу', 'https://suspilne.media/culture/1362238-ci-isnue-deficit-aktoriv-colovikiv-abo-ak-teatri-dolaut-kadrovu-krizu/'],
        ['Нові формати подій: як у Києві адаптовують культурні заходи через дронові атаки Росії', 'https://suspilne.media/culture/1397546-novi-formati-podij-ak-u-kievi-adaptuut-kulturni-zahodi-cerez-dronovi-ataki/']
      ]],
      ['Міністерство культури України', [
        ['Збільшення фінансування культурної сфери на +45%: Верховна Рада прийняла бюджет 2026', 'https://mincult.gov.ua/news/zbilshennya-finansuvannya-kulturnoyi-sfery-na-45-verhovna-rada-pryjnyala-byudzhet-2026/']
      ]],
      ['Український культурний фонд', [
        ['«Запит до Фонду на гранти приблизно у шість разів перевищує можливості щодо підтримки у 2026 році», – Анастасія Образцова', 'https://ucf.in.ua/news/nadvelykyi_zapyt']
      ]],
      ['Державне агентство України з питань мистецтв та мистецької освіти', [
        ['Нова хвиля грантової програми Per Forma', 'https://arts.gov.ua/announcments/nova-hvylya-grantovoyi-programy-per-forma/']
      ]],
      ['Київська міська влада', [
        ['Рекомендації щодо проведення масових, культурних та розважальних заходів у разі встановлення жовтого рівня загрози', 'https://kyivcity.gov.ua/bezpeka_ta_pravoporiadok/vazhlyve_pid_chas_voiennoho_stanu/rekomendatsi_schodo_roboti_v_umovakh_zagroz/schodo_mekhanizmu_provedennya_masovikh__kulturnikh_ta_rozvazhalnikh_zakhodiv__u_razi_vstanovlennya_zhovtogo_rivnya_zagrozi/']
      ]],
      ['Детектор медіа', [
        ['Дослідження Мінкульту «Культура в Україні»: вимірюючи сонячне світло', 'https://detector.media/infospace/article/250366/2026-06-09-doslidzhennya-minkultu-kultura-v-ukraini-vymiryuyuchy-sonyachne-svitlo/']
      ]],
      ['Український інститут', [
        ['Українські митці та продюсери на фестивалі Sirenos у Вільнюсі', 'https://ui.org.ua/sectors/ukrayinski-mytczi-ta-prodyusery-na-festyvali-sirenos-u-vilnyusi/']
      ]],
      ['LB.ua', [
        ['«Пекельна хоругва», «Депеш мод», «Набукко»: осінні прем’єри в театрах України', 'https://lb.ua/culture/2026/09/20/767108_pekelna_horugva_depesh_mod.html']
      ]],
      ['Люк', [
        ['«Блакитна вистава»: театр «Нафта» досліджує досвід дому під час війни', 'https://lyuk.media/news/blue-performance/']
      ]],
      ['Суспільне Луцьк', [
        ['«Про потребу триматися попри все»: у Луцьку показали виставу «Кімната Левчанівської»', 'https://suspilne.media/lutsk/1428589-pro-potrebu-trimatisa-popri-vse-u-lucku-pokazali-vistavu-kimnata-levcanivskoi/']
      ]]
    ];
    const photoSets = {
      metod: [
        ['assets/photos/metod-1.jpg', 'Сценічний кадр із вистави «Метод 46».'],
        ['assets/photos/metod-2.jpg', 'Сцена вистави у світлі прожекторів.'],
        ['assets/photos/metod-3.jpg', 'Епізод вистави «Метод 46».']
      ],
      naboka: [
        ['assets/photos/naboka-1.jpg', 'Микола Набока під час лекції про педагогіку Жака Лекока.'],
        ['assets/photos/naboka-2.jpg', 'Учасники слухають лекцію про театр і рух.'],
        ['assets/photos/naboka-3.jpg', 'Схема з лекційної презентації.']
      ],
    };
    const photos = photoSets[key] || extraArticle?.photos;
    if (photos) {
      const gallery = document.createElement('div');
      gallery.className = 'article-gallery';
      if (photos.length === 1) gallery.classList.add('single-photo');
      gallery.setAttribute('aria-label', 'Фотографії до статті');
      for (const photo of photos) {
        const [src, caption] = Array.isArray(photo) ? photo : [photo.src, photo.caption];
        const figure = document.createElement('figure');
        const image = document.createElement('img');
        image.src = src;
        image.alt = caption;
        image.loading = 'lazy';
        const figcaption = document.createElement('figcaption');
        figcaption.textContent = caption;
        figure.append(image, figcaption);
        gallery.append(figure);
      }
      article.insertBefore(gallery, content);
    }
    const related = [...content.querySelectorAll('.related-card')];
    content.replaceChildren();
    let interviewTurn = 0;
    let currentInterviewBlock = null;
    for (const [index, rawText] of paragraphs.slice(1).entries()) {
      const value = rawText.trim();
      if (!value) continue;
      if (value.toLocaleUpperCase('uk') === 'ДЖЕРЕЛА') {
        const heading = document.createElement('h2');
        heading.className = 'source-heading';
        heading.textContent = value;
        content.append(heading);
        sourceSection = true;
        if (key === 'sector') {
          const list = document.createElement('ul');
          list.className = 'sources-list';
          for (const [publisher, entries] of sources) {
            const item = document.createElement('li');
            const name = document.createElement('strong');
            name.textContent = `${publisher}. `;
            item.append(name);
            entries.forEach(([label, url], index) => {
              if (index) item.append(document.createTextNode('; '));
              const link = document.createElement('a');
              link.href = url;
              link.target = '_blank';
              link.rel = 'noopener noreferrer';
              link.textContent = label;
              item.append(link);
            });
            item.append(document.createTextNode('.'));
            list.append(item);
          }
          content.append(list);
        }
        continue;
      }
      if (key === 'sector' && sourceSection) continue;
      const paragraph = document.createElement('p');
      const isInterview = key === 'interview' || extraArticle?.kind === 'Інтерв’ю';
      if (isInterview && /^–{1,2}\s*/.test(value)) {
        const isQuestion = interviewTurn % 2 === 0;
        currentInterviewBlock = document.createElement('div');
        currentInterviewBlock.className = `interview-turn ${isQuestion ? 'interview-question' : 'interview-answer'}`;
        currentInterviewBlock.dataset.speaker = isQuestion ? 'Запитання' : 'Відповідь';
        paragraph.textContent = value.replace(/^–{1,2}\s*/, '');
        currentInterviewBlock.append(paragraph);
        content.append(currentInterviewBlock);
        interviewTurn += 1;
        continue;
      } else if (key === 'interview' && index === 0 && value.startsWith('Фото')) {
        paragraph.className = 'photo-credit';
        paragraph.textContent = value;
      } else {
        paragraph.textContent = value;
      }
      if (isInterview && interviewTurn > 0 && currentInterviewBlock?.classList.contains('interview-answer')) {
        currentInterviewBlock.append(paragraph);
        continue;
      }
      const linkedParts = extraArticle?.links?.[value];
      if (linkedParts?.length) {
        paragraph.replaceChildren();
        paragraph.className = sourceSection ? 'article-source' : '';
        let cursor = 0;
        for (const part of linkedParts) {
          const index = value.indexOf(part.text, cursor);
          if (index < 0) continue;
          if (index > cursor) paragraph.append(document.createTextNode(value.slice(cursor, index)));
          const link = document.createElement('a');
          link.href = part.href;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.textContent = part.href.includes('spotify.com') && value.trim() === part.text
            ? 'Слухати аудіовистави у Spotify'
            : part.text;
          paragraph.append(link);
          cursor = index + part.text.length;
        }
        if (cursor < value.length) paragraph.append(document.createTextNode(value.slice(cursor)));
      }
      content.append(paragraph);
    }
    related.forEach((card) => content.append(card));
  }

  const interviewView = document.createElement('div');
  interviewView.className = 'view article-view';
  interviewView.dataset.view = 'article-interview';
  interviewView.innerHTML = '<article class="article interview-article"><a class="back-link" href="#publications">← Усі публікації</a><p class="eyebrow">Інтерв’ю · 2026</p><h1></h1><p class="article-deck">Розмова про акторську роботу, режисуру, виставу «21» і незалежні театральні ініціативи.</p><div class="article-cover cover-blue"><span>ПА / 05</span><b>РОЗМОВА</b><small>ІНТЕРВ’Ю · 2026</small></div><div class="article-gallery single-photo" aria-label="Фотографії до статті"><figure><img src="assets/photos/kateryna-vyshneva.jpg" alt="Портрет Катерини (Вишні) Вишневої." loading="lazy"></figure></div><div class="article-content"></div></article></div>';
  document.querySelector('main').append(interviewView);
  views.push(interviewView);
  for (const item of extraArticles) {
    const view = document.createElement('div');
    view.className = 'view article-view';
    view.dataset.view = item.id;
    const article = document.createElement('article');
    article.className = item.kind === 'Інтерв’ю' ? 'article interview-article' : 'article';
    if (item.id === 'article-horses') article.classList.add('article-horses');
    if (item.id === 'article-yakce') article.classList.add('article-yakce');
    const back = document.createElement('a');
    back.className = 'back-link';
    back.href = '#publications';
    back.textContent = '← Усі публікації';
    const eyebrow = document.createElement('p');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = item.eyebrow;
    const title = document.createElement('h1');
    title.textContent = item.content[0];
    const deck = document.createElement('p');
    deck.className = 'article-deck';
    deck.textContent = item.deck;
    const cover = document.createElement('div');
    cover.className = `article-cover ${item.cover}`;
    if (item.id === 'article-portrait-kateryna') cover.classList.add('cover-kateryna');
    if (item.id === 'article-ladder') cover.classList.add('cover-ladder');
    const coverIndex = document.createElement('span');
    coverIndex.textContent = `ПА / ${String(5 + extraArticles.indexOf(item) + 1).padStart(2, '0')}`;
    const coverWord = document.createElement('b');
    coverWord.textContent = item.coverWord;
    const coverNote = document.createElement('small');
    coverNote.textContent = item.coverNote;
    cover.append(coverIndex, coverWord, coverNote);
    cover.setAttribute('aria-hidden', 'true');
    const content = document.createElement('div');
    content.className = 'article-content';
    article.append(back, eyebrow, title, deck, cover, content);
    view.append(article);
    document.querySelector('main').append(view);
    views.push(view);
  }
  Object.entries(articles).forEach(([viewName, key]) => {
    const view = views.find((item) => item.dataset.view === viewName);
    if (view) addArticleText(view, key);
  });
  const interviewGroup = [...document.querySelectorAll('.pub-group')]
    .find((group) => group.querySelector('h2')?.textContent.trim() === 'Інтерв’ю — скоро');
  if (interviewGroup) {
    interviewGroup.innerHTML = '<h2>Інтерв’ю</h2><a class="pub-row" href="#article-interview"><span class="pub-kind">Інтерв’ю</span><span><b>Інтерв’ю з Катериною (Вишнею) Вишневою</b><small>Про акторську роботу, режисуру та виставу «21».</small></span><span class="row-arrow">↗</span></a>';
  }
  for (const item of extraArticles) {
    const group = [...document.querySelectorAll('.pub-group')].find((candidate) =>
      candidate.querySelector('h2')?.textContent.replace(/\s*[—–-]\s*скоро\s*$/i, '').trim() === item.section
    );
    if (!group) continue;
    group.querySelectorAll('.quiet-note').forEach((note) => note.remove());
    const row = document.createElement('a');
    row.className = 'pub-row';
    row.href = `#${item.id}`;
    const kind = document.createElement('span');
    kind.className = 'pub-kind';
    kind.textContent = item.kind;
    const description = document.createElement('span');
    const heading = document.createElement('b');
    heading.textContent = item.content[0];
    const summary = document.createElement('small');
    summary.textContent = item.deck;
    description.append(heading, summary);
    const arrow = document.createElement('span');
    arrow.className = 'row-arrow';
    arrow.textContent = '↗';
    row.append(kind, description, arrow);
    group.append(row);
  }
  const mainReview = document.querySelector('.feature-main h3');
  if (mainReview) mainReview.textContent = window.ARTICLE_CONTENT?.metod?.[0] || mainReview.textContent;
  const lectureCard = document.querySelector('.feature-grid .feature-card:nth-child(2) h3');
  if (lectureCard) lectureCard.textContent = window.ARTICLE_CONTENT?.naboka?.[0] || lectureCard.textContent;
  const reviewListing = document.querySelector('[data-view="publications"] .pub-group .pub-row b');
  if (reviewListing) reviewListing.textContent = window.ARTICLE_CONTENT?.metod?.[0] || reviewListing.textContent;

  const arrowNodes = [];
  const arrowWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (arrowWalker.nextNode()) {
    if (arrowWalker.currentNode.nodeValue.includes('↗')) arrowNodes.push(arrowWalker.currentNode);
  }
  arrowNodes.forEach((node) => {
    const parts = node.nodeValue.split('↗');
    const fragment = document.createDocumentFragment();
    parts.forEach((part, index) => {
      if (part) fragment.append(document.createTextNode(part));
      if (index < parts.length - 1) {
        const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        icon.setAttribute('class', 'external-icon');
        icon.setAttribute('viewBox', '0 0 16 16');
        icon.setAttribute('aria-hidden', 'true');
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', 'M8 3h5v5M13 3 6 10M11 8v5H3V5h5');
        icon.append(path);
        fragment.append(icon);
      }
    });
    node.parentNode.replaceChild(fragment, node);
  });

  function showRoute() {
    const route = location.hash.replace(/^#/, '') || 'home';
    const target = views.find((view) => view.dataset.view === route);
    const active = target || views.find((view) => view.dataset.view === 'home');
    views.forEach((view) => {
      const visible = view === active;
      view.classList.toggle('active', visible);
      view.setAttribute('aria-hidden', String(!visible));
    });
    const currentSection = navSections[active.dataset.view] || 'home';
    nav.querySelectorAll('a[href^="#"]').forEach((link) => {
      const isCurrent = link.getAttribute('href') === `#${currentSection}`;
      link.classList.toggle('is-current', isCurrent);
      if (isCurrent) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    document.title = active.dataset.view === 'home'
      ? 'Поза афішею — незалежний театр Києва'
      : `${active.querySelector('h1')?.textContent.replace(/\s+/g, ' ').trim() || 'Поза афішею'} — Поза афішею`;
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  });
  window.addEventListener('hashchange', showRoute);
  showRoute();
})();
