(function () {
  'use strict';

  // Skip any incomplete records (for example leftover empty objects) so they never render as blank cards.
  const projects = (Array.isArray(window.PROJECTS) ? window.PROJECTS : []).filter(function (project) { return project && project.id && project.title; });
  const display = window.PROJECT_DISPLAY || {};
  const typeLabels = { professional: 'Full-time job', client: 'Freelance', personal: 'Own game', software: 'Own app', subproject: 'Part of a project' };
  const projectIndex = document.querySelector('#project-index');
  const projectCategoryStatus = document.querySelector('#project-category-status');
  const featuredProjectIds = display.shown || ['appsgoolee', 'mr-diy-game', 'typerush'];

  function escapeHtml(value) {
    return String(value || '').replace(/[&<>'"]/g, function (character) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;' })[character];
    });
  }

  function parentOf(project) {
    return project.parentId ? projects.find(function (item) { return item.id === project.parentId; }) : null;
  }

  // Full-time (employer) work, freelance (client) work, or my own games; sub-projects follow their parent.
  function groupOf(project) {
    const source = parentOf(project) || project;
    if (source.projectType === 'professional') return 'full-time';
    if (source.projectType === 'client') return 'freelance';
    return 'own';
  }

  // The personal site lists only PROJECT_DISPLAY.shown; everything else lives on musidevgames.com/games/.
  function isShown(project) {
    return featuredProjectIds.indexOf(project.id) !== -1;
  }
  const shownProjects = projects.filter(isShown);
  // Apps (projectType 'software', such as E.D.I.T.H.) show on the homepage but not in the games list or the game counts.
  function isGame(project) { return project.projectType !== 'software'; }

  function engineOf(project) {
    const stack = (project.technologies || []).concat(project.platforms || [], [project.category]).join(' ');
    if (/electron/i.test(stack)) return 'Electron';
    if (/roblox/i.test(stack)) return 'Roblox';
    if (/unity/i.test(stack)) return 'Unity';
    return 'Web';
  }

  function engineBadge(project) {
    const engine = engineOf(project);
    return '<span class="engine engine-' + engine.toLowerCase() + '">' + engine + '</span>' +
      (project.aiBuilt ? '<span class="engine engine-ai" title="Developed with Claude (AI), directed by Mus’ab">Built with AI</span>' : '');
  }

  function orderedProjects() {
    const featured = featuredProjectIds.map(function (id) {
      return shownProjects.find(function (project) { return project.id === id; });
    }).filter(Boolean);
    const featuredIdSet = new Set(featured.map(function (project) { return project.id; }));
    return featured.concat(shownProjects.filter(function (project) { return !featuredIdSet.has(project.id); }));
  }

  // Longest word in a title, so big display titles can scale to fit their frame without breaking mid-word.
  function titleChars(title) {
    return Math.max.apply(null, String(title || '').split(/\s+/).map(function (word) { return word.length; }).concat([4]));
  }

  function cleanYear(value) {
    return value && value !== '—' ? String(value).replace(/PRESENT/g, 'present') : '';
  }

  function platformsOf(project) {
    return Array.isArray(project.platforms) ? project.platforms.filter(function (item) { return item && item !== '—'; }).join(' / ') : '';
  }

  function typeOf(project) {
    const parent = parentOf(project);
    return parent ? 'Part of ' + parent.title : (typeLabels[project.projectType] || 'Project');
  }

  // Title-card frame: the dark card is always drawn; a real cover (when added) loads on top of it.
  function frameMarkup(project) {
    const cover = project.media && project.media.cover
      ? '<img src="' + escapeHtml(project.media.cover) + '" alt="' + escapeHtml(project.title) + ' cover image" loading="lazy" onerror="this.remove()">'
      : '';
    return '<div class="hud-frame"><div class="hud-inner"><div class="frame"><div class="frame-card" aria-hidden="true"><small>' + escapeHtml(project.category || 'Game development') + '</small><strong style="--chars: ' + titleChars(project.title) + '">' + escapeHtml(project.title) + '</strong><span>' + escapeHtml(platformsOf(project) || 'Interactive project') + '</span></div>' + cover + '</div></div></div>';
  }

  function caseMarkup(project) {
    const url = 'project?id=' + encodeURIComponent(project.id);
    const facts = [['Role', project.role], ['Company', project.company], ['Year', cleanYear(project.year)], ['Built with', (project.technologies || []).join(', ')]]
      .filter(function (fact) { return fact[1]; })
      .map(function (fact) { return '<div><dt>' + fact[0] + '</dt><dd>' + escapeHtml(fact[1]) + '</dd></div>'; }).join('');
    return '<article class="case">' +
      '<div class="case-info"><p class="case-type">' + escapeHtml(typeOf(project)) + ' ' + engineBadge(project) + '</p><h3>' + escapeHtml(project.title) + '</h3><p>' + escapeHtml(project.shortDescription) + '</p>' +
        '<dl class="case-facts">' + facts + '</dl><a class="text-link" href="' + url + '">Open case study</a></div>' +
      '<a class="case-media" href="' + url + '" tabindex="-1" aria-hidden="true">' + frameMarkup(project) + '</a>' +
    '</article>';
  }

  // Homepage: a case study for every game in PROJECT_DISPLAY.shown.
  function renderProjectIndex() {
    if (!projectIndex) return;
    const featured = orderedProjects();
    const projectCount = document.querySelector('#project-count');
    if (projectCount) {
      projectCount.dataset.count = String(projects.length);
      projectCount.textContent = projectCount.dataset.counted === 'true' ? String(projects.length) : '0';
      // The fact ships hidden so the page never shows a wrong number before this runs.
      projectCount.closest('div').hidden = false;
    }
    if (projectCategoryStatus) projectCategoryStatus.textContent = 'Showing ' + featured.length + ' selected projects';
    projectIndex.innerHTML = featured.map(caseMarkup).join('');
  }

  // Games page: the shown projects grouped by kind of work, each as a case study with screenshots.
  const groupLabels = { 'full-time': 'Full-time job', freelance: 'Freelance', own: 'Own game' };

  function shotStrip(project) {
    const shots = (project.media && project.media.screenshots || []).slice(0, 4);
    if (!shots.length) return '';
    const url = 'project?id=' + encodeURIComponent(project.id);
    return '<a class="shot-strip" href="' + url + '" aria-label="See ' + escapeHtml(project.title) + ' screenshots">' + shots.map(function (shot) {
      const src = typeof shot === 'string' ? shot : shot.src;
      return '<img src="' + escapeHtml(src) + '" alt="" loading="lazy" onerror="this.remove()">';
    }).join('') + '<span>All screenshots <span aria-hidden="true">→</span></span></a>';
  }

  function renderGames() {
    const container = document.querySelector('#games-sections');
    if (!container) return;
    const usedIds = {};
    container.innerHTML = orderedProjects().filter(isGame).map(function (project, index) {
      const group = groupOf(project);
      const lead = [project.company, engineOf(project)].filter(Boolean).join(' · ');
      // The first game of each kind gets the jump-link id (#full-time, #freelance, #own); later ones use their project id.
      const id = usedIds[group] ? project.id : group;
      usedIds[group] = true;
      return '<section id="' + id + '" class="game-group game-group-' + group + '" aria-labelledby="' + id + '-title">' +
        '<div class="game-group-bar"><span class="game-group-no">' + String(index + 1).padStart(2, '0') + '</span><h2 id="' + id + '-title">' + groupLabels[group] + '</h2><p>' + escapeHtml(lead) + '</p></div>' +
        '<div class="project-index">' + caseMarkup(project) + '</div>' + shotStrip(project) + '</section>';
    }).join('') +
      '<a class="studio-card" href="https://musidevgames.com/games/" target="_blank" rel="noreferrer"><span class="label">Musidev Games</span><strong>More games and projects</strong><span>Every other game, event mini game and client project lives on musidevgames.com.</span><span class="studio-go" aria-hidden="true">↗</span></a>';
  }

  // Video work: thumbnails only; the YouTube iframe or local <video> loads after a click.
  function hasVideo(video) { return video && (video.youtube || video.src); }

  function videoCardMarkup(video) {
    const title = escapeHtml(video.title);
    const thumb = video.youtube ? 'https://i.ytimg.com/vi/' + encodeURIComponent(video.youtube) + '/hqdefault.jpg' : video.poster;
    const source = video.youtube ? 'data-youtube="' + escapeHtml(video.youtube) + '"' : 'data-src="' + escapeHtml(video.src) + '" data-poster="' + escapeHtml(video.poster) + '"';
    const caption = video.youtube
      ? '<a href="https://www.youtube.com/watch?v=' + escapeHtml(video.youtube) + '" target="_blank" rel="noopener noreferrer">' + title + ' <span aria-hidden="true">↗</span></a>'
      : '<strong>' + title + '</strong>';
    return '<figure class="video-card"><div class="frame video-frame">' +
      '<button class="video-play" type="button" ' + source + ' data-title="' + title + '" aria-label="Play video: ' + title + '">' +
      (thumb ? '<img src="' + escapeHtml(thumb) + '" alt="" loading="lazy" onerror="this.hidden=true">' : '') +
      '<span class="video-play-icon" aria-hidden="true"></span></button></div>' +
      '<figcaption>' + caption + (video.note ? '<small>' + escapeHtml(video.note) + '</small>' : '') + '</figcaption></figure>';
  }

  function renderVideoWork() {
    const data = window.MULTIMEDIA_VIDEOS;
    const block = document.querySelector('#video-work');
    const gallery = document.querySelector('#video-gallery');
    if (!data || !block || !gallery) return;
    const groups = (data.groups || []).filter(function (group) { return group && Array.isArray(group.videos) && group.videos.some(hasVideo); });
    // With no videos, the section still shows when there is a playlist link.
    if (!groups.length && !data.moreUrl) return;

    gallery.hidden = !groups.length;
    gallery.innerHTML = groups.map(function (group) {
      // `vertical: true` in the data shows the group as tall 9:16 reels (TikTok-style videos).
      return '<div class="video-group' + (group.vertical ? ' is-vertical' : '') + '"><h3 class="video-group-title">' + escapeHtml(group.title) + '</h3><div class="video-grid">' +
        group.videos.filter(hasVideo).map(videoCardMarkup).join('') + '</div></div>';
    }).join('');

    gallery.addEventListener('click', function (event) {
      const button = event.target.closest('.video-play');
      if (!button) return;
      let player;
      if (button.dataset.youtube) {
        player = document.createElement('iframe');
        player.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(button.dataset.youtube) + '?autoplay=1&rel=0';
        player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        player.allowFullscreen = true;
      } else {
        player = document.createElement('video');
        player.src = button.dataset.src;
        if (button.dataset.poster) player.poster = button.dataset.poster;
        player.controls = true;
        player.autoplay = true;
        player.playsInline = true;
      }
      player.title = button.dataset.title;
      button.replaceWith(player);
      player.focus();
    });

    const credit = document.querySelector('#video-credit');
    if (credit && data.credit) credit.textContent = data.credit;
    const more = document.querySelector('#video-more');
    if (more && data.moreUrl) {
      // Creative page: a callout box with a title, a line of text and a button. Older markup: the element is the link itself.
      const link = more.querySelector('[data-video-more-link]') || more;
      link.href = data.moreUrl;
      link.innerHTML = escapeHtml(data.moreLabel || 'More videos') + ' <span aria-hidden="true">↗</span>';
      const moreTitle = more.querySelector('[data-video-more-title]');
      if (moreTitle && data.moreTitle) moreTitle.textContent = data.moreTitle;
      const moreText = more.querySelector('[data-video-more-text]');
      if (moreText) {
        moreText.textContent = data.moreText || '';
        moreText.hidden = !data.moreText;
      }
      // Playlist cover thumbnail (a second, mouse-only way in; the button stays the keyboard link). Hidden if it fails to load.
      const thumb = more.querySelector('[data-video-more-thumb]');
      const thumbImg = thumb && thumb.querySelector('img');
      if (thumbImg && data.moreThumb) {
        thumb.href = data.moreUrl;
        thumbImg.onerror = function () { thumb.hidden = true; };
        thumbImg.src = 'https://i.ytimg.com/vi/' + encodeURIComponent(data.moreThumb) + '/hqdefault.jpg';
        thumb.hidden = false;
      }
      more.hidden = false;
    }
    block.hidden = false;
  }

  // Design work: page thumbnails open a full-size viewer (same behaviour as the project screenshot lightbox).
  function renderDesignWork() {
    const data = window.MULTIMEDIA_DESIGNS;
    const block = document.querySelector('#design-work');
    const gallery = document.querySelector('#design-gallery');
    const lightbox = document.querySelector('#lightbox');
    if (!data || !block || !gallery) return;
    const pages = [];
    const designs = (data.designs || []).filter(function (design) { return design && Array.isArray(design.pages) && design.pages.length; });
    if (!designs.length) return;

    gallery.innerHTML = designs.map(function (design) {
      return '<div class="design-group"><h3 class="video-group-title">' + escapeHtml(design.title) + (design.note ? ' <span>· ' + escapeHtml(design.note) + '</span>' : '') + '</h3><div class="design-grid">' +
        design.pages.map(function (page, pageIndex) {
          // An optional page caption says what that page is (e.g. "The photo I traced from"); otherwise "page n of m".
          const pageLabel = page.caption ? ' · ' + page.caption : (design.pages.length > 1 ? ' · page ' + (pageIndex + 1) + ' of ' + design.pages.length : '');
          const index = pages.push({ src: page.src, alt: page.alt || design.title, caption: design.title + pageLabel }) - 1;
          return '<button class="design-thumb" type="button" data-design-index="' + index + '" aria-label="View larger: ' + escapeHtml(pages[index].caption) + '">' +
            '<img src="' + escapeHtml(page.thumb || page.src) + '" alt="' + escapeHtml(pages[index].alt) + '" loading="lazy" onerror="this.parentElement.classList.add(\'is-missing\')"></button>';
        }).join('') + '</div></div>';
    }).join('');

    const credit = document.querySelector('#design-credit');
    if (credit && data.credit) credit.textContent = data.credit;
    block.hidden = false;
    if (!lightbox) return;

    const image = lightbox.querySelector('[data-lightbox-image]');
    const placeholder = lightbox.querySelector('[data-lightbox-placeholder]');
    const counter = lightbox.querySelector('[data-lightbox-counter]');
    const caption = lightbox.querySelector('[data-lightbox-caption]');
    const closeButton = lightbox.querySelector('.lightbox-close');
    let current = 0;
    let lastFocused = null;
    function show(index) {
      current = (index + pages.length) % pages.length;
      image.hidden = false;
      placeholder.hidden = true;
      image.alt = pages[current].alt;
      image.src = pages[current].src;
      image.onerror = function () { image.hidden = true; placeholder.hidden = false; };
      counter.textContent = (current + 1) + ' / ' + pages.length;
      caption.textContent = pages[current].caption;
    }
    function open(index, trigger) { lastFocused = trigger; show(index); lightbox.hidden = false; document.body.classList.add('lightbox-open'); closeButton.focus(); }
    function close() { lightbox.hidden = true; document.body.classList.remove('lightbox-open'); if (lastFocused) lastFocused.focus(); }
    gallery.addEventListener('click', function (event) {
      const button = event.target.closest('[data-design-index]');
      if (button) open(Number(button.dataset.designIndex), button);
    });
    lightbox.querySelector('.lightbox-prev').addEventListener('click', function () { show(current - 1); });
    lightbox.querySelector('.lightbox-next').addEventListener('click', function () { show(current + 1); });
    closeButton.addEventListener('click', close);
    lightbox.addEventListener('click', function (event) { if (event.target === lightbox) close(); });
    document.addEventListener('keydown', function (event) {
      if (lightbox.hidden) return;
      if (event.key === 'Tab') keepFocusInside(event, lightbox);
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowLeft') show(current - 1);
      if (event.key === 'ArrowRight') show(current + 1);
    });
  }

  // The lightbox is a modal dialog: Tab and Shift+Tab cycle through its own buttons only.
  function keepFocusInside(event, container) {
    const items = Array.prototype.filter.call(container.querySelectorAll('button, a[href]'), function (el) { return !el.hidden && el.offsetParent !== null; });
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && (document.activeElement === first || !container.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || !container.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
  }

  function initTheme() {
    const toggle = document.querySelector('#theme-toggle');
    if (!toggle) return;
    const root = document.documentElement;
    const themeColor = document.querySelector('meta[name="theme-color"]');

    function applyTheme(theme) {
      const light = theme === 'light';
      root.dataset.theme = light ? 'light' : 'dark';
      toggle.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
      if (themeColor) themeColor.setAttribute('content', light ? '#f3f6fc' : '#0b1020');
    }

    applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
    toggle.addEventListener('click', function () {
      const nextTheme = root.dataset.theme === 'light' ? 'dark' : 'light';
      applyTheme(nextTheme);
      try { localStorage.setItem('musab-theme', nextTheme); } catch (error) {}
    });
  }

  function initNavigation() {
    const header = document.querySelector('[data-header]');
    const progress = document.querySelector('.scroll-progress span');
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('#site-nav');
    const navLinks = [...document.querySelectorAll('.nav-link')];
    const sectionLinks = navLinks.filter(function (link) { return (link.getAttribute('href') || '').charAt(0) === '#'; }).map(function (link) { return { link: link, section: document.querySelector(link.getAttribute('href')) }; }).filter(function (item) { return item.section; });

    function updateScrollState() {
      const scrollTop = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (header) header.classList.toggle('is-scrolled', scrollTop > 15);
      if (progress) progress.style.width = (maxScroll ? scrollTop / maxScroll * 100 : 0) + '%';
      // Highlight only the section under the header; sections without a nav link (e.g. Explore) highlight nothing.
      let current = null;
      sectionLinks.forEach(function (item) {
        const bounds = item.section.getBoundingClientRect();
        if (bounds.top <= 150 && bounds.bottom > 150) current = item;
      });
      sectionLinks.forEach(function (item) { item.link.classList.toggle('is-active', current && item.link === current.link); });
    }

    window.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();
    if (!menuToggle || !nav) return;
    function closeMenu() {
      nav.classList.remove('is-open');
      menuToggle.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
      document.body.classList.remove('menu-open');
    }
    menuToggle.addEventListener('click', function () {
      const open = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', open);
      menuToggle.classList.toggle('is-open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      document.body.classList.toggle('menu-open', open);
    });
    navLinks.concat([...document.querySelectorAll('.nav-sub a')]).forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
    document.addEventListener('click', function (event) {
      if (nav.classList.contains('is-open') && !nav.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        const focusWasInMenu = nav.contains(document.activeElement);
        closeMenu();
        if (focusWasInMenu) menuToggle.focus();
      }
    });
  }

  function initMoreButtons() {
    document.querySelectorAll('.view-more').forEach(function (button) {
      const targetId = button.getAttribute('aria-controls');
      const extra = targetId ? document.getElementById(targetId) : button.previousElementSibling;
      if (!extra) return;
      button.addEventListener('click', function () {
        const expanded = button.getAttribute('aria-expanded') === 'true';
        button.setAttribute('aria-expanded', String(!expanded));
        extra.hidden = expanded;
        button.innerHTML = expanded ? 'View details <span aria-hidden="true">+</span>' : 'Hide details <span aria-hidden="true">−</span>';
      });
    });
  }

  function initCountUps() {
    const counters = [...document.querySelectorAll('.count-up[data-count]')];
    if (!counters.length) return;
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function finish(counter) {
      const target = Number(counter.dataset.count);
      if (!Number.isFinite(target)) return;
      counter.textContent = target.toLocaleString() + (counter.dataset.suffix || '');
      counter.dataset.counted = 'true';
    }

    function animate(counter) {
      if (counter.dataset.counted === 'true') return;
      const target = Number(counter.dataset.count);
      if (!Number.isFinite(target)) return;
      if (reducedMotion || !window.requestAnimationFrame) {
        finish(counter);
        return;
      }
      const start = performance.now();
      const duration = 1300;
      function frame(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.round(target * eased).toLocaleString() + (counter.dataset.suffix || '');
        if (progress < 1) window.requestAnimationFrame(frame); else counter.dataset.counted = 'true';
      }
      window.requestAnimationFrame(frame);
    }

    if (reducedMotion || !('IntersectionObserver' in window)) {
      counters.forEach(animate);
      return;
    }
    const observer = new IntersectionObserver(function (entries, currentObserver) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        animate(entry.target);
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: .5 });
    counters.forEach(function (counter) { observer.observe(counter); });
  }

  // Header dropdowns (Creative ▾). Mouse users get it on hover through CSS; the ▾ button opens it for keyboard and touch.
  // Escape or a click outside closes it.
  function initNavDropdowns() {
    const items = [...document.querySelectorAll('.has-sub')];
    if (!items.length) return;
    function close(item, returnFocus) {
      const toggle = item.querySelector('.nav-sub-toggle');
      item.classList.remove('is-open');
      if (toggle) {
        toggle.setAttribute('aria-expanded', 'false');
        if (returnFocus) toggle.focus();
      }
    }
    items.forEach(function (item) {
      const toggle = item.querySelector('.nav-sub-toggle');
      if (!toggle) return;
      toggle.addEventListener('click', function () {
        const open = !item.classList.contains('is-open');
        items.forEach(function (other) { if (other !== item) close(other, false); });
        item.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
      });
      item.querySelectorAll('.nav-sub a').forEach(function (link) {
        link.addEventListener('click', function () { close(item, false); });
      });
    });
    document.addEventListener('click', function (event) {
      items.forEach(function (item) { if (!item.contains(event.target)) close(item, false); });
    });
    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') return;
      items.forEach(function (item) { if (item.classList.contains('is-open')) close(item, item.contains(document.activeElement)); });
    });
  }

  // Creative page: category tabs (All / Video / Graphic design / 3D) show only the sections marked with that data-cat.
  // "about" sections (the overview) only show under All. #video, #graphic-design and #3d in the URL open that tab.
  function initCategoryTabs() {
    const tabs = Array.prototype.slice.call(document.querySelectorAll('[data-cat-filter]'));
    if (!tabs.length) return;
    const parts = Array.prototype.slice.call(document.querySelectorAll('[data-cat]'));
    const bar = document.querySelector('.cat-bar');
    const header = document.querySelector('.site-header');
    const hashFor = { video: '#video', design: '#graphic-design', '3d': '#3d' };
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function scrollToCategory(category, smooth) {
      const target = document.querySelector('[data-cat="' + (category === 'all' ? 'video' : category) + '"]');
      if (!target) return;
      const offset = (header ? header.offsetHeight : 0) + (bar ? bar.offsetHeight : 0);
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: smooth && !reducedMotion ? 'smooth' : 'instant' });
    }

    function apply(category, scroll) {
      tabs.forEach(function (tab) { tab.setAttribute('aria-pressed', String(tab.dataset.catFilter === category)); });
      parts.forEach(function (part) { part.hidden = category !== 'all' && part.dataset.cat !== category; });
      if (scroll) scrollToCategory(category, true);
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const category = tab.dataset.catFilter;
        apply(category, true);
        const hash = hashFor[category] || '';
        if (window.history && window.history.replaceState) window.history.replaceState(null, '', window.location.pathname + window.location.search + hash);
      });
    });

    function categoryFromHash() {
      return Object.keys(hashFor).find(function (key) { return hashFor[key] === window.location.hash; });
    }
    const fromHash = categoryFromHash();
    if (fromHash) {
      apply(fromHash, false);
      // Arriving from another page: jump to the category once images and fonts have settled the layout.
      if (document.readyState === 'complete') scrollToCategory(fromHash, false);
      else window.addEventListener('load', function () { scrollToCategory(fromHash, false); });
    }
    // A link to creative#video or creative#graphic-design while already on the page (e.g. from the header dropdown).
    window.addEventListener('hashchange', function () {
      const category = categoryFromHash();
      if (category) apply(category, true);
    });
  }

  // Creative page, 3D: the model tabs swap the file in <model-viewer> and show that model's notes.
  function initModelTabs() {
    document.querySelectorAll('[data-models]').forEach(function (box) {
      const viewer = box.querySelector('model-viewer');
      const tabs = Array.prototype.slice.call(box.querySelectorAll('.d3-tab'));
      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          tabs.forEach(function (other) {
            const on = other === tab;
            other.setAttribute('aria-selected', String(on));
            const panel = document.getElementById(other.getAttribute('aria-controls'));
            if (panel) panel.hidden = !on;
          });
          if (viewer && viewer.getAttribute('src') !== tab.dataset.src) viewer.setAttribute('src', tab.dataset.src);
        });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initCategoryTabs();
    initModelTabs();
    initNavDropdowns();
    renderProjectIndex();
    renderGames();
    renderVideoWork();
    renderDesignWork();
    document.querySelectorAll('[data-project-total]').forEach(function (element) { element.textContent = String(shownProjects.filter(isGame).length); });
    initTheme();
    initNavigation();
    initMoreButtons();
    initCountUps();
    const year = document.querySelector('#current-year');
    if (year) year.textContent = new Date().getFullYear();
  });
}());
