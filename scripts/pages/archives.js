window.PortfolioPages = window.PortfolioPages || {};

window.PortfolioPages["archives"] = ({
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
        const categoryLabels = {
            games: 'The Arena · Games', software: 'The Citadel · Software', web: 'The Workshop · Interactive Works'
        };
        // Interleave categories instead of grouping records into separate shelves.
        const streams = [
            'games', 'software', 'web'
        ].map(category => D.projects.filter(p => p.category === category));
        const mixed = [];
        let more = true;
        while (more) {
            more = false;
            for (const stream of streams) {
                if (stream.length) {
                    mixed.push(stream.shift());
                    more = true;
                }
            }
        }
        const scrolls = mixed.map((p, i) => compactMarkup`<button type="button" class="archive-scroll scroll-age-${[
            'faded', 'umber', 'dark', 'stained', 'pale', 'torn'
        ][i % 6]}" data-scroll-id="${escape(p.id)}" aria-label="Unroll ${escape(p.name)}" style="--scroll-turn:${[
            14, -21, 31, -9, 25, -33, 7, -17, 38, -11, 19, -27
        ][i % 12]}deg;--scroll-size:${[
            1.14, .82, 1.05, .9, 1.31, .76, 1.18, .97, 1.06, .85, 1.23, .91
        ][i % 12]};--scroll-age:${i % 6}">
            <span class="scroll-end" aria-hidden="true">
              <span class="scroll-outer-ring">
              </span>
              <span class="scroll-spiral">
              </span>
              <span class="scroll-pin">
              </span>
            </span>
            <span class="scroll-nameplate">${escape(p.name)}</span>
            </button>`).join('');
        main.innerHTML = realmHeading('ALL PROJECTS', 'The Archives', 'Select a sealed scroll to uncover its project record.') + compactMarkup`<div class="scroll-library scroll-pile-library" id="scrollLibrary">
              <div class="library-cornice">
                <span>✦</span> THE GRAND RECORDS <span>✦</span>
              </div>
              <div class="scroll-pile" aria-label="An unsorted collection of project scrolls">${scrolls}</div>
              <div class="scroll-pile-ledge" aria-hidden="true">
              </div>
              <p class="library-footnote">Each rolled scroll holds a project account. Select one to read it.</p>
            </div>
            <div class="scroll-overlay" id="scrollOverlay" role="dialog" aria-modal="true" aria-labelledby="scrollProjectTitle" hidden>
              <div class="scroll-scrim">
              </div>
              <div class="unfurled-scroll">
                <div class="scroll-top-roller" aria-hidden="true">
                </div>
                <article class="scroll-parchment">
                  <button type="button" class="scroll-back" aria-label="Roll up scroll and return to library">← <span>Return to Library</span>
                  </button>
                  <div class="scroll-record" id="scrollRecord">
                  </div>
                </article>
                <div class="scroll-bottom-roller" aria-hidden="true">
                </div>
              </div>
            </div>`;
        // Scatter mixed scrolls into irregular, overlapping rows rather than a tidy grid.
        const pile = main.querySelector('.scroll-pile');
        const pileButtons = Array.from(pile.querySelectorAll('.archive-scroll'));
        const scatterScrolls = () => {
            const available = Math.max(270, pile.clientWidth - 12);
            const target = available < 530 ? 4 : available < 820 ? 6 : 8;
            let index = 0, y = 9;
            const proportions = [
                1.14, .82, 1.05, .9, 1.31, .76, 1.18, .97, 1.06, .85, 1.23, .91
            ];
            while (index < pileButtons.length) {
                const row = pileButtons.slice(index, index + target);
                const nums = row.map((_, k) => proportions[(index + k) % proportions.length]);
                const sum = nums.reduce((a, b) => a + b, 0);
                const diameter = Math.min(150, (available + 18 * (row.length - 1)) / sum);
                const widths = nums.map(n => n * diameter);
                const gap = Math.max(-17, Math.min(-4, (available - widths.reduce((a, b) => a + b, 0)) / (Math.max(1, row.length - 1))));
                const total = widths.reduce((a, b) => a + b, 0) + gap * (row.length - 1);
                let x = Math.max(2, (available - total) / 2) + (index % 2 ? 8 : 0);
                const maxSize = Math.max(...widths);
                row.forEach((el, k) => {
                    const jitterY = [
                        10, -9, 5, -15, 16, -4, 12, -8, 5
                    ][(index + k) % 9];
                    const jitterX = [
                        -3, 4, -6, 7, 0, 6, -5, 1
                    ][(index + k) % 8];
                    const size = widths[k];
                    el.style.width = size + 'px';
                    el.style.height = size + 'px';
                    el.style.left = Math.max(0, x + jitterX) + 'px';
                    el.style.top = (y + (maxSize - size) * .6 + jitterY) + 'px';
                    el.style.zIndex = String(1 + ((index + k) * 7) % 4);
                    x += size + gap;
                });
                y += maxSize * .81 + 8;
                index += row.length;
            }
            pile.style.height = (y + 45) + 'px';
        };
        scatterScrolls();
        window.addEventListener('resize', scatterScrolls, { passive: true });
        const overlay = main.querySelector('#scrollOverlay');
        const record = main.querySelector('#scrollRecord');
        const library = main.querySelector('#scrollLibrary');
        let lastTrigger = null;
        let closing = false;
        let closeTimer = null;
        // A body-level portal avoids the main content's stacking context clipping the dialog under the site header.
        document.body.appendChild(overlay);
        const positionOverlay = () => { const header = document.querySelector('.realm-masthead'); const bottom = header ? header.getBoundingClientRect().bottom : 0; overlay.style.setProperty('--archive-header-bottom', Math.max(0, Math.round(bottom)) + 'px'); };
        window.addEventListener('resize', positionOverlay, { passive: true });
        window.addEventListener('scroll', positionOverlay, { passive: true });
        positionOverlay();
        const openScroll = button => {
            const p = D.projects.find(p => p.id === button.dataset.scrollId);
            if (!p)
                return;
            lastTrigger = button;
            closing = false;
            window.clearTimeout(closeTimer);
            positionOverlay();
            overlay.classList.remove('is-rolling', 'is-unrolling');
            const section = {
                games: 'games.html', software: 'software.html', web: 'web.html'
            }[p.category] || 'archives.html';
            const link = `<a class="scroll-visit" href="${section}?project=${encodeURIComponent(p.id)}">Explore ${escape(p.name)} in ${escape(categoryLabels[p.category] || 'Portfolio')} →</a>`;
            record.innerHTML = compactMarkup`<div class="scroll-insignia" aria-hidden="true">✦ ⟡ ✦</div>
            <span class="scroll-kind">${escape(categoryLabels[p.category] || 'Project Record')}</span>
            <h2 id="scrollProjectTitle">${escape(p.name)}</h2>
            <div class="scroll-divider" aria-hidden="true">❧</div>
            <p class="scroll-summary">${escape(p.summary || '')}</p>${p.role ? compactMarkup`<section class="scroll-detail">
              <h3>My Role</h3>
              <p>${escape(p.role)}</p>
            </section>` : ''}${p.challenge ? compactMarkup`<section class="scroll-detail">
              <h3>The Challenge</h3>
              <p>${escape(p.challenge)}</p>
            </section>` : ''}${p.approach ? compactMarkup`<section class="scroll-detail">
              <h3>Approach</h3>
              <p>${escape(p.approach)}</p>
            </section>` : ''}${p.outcome ? compactMarkup`<section class="scroll-detail">
              <h3>Outcome</h3>
              <p>${escape(p.outcome)}</p>
            </section>` : ''}${p.note ? compactMarkup`<section class="scroll-detail">
              <h3>Additional Notes</h3>
              <p>${escape(p.note)}</p>
            </section>` : ''}<div class="scroll-record-footer">${link}</div>`;
            overlay.hidden = false;
            document.body.classList.add('scroll-is-open');
            library.setAttribute('inert', '');
            overlay.querySelector('.scroll-parchment').scrollTop = 0;
            requestAnimationFrame(() => { overlay.classList.add('is-unrolling'); overlay.querySelector('.scroll-back').focus({ preventScroll: true }); });
        };
        const closeScroll = () => { if (overlay.hidden || closing)
            return; closing = true; overlay.classList.remove('is-unrolling'); overlay.classList.add('is-rolling'); const finish = () => { overlay.hidden = true; overlay.classList.remove('is-rolling'); document.body.classList.remove('scroll-is-open'); library.removeAttribute('inert'); lastTrigger?.focus({ preventScroll: true }); closing = false; }; closeTimer = window.setTimeout(finish, 290); };
        main.querySelectorAll('.archive-scroll').forEach(b => b.addEventListener('click', () => openScroll(b)));
        overlay.querySelector('.scroll-back').addEventListener('click', closeScroll);
        overlay.querySelector('.scroll-scrim').addEventListener('click', closeScroll);
        document.addEventListener('keydown', event => { if (event.key === 'Escape' && !overlay.hidden) {
            event.preventDefault();
            closeScroll();
        } });
};
