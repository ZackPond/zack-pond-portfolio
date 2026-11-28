(() => {
    // Keep formatted HTML templates byte-equivalent to their original markup.
    const compactMarkup = (parts, ...values) => parts.reduce(
        (html, part, index) => html + part.replace(/\n +/g, "")
            + (index < values.length ? String(values[index]) : ""),
        ""
    );

    const D = window.PORTFOLIO;
    const cats = {
        games: [
            'The Arena', 'Game Design & Development', 'Gameplay mechanics, environmental systems, simulations, prototypes, and analog game design.'
        ], software: [
            'The Citadel', 'Software & Systems', 'Purpose-built applications, creator tools, workflow systems, and practical engineering.'
        ], web: [
            "The Enchanter’s Workshop", '', 'Interactive websites, experimental frontend experiences, and interface systems.'
        ]
    };
    const escape = s => String(s || '').replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
    const ensureModelViewer = () => { if (window.__mvLoaded)
        return; window.__mvLoaded = true; const s = document.createElement('script'); s.type = 'module'; s.src = 'https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js'; document.head.appendChild(s); };
    // Each model selects its own visitor-invisible presentation settings.
    const MODEL_VIEW_PRESETS = Object.freeze({
        object: {
            exposure: 0.55, shadowIntensity: 1.6, environmentImage: 'neutral', autoRotate: true, rotationPerSecond: '18deg'
        },
        material: {
            exposure: 1.0, shadowIntensity: 0.9, environmentImage: 'neutral', autoRotate: true, rotationPerSecond: '18deg'
        }
    });
    const modelViewerAttrs = p => { const mode = p.viewingMode === 'material' ? 'material' : 'object'; const preset = {
        ...MODEL_VIEW_PRESETS[mode], ...(p.viewerSettings || {})
    }; const exposure = Math.max(0, Math.min(2, Number(preset.exposure) || 0)); const shadow = Math.max(0, Math.min(2, Number(preset.shadowIntensity) || 0)); return `data-viewing-mode=\"${mode}\" exposure=\"${exposure}\" shadow-intensity=\"${shadow}\" environment-image=\"neutral\" ${preset.autoRotate ? 'auto-rotate' : ''} rotation-per-second=\"${escape(preset.rotationPerSecond)}\"`; };
    const modelAnimationAttrs = p => p.animation ? ` animation-name="${escape(p.animation.clip || '')}" data-animation-speed="${Math.max(0.1, Math.min(2, Number(p.animation.timeScale) || 1))}" ${p.animation.autoplay ? 'autoplay' : ''} ${p.animation.loop ? 'loop' : ''}` : '';
    const modelAnimationControl = p => p.animation ? compactMarkup`<div class="workshop-animation-controls"><button type="button" class="workshop-play-toggle" aria-label="${p.animation.autoplay ? 'Pause' : 'Play'} ${escape(p.name)} animation" aria-pressed="${p.animation.autoplay ? 'true' : 'false'}">${p.animation.autoplay ? '❚❚ Pause animation' : '▶ Play animation'}</button>
            </div>` : '';
    const wireAnimationControls = root => { if (!root)
        return; root.querySelectorAll('model-viewer').forEach(viewer => { const control = viewer.closest('.model-stage, .detail-art')?.querySelector('.workshop-play-toggle'); if (!control)
        return; const setPlaying = on => { if (on) {
        viewer.play({ repetitions: Infinity });
        control.textContent = '❚❚ Pause animation';
    }
    else {
        viewer.pause();
        control.textContent = '▶ Play animation';
    } control.setAttribute('aria-pressed', String(on)); control.setAttribute('aria-label', (on ? 'Pause' : 'Play') + ' animation'); }; control.addEventListener('click', () => setPlaying(control.getAttribute('aria-pressed') !== 'true')); viewer.addEventListener('load', () => { viewer.timeScale = Number(viewer.dataset.animationSpeed) || 1; const autoplay = viewer.hasAttribute('autoplay'); if (autoplay)
        setPlaying(true);
    else
        setPlaying(false); }); }); };
    const workshopPurpose = p => ({
        'head-bust': 'CHARACTER SCULPTING & FORM STUDY',
        'panda': 'CHARACTER MODELING STUDY',
        'loki-voli': 'CHARACTER MODELING & MATERIAL STUDY',
        'ball-into-castle': '3D ANIMATION & PHYSICS STUDY',
        'blender-robot': 'HARD-SURFACE MODELING STUDY',
        'moon-jellyfish-webgl': 'PROCEDURAL ANIMATION & SHADER STUDY',
        'solar-system-lighting-webgl': 'REAL-TIME LIGHTING & SHADER STUDY',
        'lives-rediscovered': 'INTERACTIVE EXPERIENCE MAP',
        'decked-out-home': 'THREE-PAGE CAPSTONE WEBSITE',
        'decked-out-project': 'WEBSITE CONTENT & LAYOUT DESIGN',
        'decked-out-timeline': 'WEBSITE TIMELINE DESIGN'
    })[p.id] || (p.website ? 'WEBSITE DESIGN SHOWCASE' : p.webgl ? 'WEBGL GRAPHICS STUDY' : '3D MODELING STUDY');
    const webglFeature = p => compactMarkup`<section class="model-feature webgl-feature">
              <div class="model-feature-copy">
                <span class="eyebrow">${escape(workshopPurpose(p))}</span>
                <h2>${escape(p.name)}</h2>
                <p>${escape(p.summary)}</p>
                <div class="chips">${(p.tools || []).map(t => `<span>${escape(t)}</span>`).join('')}</div>
                <div class="model-feature-actions"><a class="cta" href="project.html?id=${encodeURIComponent(p.id)}">Inspect full details ↗</a>
              </div>
            </div>
            <div class="model-stage webgl-stage">
              <div class="webgl-player-shell"><iframe class="workshop-webgl-frame" title="${escape(p.name)} interactive WebGL experience" src="${escape(p.webgl)}" loading="lazy" allow="fullscreen" allowfullscreen>
              </iframe>
            </div>
            <div class="workshop-webgl-actions">
              <button type="button" class="workshop-fullscreen-button">⛶ Enter fullscreen experience</button><a href="${escape(p.webgl)}" target="_blank" rel="noopener noreferrer">Open in new tab ↗</a>
            </div>
            <div class="model-stage-note">${escape(p.webglNote || "Click inside to use arrow keys to orbit / tilt · W / S to zoom · R to reset · Use the on-screen palette and lighting controls")}</div>
            </div>
            </section>`;
    const websiteFeature = p => {
        const deck = !!p.deckedSection;
        const deoPages = [
            {
                label: 'Homepage', url: 'https://sce.nau.edu/capstone/projects/CS/2026/DeckedOut_F25/'
            }, {
                label: 'Project', url: 'https://sce.nau.edu/capstone/projects/CS/2026/DeckedOut_F25/project.html'
            }, {
                label: 'Timeline', url: 'https://sce.nau.edu/capstone/projects/CS/2026/DeckedOut_F25/timeline.html'
            }
        ];
        const window = deck ? compactMarkup`<div class="decked-real-site-crop" aria-label="Fixed preview of the selected original DeckedOut website section"><iframe class="decked-real-site-frame" tabindex="-1" src="${escape(p.website)}" title="Original website page: ${escape(p.name)}" loading="lazy" allow="fullscreen" allowfullscreen>
            </iframe>
            </div>` : compactMarkup`<div class="education-full-map">
              <iframe title="Complete original Lives Rediscovered interactive education map" src="assets/lives-rediscovered/education-showcase.html" loading="lazy" allowfullscreen>
              </iframe>
            </div>`;
        const details = deck ? compactMarkup`<div class="website-highlight-details">
              <span class="eyebrow">ORIGINAL WEBSITE · THREE-PAGE EXHIBIT</span>
              <h3>${escape(p.name)}</h3>
              <p>A fixed, non-scrollable view of this original website section. Open the full page to explore it.</p>
            </div>` : compactMarkup`<div class="website-highlight-details">
              <span class="eyebrow">ORIGINAL INTERACTIVE WEBSITE FEATURE</span>
              <h3>Complete Education Journey</h3>
              <p>The full illustrated education map, including its paths, footsteps, and milestone cards.</p>
            </div>`;
        return compactMarkup`<section class="model-feature website-feature website-highlights">
              <div class="model-feature-copy">
                <span class="eyebrow">${escape(workshopPurpose(p))}</span>
                <h2>${escape(p.name)}</h2>
                <p>${escape(p.summary)}</p>
                <div class="chips">${(p.tools || []).map(t => `<span>${escape(t)}</span>`).join('')}</div>
                <div class="model-feature-actions"><a class="cta" href="project.html?id=${encodeURIComponent(p.id)}">Inspect full details ↗</a>
              </div>
            </div>
            <div class="model-stage website-stage">${deck ? `<nav class="deo-page-nav" aria-label="DeO website pages">${deoPages.map((page, i) => `<button type="button" class="deo-page-button" data-deo-page="${i}" aria-pressed="${i === 0}">${page.label}</button>`).join('')}</nav>` : ''}<div class="website-highlight-window">
                <div class="website-browser-bar">
                  <span class="website-browser-dot">
                  </span>
                  <span class="website-browser-dot">
                  </span>
                  <span class="website-browser-dot">
                  </span>
                  <span class="website-browser-address">${deck ? escape(p.name).toUpperCase() : 'EXPERIENCE MAP · INTERACTIVE WEBSITE'}</span>
                </div>${window}${details}</div>
              <div class="workshop-webgl-actions"><a href="${escape(p.website)}" target="_blank" rel="noopener noreferrer">${deck ? 'Open this full page ↗' : 'Explore complete website ↗'}</a>${deck ? `<a href="https://sce.nau.edu/capstone/projects/CS/2026/DeckedOut_F25/" target="_blank" rel="noopener noreferrer">DeckedOut website home ↗</a>` : ''}</div>
            <div class="model-stage-note">${deck ? 'Choose Homepage, Project or Timeline above to switch pages. Scrolling inside the preview is disabled. Use the full-page link to explore. If NAU disallows embedding, use that link instead.' : 'Original education-map animation and interaction from the supplied website.'}</div>
            </div>
            </section>`;
    };
    const wireWebsiteHighlights = root => {
        if (!root)
            return;
        const buttons = [...root.querySelectorAll('[data-deo-page]')];
        if (!buttons.length)
            return;
        const frame = root.querySelector('.decked-real-site-frame');
        const fullLink = root.querySelector('.website-stage .workshop-webgl-actions a');
        const address = root.querySelector('.website-browser-address');
        const pageTitle = root.querySelector('.website-highlight-details h3');
        const pages = [
            ['Homepage', 'https://sce.nau.edu/capstone/projects/CS/2026/DeckedOut_F25/'], ['Project', 'https://sce.nau.edu/capstone/projects/CS/2026/DeckedOut_F25/project.html'], ['Timeline', 'https://sce.nau.edu/capstone/projects/CS/2026/DeckedOut_F25/timeline.html']
        ];
        buttons.forEach(button => button.addEventListener('click', () => {
            const index = Number(button.dataset.deoPage);
            const [label, url] = pages[index];
            frame.src = url;
            frame.title = 'DeO — ' + label;
            fullLink.href = url;
            address.textContent = 'DeO — ' + label.toUpperCase();
            pageTitle.textContent = 'DeO — ' + label;
            buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
        }));
    };
    const workshopFeature = p => compactMarkup`<div class="workshop-stage-heading">
              <span class="workshop-stage-kind">${escape(workshopPurpose(p))}</span>
              <h2 class="workshop-stage-name">${escape(p.name)}</h2>
            </div>${p.website ? websiteFeature(p) : p.webgl ? webglFeature(p) : modelFeature(p)}`;
    const wireWorkshopFullscreen = root => { const button = root?.querySelector('.workshop-fullscreen-button'); if (!button)
        return; const frame = root.querySelector('.workshop-webgl-frame'); const shell = root.querySelector('.webgl-player-shell'); if (!frame || !shell)
        return; button.addEventListener('click', () => { if (document.fullscreenElement) {
        document.exitFullscreen?.();
        return;
    } if (frame.requestFullscreen) {
        frame.requestFullscreen().catch(() => shell.requestFullscreen?.().catch(() => { }));
    }
    else
        shell.requestFullscreen?.().catch(() => { }); }); const update = () => { button.textContent = document.fullscreenElement ? '⛶ Exit fullscreen' : '⛶ Enter fullscreen experience'; }; document.addEventListener('fullscreenchange', update, { signal: window.__workshopFullscreenAbort?.signal }); };
    const modelFeature = p => compactMarkup`<section class="model-feature">
              <div class="model-feature-copy">
                <span class="eyebrow">${escape(workshopPurpose(p))}</span>
                <h2>${escape(p.name)}</h2>
                <p>${escape(p.summary)}</p>
                <div class="chips">${(p.tools || []).map(t => `<span>${escape(t)}</span>`).join('')}</div>
                <div class="model-feature-actions"><a class="cta" href="project.html?id=${encodeURIComponent(p.id)}">Inspect full details ↗</a>
              </div>
            </div>
            <div class="model-stage"><model-viewer loading="lazy" src="${escape(p.model)}" alt="Interactive 3D model of ${escape(p.name)}" camera-controls touch-action="pan-y" ${modelViewerAttrs(p)}${modelAnimationAttrs(p)} interaction-prompt="auto" ar-status="not-presenting">
            </model-viewer>${modelAnimationControl(p)}<div class="model-stage-note">Drag to rotate · Scroll / pinch to zoom · Double-click to reset view</div>
            </div>
            </section>`;
    const paths = [
        ['index.html', 'Home'], ['software.html', 'Citadel'], ['games.html', 'Arena'], ['web.html', 'Workshop'], ['archives.html', 'Archives'], ['about.html', 'The Architect'], ['contact.html', 'Contact']
    ];
    let kind = location.pathname.split('/').pop().replace('.html', '') || 'archives';
    let nav = ``;
    document.body.innerHTML = compactMarkup`<div class="inner realm-interior">
              <a href="#main" class="skip">Skip navigation</a>
              <header class="realm-masthead">
                <a aria-label="Zack Pond home" class="crisp-brand" href="index.html">
                  <img alt="Zack Pond luminous panda crest" src="assets/official-crest-v27-vivid.png"/>
                  <span>
                    <strong>ZACK POND</strong>
                    <small>GAMES · INTERACTIVE MEDIA · SOFTWARE</small>
                  </span>
                </a>
                <nav aria-label="Main navigation" class="crisp-nav">
                  <a aria-current="page" href="index.html">
                    <img alt="" class="nav-emblem" src="assets/herald-home.svg"/>
                    <span>Home</span>
                  </a>
                  <a href="software.html">
                    <img alt="" class="nav-emblem" src="assets/herald-citadel.svg"/>
                    <span>Citadel</span>
                    <small>Software</small>
                  </a>
                  <a href="games.html">
                    <img alt="" class="nav-emblem" src="assets/herald-arena.svg"/>
                    <span>Arena</span>
                    <small>Games</small>
                  </a>
                  <a href="web.html">
                    <img alt="" class="nav-emblem" src="assets/herald-workshop.svg"/>
                    <span>Workshop</span>
                  </a>
                  <a href="archives.html">
                    <img alt="" class="nav-emblem" src="assets/herald-archives.svg"/>
                    <span>Archives</span>
                    <small>All Projects</small>
                  </a>
                  <a href="about.html">
                    <img alt="" class="nav-emblem" src="assets/herald-architect.svg"/>
                    <span>The Architect</span>
                    <small>About Zack</small>
                  </a>
                  <a href="contact.html">
                    <img alt="" class="nav-emblem" src="assets/herald-gateway.svg"/>
                    <span>The Gateway</span>
                    <small>Contact</small>
                  </a>
                </nav>
                <button type="button" class="realm-menu-button" aria-expanded="false" aria-controls="interiorMenu">☰ Menu</button>
              </header>
              <nav aria-label="Mobile navigation" class="realm-mobile-menu" id="interiorMenu" hidden>${paths.map(([u, t]) => `<a href="${u}">${t}</a>`).join('')}</nav>
              <main id="main" tabindex="-1">
              </main>
            </div>`;
    document.querySelectorAll('.realm-masthead .crisp-nav a').forEach(a => { if (a.getAttribute('href') === kind + '.html')
        a.setAttribute('aria-current', 'page');
    else
        a.removeAttribute('aria-current'); });
    const main = document.querySelector('main');
    const heading = (ey, title, descr) => compactMarkup`<section class="page-intro">
              <span class="eyebrow">${escape(ey)}</span>${title ? `<h1>${escape(title)}</h1>` : ''}<p>${escape(descr)}</p>
            </section>
            <div class="silver-rule">
            </div>`;
    const realmHeading = (section, realm, description) => compactMarkup`<section class="realm-unified-intro">
              <span class="realm-section-name">${escape(section)}</span>
              <h1>${escape(realm)}</h1>
              <p>${escape(description)}</p>
            </section>`;
    const regionArt = {
        archives: 'archives', games: 'arena', software: 'citadel', web: 'workshop', projects: 'archives', about: 'hall', contact: 'observatory', project: 'realm'
    };
    const regionPanel = (k) => compactMarkup`<div class="destination-scene destination-${regionArt[k] || 'realm'}" aria-hidden="true">
            <img src="assets/home-art.png" alt="">
            <span class="destination-sigil"><img src="assets/icon-${regionArt[k] || 'realm'}.svg" alt="">
            </span>
            <span class="destination-runes">✦ &nbsp; THE REALM OF CREATION &nbsp; ✦</span>
            </div>`;
    const addRegion = (k) => { const area = regionArt[k] || 'realm'; const env = area === 'realm' ? 'observatory' : area; document.querySelector('.realm-interior').classList.add('environment-page', 'environment-' + env); document.body.classList.add('site-environment-' + env); };
    const projectIllustration = p => ({
        "decked-out-home": "site",
        "lives-rediscovered": "site",
        "solar-system-lighting-webgl": "visual",
        "moon-jellyfish-webgl": "jellyfish",
        "head-bust": "visual"
    }[p.id] || p.id);
    const card = p => compactMarkup`<article class="project-card"><img src="assets/${encodeURIComponent(projectIllustration(p))}.svg" alt="Concept illustration for ${escape(p.name)}, not a gameplay screenshot" loading="lazy">
              <div class="copy">
                <span class="tag">${escape(p.tag)}</span>
                <h3>${escape(p.name)}</h3>
                <p>${escape(p.summary)}</p><a href="project.html?id=${encodeURIComponent(p.id)}">Inspect project ↗</a>
            </div>
            </article>`;
    const cards = arr => `<div class="project-grid">${arr.map(card).join('')}</div>`;
    // Dispatch to the page handler loaded by the HTML entry point.
    const renderPage = window.PortfolioPages?.[kind] || window.PortfolioPages?.projects;
    if (renderPage && renderPage({
        compactMarkup,
        D,
        cats,
        escape,
        ensureModelViewer,
        MODEL_VIEW_PRESETS,
        modelViewerAttrs,
        modelAnimationAttrs,
        modelAnimationControl,
        wireAnimationControls,
        workshopPurpose,
        webglFeature,
        websiteFeature,
        wireWebsiteHighlights,
        workshopFeature,
        wireWorkshopFullscreen,
        modelFeature,
        paths,
        kind,
        nav,
        main,
        heading,
        realmHeading,
        regionArt,
        regionPanel,
        addRegion,
        card,
        cards,
    }) === false) {
        return;
    }
    if (kind === 'project') {
        wireAnimationControls(main);
        wireWorkshopFullscreen(main);
    }
    addRegion(kind);
    const mobileButton = document.querySelector('.realm-menu-button'), mobileMenu = document.querySelector('#interiorMenu');
    mobileButton?.addEventListener('click', () => { const open = mobileButton.getAttribute('aria-expanded') === 'true'; mobileButton.setAttribute('aria-expanded', String(!open)); mobileMenu.hidden = open; });
    mobileMenu?.querySelectorAll('a').forEach(a => {
        if (a.getAttribute('href') === kind + '.html') a.setAttribute('aria-current', 'page');
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && mobileButton?.getAttribute('aria-expanded') === 'true') {
            mobileButton.setAttribute('aria-expanded', 'false');
            mobileMenu.hidden = true;
            mobileButton.focus();
        }
    });
    const allCards = Array.from(document.querySelectorAll('.project-card'));
    allCards.forEach((el, i) => { el.style.setProperty('--entry-delay', Math.min(i, 10) * 45 + 'ms'); el.setAttribute('tabindex', '0'); el.setAttribute('role', 'link'); el.setAttribute('aria-label', 'Inspect ' + (el.querySelector('h3')?.textContent || 'project')); el.addEventListener('click', e => { if (!e.target.closest('a'))
        location.href = el.querySelector('a').href; }); el.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === el)
        location.href = el.querySelector('a').href; }); });
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const ob = new IntersectionObserver(entries => entries.forEach(x => { if (x.isIntersecting) {
            x.target.classList.add('revealed');
            ob.unobserve(x.target);
        } }), { threshold: .08 });
        document.querySelectorAll('.project-card,.detail-block,.plain-panel').forEach(el => ob.observe(el));
    }
    else
        document.querySelectorAll('.project-card,.detail-block,.plain-panel').forEach(el => el.classList.add('revealed'));
})();
