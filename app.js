/**
 * Veritas Publishers
 * Consolidated Web Application Logic & Router
 * Integrated from theveritaspublishers.com data
 */

document.addEventListener('DOMContentLoaded', () => {
  // Extract database
  const db = window.WIZ_VERITAS_DB;
  if (!db) {
    console.error("Database window.WIZ_VERITAS_DB not loaded correctly.");
    return;
  }

  // App State
  const state = {
    currentView: 'home',
    theme: localStorage.getItem('theme') || 'dark',
    searchQuery: '',
    selectedCategories: [],
    selectedTypes: [],
    sortBy: 'date',
    submissionStep: 1,
    uploadedFile: null,
    activeItemId: null
  };

  // Selectors
  const htmlEl = document.documentElement;
  const navMenu = document.querySelector('.nav-menu');
  const hamburger = document.querySelector('.hamburger');
  const themeToggle = document.querySelector('.theme-toggle');
  const viewSections = document.querySelectorAll('.view-section');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Initialize App
  initTheme();
  initRouter();
  setupGlobalListeners();
  
  // Renders
  renderJournalView();
  renderBookChapterView();
  renderEditorialBoard();
  renderBrowseFilters();
  renderBrowseArticles();

  /* =========================================
     THEME ENGINE (Light / Dark Transitions)
     ========================================= */
  function initTheme() {
    htmlEl.setAttribute('data-theme', state.theme);
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', state.theme);
    localStorage.setItem('theme', state.theme);
  }

  /* =========================================
     CLIENT-SIDE HASH-BASED ROUTER
     ========================================= */
  function initRouter() {
    window.addEventListener('hashchange', handleRoute);
    handleRoute();
  }

  function handleRoute() {
    const hash = window.location.hash || '#home';
    
    // Check for query parameters (e.g. #article-detail?id=art-001)
    const [viewPath, queryString] = hash.split('?');
    const params = new URLSearchParams(queryString);
    
    let view = viewPath.replace('#', '');
    const validViews = ['home', 'journal', 'book-chapter', 'articles', 'submit', 'about', 'editorial', 'article-detail'];
    
    if (!validViews.includes(view)) {
      view = 'home';
    }
    
    state.currentView = view;
    
    // Mobile navigation closing
    hamburger.classList.remove('active');
    navMenu.classList.remove('mobile-active');

    // Handle special view rendering before display
    if (view === 'article-detail') {
      const itemId = params.get('id');
      if (itemId) {
        state.activeItemId = itemId;
        renderArticleDetail(itemId);
      } else {
        window.location.hash = '#articles';
        return;
      }
    }

    // Toggle view section activation
    viewSections.forEach(section => {
      if (section.id === `${view}-view`) {
        section.classList.add('active');
      } else {
        section.classList.remove('active');
      }
    });

    // Update Nav bar highlights
    navLinks.forEach(link => {
      const linkHash = link.getAttribute('href').split('?')[0];
      if (linkHash === viewPath) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    window.scrollTo(0, 0);
  }

  /* =========================================
     GLOBAL EVENT HANDLERS & LISTENERS
     ========================================= */
  function setupGlobalListeners() {
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });

    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('mobile-active');
    });

    themeToggle.addEventListener('click', toggleTheme);

    document.addEventListener('click', (e) => {
      if (navMenu && !navMenu.contains(e.target) && !hamburger.contains(e.target) && navMenu.classList.contains('mobile-active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('mobile-active');
      }
    });
  }

  /* =========================================
     1. JOURNAL VIEW RENDER
     ========================================= */
  function renderJournalView() {
    // Find featured article
    const featured = db.articles.find(a => a.featured) || db.articles[0];
    const featuredContainer = document.getElementById('featured-article-container');
    
    if (featuredContainer && featured) {
      featuredContainer.innerHTML = `
        <div class="featured-article-card">
          <span class="featured-art-label">Editor's Pick</span>
          <div class="featured-visual-mock">
            <div class="science-visual-pattern"></div>
            <div class="science-visual-nucleus">
              <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" stroke-linecap="round"/>
              </svg>
            </div>
          </div>
          <div class="featured-content">
            <div class="featured-meta">
              <span>${featured.type}</span>
              <span>•</span>
              <span>${featured.volume} • ${featured.issue}</span>
            </div>
            <h3 class="featured-title">${featured.title}</h3>
            <span class="featured-authors">${featured.authors}</span>
            <p class="featured-abstract">${featured.abstract}</p>
            <a href="#article-detail?id=${featured.id}" class="btn-text">
              Read Full Abstract & Article
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
        </div>
      `;
    }

    // Render 3 latest articles
    const latestGrid = document.getElementById('latest-articles-grid');
    if (latestGrid) {
      const nonFeatured = db.articles.filter(a => !a.featured).slice(0, 3);
      latestGrid.innerHTML = '';
      
      nonFeatured.forEach(art => {
        latestGrid.appendChild(createPublicationCard(art));
      });
    }
  }

  // Create unified card helper (for search/archives/previews)
  function createPublicationCard(item) {
    const card = document.createElement('article');
    card.className = 'article-card';
    const isBookChapter = item.id.startsWith('ch-');
    
    card.innerHTML = `
      <div>
        <div class="article-card-header">
          <span class="article-category" style="${isBookChapter ? 'color: var(--accent-gold);' : ''}">${isBookChapter ? 'Book Chapter' : item.category}</span>
          <span class="article-type" style="${isBookChapter ? 'background: var(--accent-teal-light); color: var(--accent-teal);' : ''}">${isBookChapter ? 'Edited Book' : item.type}</span>
        </div>
        <h3 title="${item.title}">${item.title}</h3>
        <p class="article-card-authors">${item.authors}</p>
      </div>
      <div class="article-card-footer">
        <span class="article-doi">${item.doi}</span>
        <a href="#article-detail?id=${item.id}" class="btn-text">
          View Abstract
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </div>
    `;
    return card;
  }

  /* =========================================
     2. BOOK CHAPTER VIEW RENDER
     ========================================= */
  function renderBookChapterView() {
    const topicsGrid = document.getElementById('book-topics-grid');
    const chaptersContainer = document.getElementById('book-chapters-list-container');
    
    if (topicsGrid) {
      topicsGrid.innerHTML = '';
      db.bookProgram.topics.forEach((topic, idx) => {
        const icons = [
          // Computational
          `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`,
          // Formulation
          `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4.5 16.5c-1.5 1.26-2 2.6-2 3.5 0 1 1 2 2 2s2-1 2-2c0-.9-.5-2.24-2-3.5zM19.5 16.5c-1.5 1.26-2 2.6-2 3.5 0 1 1 2 2 2s2-1 2-2c0-.9-.5-2.24-2-3.5zM12 2v10M12 12a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>`,
          // Delivery
          `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 6v6l4 2"/></svg>`,
          // Regulatory
          `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M16 13H8M16 17H8M10 9H9H8"/></svg>`
        ];

        const card = document.createElement('div');
        card.className = 'article-card';
        card.style.padding = '1.75rem';
        card.innerHTML = `
          <div style="width: 44px; height: 44px; border-radius: 50%; background: var(--accent-teal-light); color: var(--accent-teal); display:flex; align-items:center; justify-content:center; margin-bottom:1.25rem;">
            ${icons[idx] || icons[0]}
          </div>
          <h3 style="font-size: 1.15rem; font-family: var(--font-sans); font-weight:700; margin-bottom:0.75rem; color: var(--text-primary);">${topic.title}</h3>
          <p style="font-size: 0.88rem; line-height: 1.5; color: var(--text-secondary);">${topic.desc}</p>
        `;
        topicsGrid.appendChild(card);
      });
    }

    if (chaptersContainer) {
      chaptersContainer.innerHTML = '';
      db.bookProgram.chapters.forEach(ch => {
        const block = document.createElement('div');
        block.className = 'article-card';
        block.style.padding = '2rem';
        block.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
            <span style="font-size: 0.72rem; font-weight: 700; text-transform: uppercase; color: var(--accent-gold); letter-spacing:0.1em;">${ch.chapter}</span>
            <span class="article-type" style="background: var(--accent-teal-light); color: var(--accent-teal);">Book Chapter</span>
          </div>
          <h3 style="font-size:1.3rem; line-height:1.3; font-family: var(--font-serif); margin-bottom: 0.5rem; -webkit-line-clamp: 2;">${ch.title}</h3>
          <div style="font-size:0.9rem; font-weight:500; color: var(--text-primary); margin-bottom:0.75rem;">${ch.authors}</div>
          <p style="font-size:0.9rem; color: var(--text-secondary); line-height:1.6; margin-bottom:1.25rem;">${ch.abstract}</p>
          <div style="display:flex; justify-content:space-between; align-items:center; border-top: 1px solid var(--border-glass); padding-top:1rem;">
            <span style="font-size:0.75rem; font-family:monospace; color:var(--text-muted);">DOI: ${ch.doi} • Pages: ${ch.pages}</span>
            <a href="#article-detail?id=${ch.id}" class="btn-text">
              Read Chapter Abstract
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
        `;
        chaptersContainer.appendChild(block);
      });
    }
  }

  /* =========================================
     3. BROWSE / ARCHIVES & FILTER dashboard
     ========================================= */
  function renderBrowseFilters() {
    const catFilterList = document.getElementById('category-filter-list');
    const typeFilterList = document.getElementById('type-filter-list');
    
    if (!catFilterList || !typeFilterList) return;

    // Get unique categories (consolidated)
    const journalCats = db.articles.map(a => a.category);
    // Let's also classify Book topics if needed
    const categories = [...new Set(journalCats)];

    // Fixed publication types including Book Chapters
    const types = [
      { label: "Research Article", val: "Research Article" },
      { label: "Review Article", val: "Review Article" },
      { label: "Book Chapter", val: "Book Chapter" }
    ];

    // Render Categories
    catFilterList.innerHTML = '';
    categories.forEach(cat => {
      const li = document.createElement('li');
      li.innerHTML = `
        <label class="filter-checkbox-label">
          <input type="checkbox" value="${cat}" data-filter="category">
          <span>${cat}</span>
        </label>
      `;
      catFilterList.appendChild(li);
    });

    // Render Types
    typeFilterList.innerHTML = '';
    types.forEach(t => {
      const li = document.createElement('li');
      li.innerHTML = `
        <label class="filter-checkbox-label">
          <input type="checkbox" value="${t.val}" data-filter="type">
          <span>${t.label}</span>
        </label>
      `;
      typeFilterList.appendChild(li);
    });

    // Listeners
    const searchInput = document.getElementById('article-search-input');
    const sortSelect = document.getElementById('article-sort-select');
    
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value.toLowerCase().trim();
        renderBrowseArticles();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        state.sortBy = e.target.value;
        renderBrowseArticles();
      });
    }

    document.querySelectorAll('[data-filter]').forEach(checkbox => {
      checkbox.addEventListener('change', () => {
        const value = checkbox.value;
        const filterType = checkbox.getAttribute('data-filter');
        
        if (filterType === 'category') {
          if (checkbox.checked) {
            state.selectedCategories.push(value);
          } else {
            state.selectedCategories = state.selectedCategories.filter(c => c !== value);
          }
        } else if (filterType === 'type') {
          if (checkbox.checked) {
            state.selectedTypes.push(value);
          } else {
            state.selectedTypes = state.selectedTypes.filter(t => t !== value);
          }
        }
        renderBrowseArticles();
      });
    });

    // Reset filters action
    const resetBtn = document.getElementById('reset-filters-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        if (sortSelect) sortSelect.value = 'date';
        
        state.searchQuery = '';
        state.selectedCategories = [];
        state.selectedTypes = [];
        state.sortBy = 'date';
        
        document.querySelectorAll('[data-filter]').forEach(cb => cb.checked = false);
        renderBrowseArticles();
      });
    }
  }

  function renderBrowseArticles() {
    const container = document.getElementById('browse-articles-container');
    const resultsCountEl = document.getElementById('results-count');
    if (!container) return;

    // Consolidate both journal articles and book chapters
    const chaptersFormatted = db.bookProgram.chapters.map(ch => ({
      ...ch,
      category: "Molecular Medicine", // Fallback subject area for mapping
      type: "Book Chapter",
      pubDate: "January 15, 2026", // Default date
      downloads: 450,
      citations: 4,
      volume: "Book Volume 1"
    }));

    const consolidated = [...db.articles, ...chaptersFormatted];

    // Filtration
    let filtered = consolidated.filter(item => {
      // Fuzzy Text Search
      const queryMatch = !state.searchQuery || 
        item.title.toLowerCase().includes(state.searchQuery) ||
        item.authors.toLowerCase().includes(state.searchQuery) ||
        item.abstract.toLowerCase().includes(state.searchQuery) ||
        item.category.toLowerCase().includes(state.searchQuery) ||
        item.doi.toLowerCase().includes(state.searchQuery);

      // Category check
      const catMatch = state.selectedCategories.length === 0 || state.selectedCategories.includes(item.category);

      // Type check
      const typeMatch = state.selectedTypes.length === 0 || state.selectedTypes.includes(item.type);

      return queryMatch && catMatch && typeMatch;
    });

    // Sorting
    if (state.sortBy === 'date') {
      filtered.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));
    } else if (state.sortBy === 'citations') {
      filtered.sort((a, b) => b.citations - a.citations);
    } else if (state.sortBy === 'downloads') {
      filtered.sort((a, b) => b.downloads - a.downloads);
    }

    if (resultsCountEl) {
      resultsCountEl.textContent = `${filtered.length} publication${filtered.length === 1 ? '' : 's'} matching your search`;
    }

    // Render results
    container.innerHTML = '';
    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <h3>No publications found</h3>
          <p>Try refining your search keyword or clearing the filters.</p>
        </div>
      `;
      return;
    }

    filtered.forEach(item => {
      container.appendChild(createPublicationCard(item));
    });
  }

  /* =========================================
     4. EDITORIAL BOARD VIEW RENDER
     ========================================= */
  function renderEditorialBoard() {
    const grid = document.getElementById('editors-grid');
    if (!grid) return;

    grid.innerHTML = '';
    db.editorialBoard.forEach(editor => {
      const card = document.createElement('div');
      card.className = 'editor-card';
      card.innerHTML = `
        <div class="editor-avatar-wrapper">
          <div class="editor-avatar-frame">
            <div class="editor-avatar">${editor.initials}</div>
          </div>
          <span class="editor-badge">
            <svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </span>
        </div>
        <div class="editor-info">
          <div class="editor-name">${editor.name}</div>
          <div class="editor-role">${editor.role}</div>
          <div class="editor-affiliation">${editor.affiliation}</div>
          <span class="editor-specialty">${editor.specialty}</span>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  /* =========================================
     5. DYNAMIC PUBLICATION DETAILS & LIGHTBOX
     ========================================= */
  function renderArticleDetail(itemId) {
    let item = db.articles.find(a => a.id === itemId);
    let isBookChapter = false;

    if (!item) {
      item = db.bookProgram.chapters.find(c => c.id === itemId);
      isBookChapter = true;
    }

    const container = document.getElementById('article-detail-view');
    
    if (!container || !item) {
      window.location.hash = '#articles';
      return;
    }

    // Dynamic stats mapping
    const pubType = isBookChapter ? 'Book Chapter' : item.type;
    const pubCategory = isBookChapter ? 'Drug Discovery & Formulation' : item.category;
    const pubVolume = isBookChapter ? 'Advances in Drug Design (2026)' : `${item.volume} • ${item.issue}`;
    const pubDate = isBookChapter ? 'January 15, 2026' : item.pubDate;
    const downloads = isBookChapter ? 450 : item.downloads;
    const citations = isBookChapter ? 4 : item.citations;
    const hasHighlights = !isBookChapter && item.highlights;
    const hasFullText = item.fullText;

    container.innerHTML = `
      <div class="container section-pad">
        <a href="#articles" class="btn-text" style="margin-bottom: 2rem; display: inline-flex; align-items: center;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="transform: rotate(180deg); margin-right: 0.25rem;">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
          Back to Archives
        </a>

        <div class="article-detail-layout">
          <!-- Main Content Pane -->
          <div class="article-body-wrapper">
            <div class="article-header-panel">
              <div class="article-meta-row">
                <span>${pubType}</span>
                <span>•</span>
                <span>${pubCategory}</span>
                <span>•</span>
                <span>${pubVolume}</span>
              </div>
              <h1 class="article-detail-title">${item.title}</h1>
              <div class="article-detail-authors">${item.authors}</div>
              <div class="article-detail-affiliations">
                ${isBookChapter ? `<div>Veritas Publishers Book Chapters Program, Edited Volume.</div>` : 
                  item.authorAffiliations.map((aff, idx) => `<div><sup>${idx + 1}</sup> ${aff}</div>`).join('')}
              </div>
            </div>

            <!-- Key Highlights (if available) -->
            ${hasHighlights ? `
              <div class="article-highlights">
                <span class="highlights-title">Research Highlights</span>
                <ul class="highlights-list">
                  ${item.highlights.map(hl => `<li>${hl}</li>`).join('')}
                </ul>
              </div>
            ` : ''}

            <!-- Abstract -->
            <div class="article-abstract-block">
              <h3 class="article-section-title">Abstract</h3>
              <p style="font-size: 1.05rem; line-height: 1.7; text-align: justify;">${item.abstract}</p>
            </div>

            <!-- Full Text Body -->
            ${hasFullText ? `
              <div class="article-full-text">
                ${item.fullText}
              </div>
            ` : ''}

            <!-- References (if available) -->
            ${!isBookChapter && item.references ? `
              <div class="article-references">
                <h3 class="article-section-title">References</h3>
                <ol class="references-list">
                  ${item.references.map(ref => `<li class="reference-item">${ref}</li>`).join('')}
                </ol>
              </div>
            ` : ''}
          </div>

          <!-- Sidebar Pane -->
          <div class="article-detail-sidebar">
            <div class="sidebar-action-box">
              <button id="btn-print-article" class="btn-primary btn-full-width">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="6 9 6 2 18 2 18 9"/>
                  <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
                  <rect x="6" y="14" width="12" height="8"/>
                </svg>
                Print / Save Publication PDF
              </button>
              <button id="btn-cite-article" class="btn-secondary btn-full-width">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
                Cite Publication
              </button>
            </div>

            <div class="metrics-mini-list">
              <div class="metric-mini-item">
                <span>DOI</span>
                <span>${item.doi}</span>
              </div>
              <div class="metric-mini-item">
                <span>Published</span>
                <span>${pubDate}</span>
              </div>
              <div class="metric-mini-item">
                <span>Views / Downloads</span>
                <span>${downloads}</span>
              </div>
              <div class="metric-mini-item">
                <span>Citations</span>
                <span>${citations}</span>
              </div>
            </div>

            <div>
              <div style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; color: var(--text-muted); margin-bottom: 0.5rem;">CC-BY Open License</div>
              <p style="font-size: 0.8rem; line-height: 1.4; color: var(--text-muted);">
                Distributed under Creative Commons Attribution (CC BY). Anyone may share or adapt the text, provided proper citations and Veritas Publishers index matches are logged.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Premium Lightbox -->
      <div id="figure-lightbox" class="lightbox">
        <div class="lightbox-content">
          <button class="lightbox-close">&times;</button>
          <div class="lightbox-img-frame"></div>
          <p class="lightbox-caption"></p>
        </div>
      </div>
    `;

    // Hook listeners
    setupArticleListeners(item, isBookChapter);
  }

  function setupArticleListeners(item, isBookChapter) {
    const printBtn = document.getElementById('btn-print-article');
    if (printBtn) {
      printBtn.addEventListener('click', () => {
        window.print();
      });
    }

    const citeBtn = document.getElementById('btn-cite-article');
    if (citeBtn) {
      citeBtn.addEventListener('click', () => {
        const citation = isBookChapter 
          ? `${item.authors}. (2026). ${item.title}. In Advances in Drug Design and Formulation, Veritas Publishers, Pages: ${item.pages}, DOI: ${item.doi}`
          : `${item.authors}. (${new Date(item.pubDate).getFullYear()}). ${item.title}. International Journal of Therapeutic Sciences, 2(4), DOI: ${item.doi}`;
        
        navigator.clipboard.writeText(citation).then(() => {
          alert(`Citation copied successfully!\n\n"${citation}"`);
        }).catch(err => {
          alert(`Citation:\n\n${citation}`);
        });
      });
    }

    // Lightbox / Figure Zoom functionality
    const figureContainers = document.querySelectorAll('.figure-box');
    const lightbox = document.getElementById('figure-lightbox');
    
    if (lightbox && figureContainers.length > 0) {
      const closeBtn = lightbox.querySelector('.lightbox-close');
      const frame = lightbox.querySelector('.lightbox-img-frame');
      const caption = lightbox.querySelector('.lightbox-caption');

      figureContainers.forEach(fig => {
        fig.addEventListener('click', () => {
          const innerSvg = fig.querySelector('svg').cloneNode(true);
          frame.innerHTML = '';
          frame.appendChild(innerSvg);

          const parentWrapper = fig.closest('.article-figure-wrapper');
          const capText = parentWrapper.querySelector('.figure-caption').textContent;
          caption.textContent = capText;

          lightbox.classList.add('active');
        });
      });

      closeBtn.addEventListener('click', () => lightbox.classList.remove('active'));
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
          lightbox.classList.remove('active');
        }
      });
    }
  }

  /* =========================================
     6. SUBMIT MANUSCRIPT (Validated Wizard)
     ========================================= */
  const steps = [
    { id: 1, element: document.getElementById('step-panel-1') },
    { id: 2, element: document.getElementById('step-panel-2') },
    { id: 3, element: document.getElementById('step-panel-3') },
    { id: 4, element: document.getElementById('step-panel-4') }
  ];

  const stepNodes = document.querySelectorAll('.step-node');
  const prevBtn = document.getElementById('btn-wizard-prev');
  const nextBtn = document.getElementById('btn-wizard-next');
  
  const dragZone = document.getElementById('drag-drop-zone');
  const fileInput = document.getElementById('manuscript-file-input');
  const filePreview = document.getElementById('file-preview-card');

  if (dragZone && fileInput) {
    ['dragenter', 'dragover'].forEach(eventName => {
      dragZone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dragZone.classList.add('dragover');
      }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
      dragZone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dragZone.classList.remove('dragover');
      }, false);
    });

    dragZone.addEventListener('drop', (e) => {
      const dt = e.dataTransfer;
      const files = dt.files;
      if (files.length > 0) {
        handleUploadedFile(files[0]);
      }
    });

    dragZone.addEventListener('click', () => {
      fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
      if (e.target.files.length > 0) {
        handleUploadedFile(e.target.files[0]);
      }
    });
  }

  function handleUploadedFile(file) {
    const validExtensions = ['pdf', 'doc', 'docx'];
    const ext = file.name.split('.').pop().toLowerCase();
    
    if (!validExtensions.includes(ext)) {
      alert("Invalid file format. Upload PDF, DOC, or DOCX formats only.");
      return;
    }

    state.uploadedFile = file;

    const progressContainer = document.querySelector('.upload-progress-container');
    const progressBarFill = document.querySelector('.upload-progress-fill');
    
    dragZone.style.display = 'none';
    progressContainer.style.display = 'block';
    progressBarFill.style.width = '0%';

    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      progressBarFill.style.width = `${progress}%`;
      
      if (progress >= 100) {
        clearInterval(interval);
        progressContainer.style.display = 'none';
        filePreview.style.display = 'flex';
        
        filePreview.querySelector('.file-preview-name').textContent = file.name;
        filePreview.querySelector('.file-preview-size').textContent = `${(file.size / (1024 * 1024)).toFixed(2)} MB`;
        
        filePreview.querySelector('.file-preview-remove').onclick = (e) => {
          e.stopPropagation();
          state.uploadedFile = null;
          filePreview.style.display = 'none';
          dragZone.style.display = 'flex';
        };
      }
    }, 150);
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      if (state.submissionStep > 1) {
        state.submissionStep -= 1;
        updateWizardState();
      }
    });

    nextBtn.addEventListener('click', () => {
      if (validateWizardStep()) {
        if (state.submissionStep < 4) {
          state.submissionStep += 1;
          updateWizardState();
          
          if (state.submissionStep === 4) {
            generateReceipt();
          }
        }
      }
    });
  }

  function validateWizardStep() {
    if (state.submissionStep === 1) {
      const author = document.getElementById('form-author-name').value.trim();
      const email = document.getElementById('form-author-email').value.trim();
      const inst = document.getElementById('form-author-inst').value.trim();
      
      if (!author || !email || !inst) {
        alert("Please complete all required corresponding fields (*).");
        return false;
      }
      return true;
    } else if (state.submissionStep === 2) {
      const title = document.getElementById('form-art-title').value.trim();
      const abstract = document.getElementById('form-abstract').value.trim();
      
      if (!title || !abstract || abstract.split(/\s+/).length < 20) {
        alert("Title and comprehensive abstract (min 20 words) are strictly required.");
        return false;
      }
      return true;
    } else if (state.submissionStep === 3) {
      if (!state.uploadedFile) {
        alert("Please upload your manuscript file (PDF/DOCX) to proceed with submission.");
        return false;
      }
      return true;
    }
    return true;
  }

  function updateWizardState() {
    steps.forEach(step => {
      if (step.element) {
        if (step.id === state.submissionStep) {
          step.element.classList.add('active');
        } else {
          step.element.classList.remove('active');
        }
      }
    });

    stepNodes.forEach((node, idx) => {
      const stepNum = idx + 1;
      node.classList.remove('active', 'completed');
      
      if (stepNum === state.submissionStep) {
        node.classList.add('active');
      } else if (stepNum < state.submissionStep) {
        node.classList.add('completed');
      }
    });

    if (state.submissionStep === 1) {
      prevBtn.style.display = 'none';
      nextBtn.textContent = 'Continue';
    } else if (state.submissionStep === 2) {
      prevBtn.style.display = 'inline-flex';
      nextBtn.textContent = 'Proceed to File Upload';
    } else if (state.submissionStep === 3) {
      prevBtn.style.display = 'inline-flex';
      nextBtn.textContent = 'Submit Publication';
      nextBtn.style.background = 'linear-gradient(135deg, var(--accent-teal), var(--accent-teal-hover))';
    } else if (state.submissionStep === 4) {
      prevBtn.style.display = 'none';
      nextBtn.style.display = 'none';
    }
  }

  function generateReceipt() {
    const receiptContainer = document.getElementById('receipt-container');
    if (!receiptContainer) return;

    const targetProg = document.getElementById('form-submission-program').value;
    const isBook = targetProg === 'Book Chapter';
    const prefix = isBook ? 'IJTS-BOOK' : 'IJTS';

    const mId = `${prefix}-${Math.floor(100000 + Math.random() * 900000)}`;
    const date = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
    const estReview = new Date(Date.now() + 28 * 24 * 60 * 60 * 1000).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
    const file = state.uploadedFile ? state.uploadedFile.name : 'document.pdf';
    const authName = document.getElementById('form-author-name').value;
    const email = document.getElementById('form-author-email').value;
    const title = document.getElementById('form-art-title').value;

    receiptContainer.innerHTML = `
      <div class="simulated-receipt">
        <div class="simulated-receipt-title">VERITAS PUBLISHERS SUBMISSION RECEIPT</div>
        <div class="receipt-row">
          <span>Target Program:</span>
          <span>${isBook ? 'Edited Book Chapter' : 'IJTS Journal Article'}</span>
        </div>
        <div class="receipt-row">
          <span>Submission ID:</span>
          <strong>${mId}</strong>
        </div>
        <div class="receipt-row">
          <span>Submission Date:</span>
          <span>${date}</span>
        </div>
        <div class="receipt-row">
          <span>Author Metadata:</span>
          <span>${authName} (${email})</span>
        </div>
        <div class="receipt-row">
          <span>Secure Payload:</span>
          <span>${file}</span>
        </div>
        <div class="receipt-row" style="margin-top: 0.5rem; display: block; border-top: 1px solid var(--border-glass); padding-top: 0.5rem;">
          <span style="display:block; font-weight:bold; margin-bottom: 0.2rem;">Title:</span>
          <span style="font-style: italic; color: var(--text-primary); display:block; line-height: 1.3;">"${title}"</span>
        </div>
        <div class="receipt-row receipt-total">
          <span>ESTIMATED REVIEW STAGE:</span>
          <span>${estReview}</span>
        </div>
        <div style="font-size: 0.7rem; text-align: center; color: var(--text-muted); margin-top: 0.75rem; border-top: 1px dashed var(--border-glass); padding-top: 0.5rem;">
          Govt. Registry verified. A transaction receipt email has been sent to the corresponding author.
        </div>
      </div>
    `;

    const portalResetBtn = document.getElementById('btn-portal-reset');
    if (portalResetBtn) {
      portalResetBtn.onclick = () => {
        document.getElementById('form-art-title').value = '';
        document.getElementById('form-author-name').value = '';
        document.getElementById('form-author-email').value = '';
        document.getElementById('form-author-inst').value = '';
        document.getElementById('form-abstract').value = '';
        document.getElementById('form-keywords').value = '';
        
        state.submissionStep = 1;
        state.uploadedFile = null;
        filePreview.style.display = 'none';
        dragZone.style.display = 'flex';
        
        nextBtn.style.display = 'inline-flex';
        nextBtn.style.background = 'linear-gradient(135deg, var(--accent-gold), var(--accent-gold-hover))';
        
        updateWizardState();
        window.location.hash = '#home';
      };
    }
  }
});
