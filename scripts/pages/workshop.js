window.PortfolioPages = window.PortfolioPages || {};

window.PortfolioPages["web"] = ({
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
}) => {
        const c = cats[kind], items = D.projects.filter(p => p.category === 'web'), models = items.filter(p => p.model || p.webgl || p.website);
        const requestedProject = new URLSearchParams(location.search).get('project');
        const first = models.find(p => p.id === requestedProject) || models.find(p => p.id === 'head-bust') || models[0];
        if (first?.model)
            ensureModelViewer();
        const selectorButtons = models.map((p, i) => compactMarkup`<button class="clockwork-choice" type="button" data-index="${i}" aria-label="Select ${escape(p.name)}: ${escape(workshopPurpose(p))}" title="${escape(workshopPurpose(p))}" aria-pressed="${p === first}">
            <span class="clockwork-choice-icon" aria-hidden="true">${p.website ? '✦' : p.webgl ? '✧' : '◇'}</span>
            <span class="clockwork-choice-name">${escape(p.name)}</span>
            </button>`).join('');
        main.innerHTML = realmHeading("WEB & INTERACTIVE", "The Workshop", "Explore websites, 3D work, and interactive experiences.") + (first ? compactMarkup`<section class="workshop-clockwork" aria-label="Clockwork gallery of interactive exhibits">
              <div class="clockwork-machine">
                <div class="clockwork-machine-heading">
                  <span class="eyebrow">THE CLOCKWORK EXHIBITION</span>
                  <p>Turn the mechanism to bring an exhibit into focus</p>
                </div>
                <div class="clockwork-rotor" aria-label="Rotating exhibit dial">
                  <div class="silver-main-gear" aria-hidden="true">
                    <div class="silver-gear-inset">
                    </div>
                  </div>
                  <div class="clockwork-ring" aria-hidden="true">
                  </div>
                  <div class="clockwork-nodes">${selectorButtons}</div>
                  <div class="clockwork-center" aria-hidden="true">
                    <span class="clockwork-center-star">⚙</span>
                    <span>THE WORKSHOP</span>
                  </div>
                </div>
                <div class="clockwork-navigation">
                  <button class="clockwork-step" type="button" id="clockworkPrevious" aria-label="Previous exhibit">‹ <span>Previous</span>
                  </button>
                  <div class="clockwork-indicator" aria-live="polite">
                  </div>
                  <button class="clockwork-step" type="button" id="clockworkNext" aria-label="Next exhibit">
                    <span>Next</span> ›</button>
                </div>
                <div class="clockwork-filters" role="group" aria-label="Filter exhibits">
                  <button type="button" data-filter="all" aria-pressed="true">All exhibits</button>
                  <button type="button" data-filter="model" aria-pressed="false">3D Models</button>
                  <button type="button" data-filter="webgl" aria-pressed="false">WebGL</button>
                  <button type="button" data-filter="website" aria-pressed="false">Websites</button>
                </div>
              </div>
              <div class="clockwork-grand-stage" id="workshopFeatured">${workshopFeature(first)}</div>
            </section>` : '') + cards(items.filter(p => !p.model && !p.webgl && !p.website));
        const area = main.querySelector('#workshopFeatured'), choices = [...main.querySelectorAll('.clockwork-choice')], dial = main.querySelector('.clockwork-rotor'), indicator = main.querySelector('.clockwork-indicator');
        let current = Math.max(0, models.indexOf(first)), filter = 'all';
        const eligible = () => models.map((p, i) => i).filter(i => filter === 'all' || (filter === 'website' ? !!models[i].website : filter === 'webgl' ? !!models[i].webgl : !!models[i].model));
        const redraw = () => {
            const available = eligible();
            const ordinal = available.indexOf(current);
            indicator.textContent = `${ordinal + 1} / ${available.length} · ${models[current].name}`;
            choices.forEach((b, i) => {
                const pos = available.indexOf(i);
                b.hidden = pos < 0;
                b.setAttribute('aria-pressed', String(i === current));
                if (pos >= 0) {
                    const n = available.length;
                    const angle = 2 * Math.PI * ((pos - ordinal + n) % n) / n;
                    b.style.setProperty('--clock-x', Math.sin(angle).toFixed(5));
                    b.style.setProperty('--clock-y', (-Math.cos(angle)).toFixed(5));
                    b.style.setProperty('--clock-depth', Math.cos(angle).toFixed(5));
                    const radius = dial.clientWidth < 570 ? Math.min(150, dial.clientWidth * .325) : Math.min(233, dial.clientWidth * .375);
                    b.style.setProperty('--clock-tx', Math.round(Math.sin(angle) * radius) + 'px');
                    b.style.setProperty('--clock-ty', Math.round(-Math.cos(angle) * radius) + 'px');
                    b.style.zIndex = String(Math.round(10 + 10 * Math.cos(angle)));
                }
            });
            dial.style.setProperty('--gear-angle', (-360 * ordinal / Math.max(1, available.length)) + 'deg');
        };
        let workshopScrollTimer;
        const scrollToWorkshopViewer = () => {
            const heading = area.querySelector('.workshop-stage-heading') || area;
            const masthead = document.querySelector('.realm-masthead');
            const offset = (masthead?.getBoundingClientRect().height || 0) + 16;
            const top = window.scrollY + heading.getBoundingClientRect().top - offset;
            window.scrollTo({
                top: Math.max(0, top), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
            });
        };
        const select = i => {
            clearTimeout(workshopScrollTimer);
            if (i !== current) {
                current = i;
                if (models[i].model)
                    ensureModelViewer();
                area.innerHTML = workshopFeature(models[i]);
                wireAnimationControls(area);
                wireWorkshopFullscreen(area);
                wireWebsiteHighlights(area, models[i]);
                redraw();
            }
            // The selected exhibit reaches the front of the clockwork dial first.
            // Only then do we move the visitor to the presentation below it.
            const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            workshopScrollTimer = setTimeout(scrollToWorkshopViewer, reduced ? 0 : 900);
        };
        choices.forEach((b, i) => b.addEventListener('click', () => select(i)));
        const step = delta => { const e = eligible(), n = e.indexOf(current); select(e[(n + delta + e.length) % e.length]); };
        main.querySelector('#clockworkPrevious').addEventListener('click', () => step(-1));
        main.querySelector('#clockworkNext').addEventListener('click', () => step(1));
        main.querySelectorAll('.clockwork-filters button').forEach(b => b.addEventListener('click', () => { filter = b.dataset.filter; main.querySelectorAll('.clockwork-filters button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); const e = eligible(); if (!e.includes(current))
            select(e[0]);
        else
            redraw(); }));
        main.querySelector('.clockwork-machine').addEventListener('keydown', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault();
            step(e.key === 'ArrowLeft' ? -1 : 1);
        } });
        wireAnimationControls(area);
        wireWorkshopFullscreen(area);
        wireWebsiteHighlights(area, first);
        redraw();
        window.addEventListener('resize', redraw);
        if (requestedProject && models.some(p => p.id === requestedProject))
            requestAnimationFrame(() => scrollToWorkshopViewer());
};
