(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('#language-toggle');
  const about = document.querySelector('#about-copy');
  const chineseAbout = document.querySelector('#about-zh');
  const teaching = document.querySelector('#teaching-copy');
  const chineseTeaching = document.querySelector('#teaching-zh');
  const englishTeaching = document.createDocumentFragment();
  englishTeaching.append(...[...teaching.childNodes].map(node => node.cloneNode(true)));
  const englishAbout = document.createDocumentFragment();
  englishAbout.append(...[...about.childNodes].map(node => node.cloneNode(true)));

  // Only these elements are translated. The entire Publications section stays English.
  const translations = [
    ['.skip-link', '跳至正文'],
    ['.nav-links a[href="#about"]', '关于我'],
    ['.nav-links a[href="#news"]', '动态'],
    ['.nav-links a[href="#publications"]', '论文'],
    ['#about-title', '关于我'],
    ['#news-title', '最新动态'],
    ['.profile-role', '即将入学的博士生'],
    ['.profile-subtitle', '香港科技大学（广州） · MAYU Lab'],
    ['.profile-location', '中国，上海'],
    ['.profile-note .eyebrow', '研究方向'],
    ['.profile-focus', '编程智能体、训练数据合成、自我改进、RSI 与仓库级代码生成。'],
    ['.footer span:last-child', '最近更新：2026 年 12 月'],
    ['#theme-label', '配色 · '],
    ['.appearance-heading > span', '试试不同的配色', 'Choose a theme'],
    ['.appearance-heading > small', '同一布局，即时切换', 'Preview instantly'],
    ['.compare-link', '比较全部 12 套配色 ↗', 'Compare all 12 themes ↗']
  ].map(([selector, zh, en]) => {
    const element = document.querySelector(selector);
    return { element, zh, english: [...element.childNodes].map(node => node.cloneNode(true)), en };
  });
  const attributes = [
    ['.nav-wrap', 'aria-label', '主导航'],
    ['.profile', 'aria-label', '个人资料'],
    ['.portrait', 'alt', '陈思霖（Silin Chen）的头像']
  ].map(([selector, attribute, zh]) => {
    const element = document.querySelector(selector);
    return { element, attribute, zh, en: element.getAttribute(attribute) };
  });
  const news = [...document.querySelectorAll('#news li')].map(item => {
    const paragraph = item.querySelector('p');
    const time = item.querySelector('time');
    return { paragraph, english: paragraph.cloneNode(true), time, dateText: time.textContent,
      dateTitle: time.getAttribute('title') };
  });
  const description = document.querySelector('meta[name="description"]');
  const englishDescription = description.content;
  const englishTitle = document.title;
  const treeLabels = [...document.querySelectorAll('[data-tree-en][data-tree-zh]')];

  function strong(text) {
    const node = document.createElement('strong');
    node.textContent = text;
    return node;
  }
  function englishClone(node) {
    const copy = node.cloneNode(true);
    copy.lang = 'en';
    return copy;
  }
  function chineseNews(original) {
    const fragment = document.createDocumentFragment();
    const links = [...original.querySelectorAll('a')];
    if (original.dataset.newsType === 'ase-direct-accept') {
      fragment.append('我们的论文 ', englishClone(links[0]), ' 获得 ', strong('ASE 2026'), ' 的 ',
        strong('Direct Accept'), '（直接录用）！总录用率：', strong('20.17%（263/1,304）'),
        '；直接录用率：', strong('8.82%（115/1,304）'), '。');
    } else if (original.dataset.newsType === 'icse-acceptance') {
      fragment.append('我们的论文 ', englishClone(links[0]), ' 和 ', englishClone(links[1]),
        ' 已被 ', strong('ICSE 2027'), '（中稿率：', strong('16.6%，396/2,375'), '）接收！');
    } else if (original.dataset.newsType === 'swe-scale-sft') {
      fragment.append('我们发布了使用 ', strong('SWE-at-Scale'), ' 合成的 ', englishClone(links[0]),
        '！从该数据集中随机采样 ', strong('3k'), ' 个 instances，收集', englishClone(links[1]),
        '用于 ', englishClone(links[2]), ' 的 SFT，在 ', strong('SWE-bench Verified'), ' 和 ',
        strong('SWE-bench Pro v2'), ' 上的 Pass@1 分别达到 ', strong('57.0%'), ' 和 ', strong('55.45%'), '。');
      const trajectoryLink = fragment.querySelectorAll('a')[1];
      trajectoryLink.textContent = '修复轨迹';
      trajectoryLink.removeAttribute('lang');
    } else if (original.dataset.newsType === 'downloads') {
      fragment.append(englishClone(links[0]), ' 在 Hugging Face 上近一个月的下载量达到 ', strong('21,908'), ' 次！');
    } else if (links.some(link => link.hostname === 'www.swebench.com')) {
      fragment.append(englishClone(links[0]), ' 在 ', englishClone(links[1]), ' 榜单的',
        strong('开源模型'), ' 中排名', strong('第 1'), '。');
    } else {
      const onlinePublication = original.textContent.includes('published online');
      fragment.append('我们的论文 ', englishClone(links[0]), onlinePublication ? ' 已在 ' : ' 已被 ',
        englishClone(original.querySelector('strong')), onlinePublication ? ' 在线发表。' : ' 接收。');
    }
    return fragment;
  }
  function updateLanguage(language, persist = false) {
    if (!['en', 'zh'].includes(language)) return;
    const chinese = language === 'zh';
    root.lang = chinese ? 'zh-CN' : 'en';
    treeLabels.forEach(element => { element.textContent = chinese ? element.dataset.treeZh : element.dataset.treeEn; });
    translations.forEach(({ element, zh, english, en }) => {
      if (chinese || en) element.textContent = chinese ? zh : en;
      else element.replaceChildren(...english.map(node => node.cloneNode(true)));
    });
    attributes.forEach(({ element, attribute, zh, en }) => element.setAttribute(attribute, chinese ? zh : en));
    about.replaceChildren((chinese ? chineseAbout.content : englishAbout).cloneNode(true));
    teaching.replaceChildren((chinese ? chineseTeaching.content : englishTeaching).cloneNode(true));
    news.forEach(({ paragraph, english, time, dateText, dateTitle }) => {
      paragraph.replaceChildren(...(chinese ? [chineseNews(english)] : [...english.childNodes].map(node => node.cloneNode(true))));
      const date = time.getAttribute('datetime');
      time.textContent = chinese ? date.slice(0, 4) + '年' + Number(date.slice(5, 7)) + '月' : dateText;
      if (chinese && date.length === 10) time.title = date.slice(0, 4) + '年' + Number(date.slice(5, 7)) + '月' + Number(date.slice(8, 10)) + '日';
      else if (dateTitle) time.title = dateTitle;
      else time.removeAttribute('title');
    });
    document.title = chinese ? 'Silin Chen（陈思霖） — 软件工程与人工智能' : englishTitle;
    description.content = chinese ? '陈思霖（Silin Chen），即将入读香港科技大学（广州）博士项目，研究面向软件工程的大语言模型、编程智能体、自我改进、评测基准与仓库级代码生成。' : englishDescription;
    document.querySelector('.appearance-panel').lang = root.lang;
    toggle.textContent = chinese ? 'English' : '中文';
    toggle.lang = chinese ? 'en' : 'zh-CN';
    toggle.setAttribute('aria-label', chinese ? 'Switch to English' : '切换到中文');
    toggle.hidden = false;
    if (persist) {
      try { localStorage.setItem('silin-homepage-language', language); } catch (_) { /* URL still persists the choice for this page. */ }
      const url = new URL(window.location.href);
      url.searchParams.set('lang', language);
      history.replaceState(null, '', url);
      document.querySelector('#language-announcement').textContent = chinese ? '已切换到中文，论文部分保留英文。' : 'Switched to English.';
    }
    document.dispatchEvent(new CustomEvent('homepage-language-change', { detail: { language } }));
  }
  toggle.addEventListener('click', () => updateLanguage(root.lang === 'zh-CN' ? 'en' : 'zh', true));
  updateLanguage(root.lang === 'zh-CN' ? 'zh' : 'en');
})();
