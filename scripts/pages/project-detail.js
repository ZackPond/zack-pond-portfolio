window.PortfolioPages = window.PortfolioPages || {};

window.PortfolioPages["project"] = ({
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
        let id = new URLSearchParams(location.search).get('id');
        let p = D.projects.find(p => p.id === id);
        if (!p) {
            main.innerHTML = heading('The Archives', 'Project not found', 'This entry may have moved.') + '<a class="cta" href="archives.html">All projects</a>';
            return;
        }
        let region = {
            games: 'games.html', software: 'software.html', web: 'web.html'
        }[p.category];
        regionArt.project = {
            games: 'arena', software: 'citadel', web: 'workshop'
        }[p.category] || 'realm';
        if (p.model)
            ensureModelViewer();
        main.innerHTML = compactMarkup`<section class="project-detail">
              <div>
                <div class="detail-art">${p.website ? compactMarkup`<div class="webgl-player-shell website-frame-shell"><iframe class="workshop-webgl-frame workshop-website-frame" title="${escape(p.name)} website" src="${escape(p.website)}" allow="fullscreen" allowfullscreen loading="lazy">
            </iframe>
            </div>
            <div class="workshop-webgl-actions">
              <button type="button" class="workshop-fullscreen-button">⛶ View fullscreen</button><a href="${escape(p.website)}" target="_blank" rel="noopener noreferrer">Open full website ↗</a>
            </div>` : p.webgl ? compactMarkup`<div class="webgl-player-shell"><iframe class="workshop-webgl-frame" title="${escape(p.name)} interactive WebGL experience" src="${escape(p.webgl)}" allow="fullscreen" allowfullscreen loading="lazy">
            </iframe>
            </div>
            <div class="workshop-webgl-actions">
              <button type="button" class="workshop-fullscreen-button">⛶ Enter fullscreen experience</button><a href="${escape(p.webgl)}" target="_blank" rel="noopener noreferrer">Open in new tab ↗</a>
            </div>` : p.model ? compactMarkup`<model-viewer loading="lazy" class="detail-model-viewer" src="${escape(p.model)}" alt="Interactive 3D model of ${escape(p.name)}" camera-controls touch-action="pan-y" ${modelViewerAttrs(p)}${modelAnimationAttrs(p)} interaction-prompt="auto">
            </model-viewer>${modelAnimationControl(p)}` : `<img src="assets/${encodeURIComponent(p.id)}.svg" alt="Concept illustration for ${escape(p.name)}">`}</div>
                <p class="detail-label">${p.website ? 'LIVE WEBSITE PREVIEW · FULLSCREEN AVAILABLE' : p.webgl ? 'LIVE WEBGL EXPERIENCE · FULLSCREEN AVAILABLE' : p.model ? 'INTERACTIVE 3D VIEWER · DRAG TO ROTATE' : 'ILLUSTRATIVE CONCEPT ART'}</p>
              </div>
              <div>
                <span class="eyebrow">${escape(p.tag)} · ${escape(p.year)}${p.presentationTier ? ` · ${escape(p.presentationTier)}` : ""}</span>
                <h1>${escape(p.name)}</h1>
                <p>${escape(p.summary)}</p>
                <div class="chips">${p.tools.map(t => `<span>${escape(t)}</span>`).join('')}</div>
                <div class="detail-columns">${[
            ['Development role', p.role], ['Engineering challenge', p.challenge], ['Technical approach', p.approach], ['Outcome', p.outcome], ['Demonstrated competencies', p.competencies]
        ].filter(([, v]) => v).map(([t, v]) => compactMarkup`<div class="detail-block">
              <h3>${t}</h3>
              <p>${escape(v)}</p>
            </div>`).join('')}</div>${p.note ? `<p>${escape(p.note)}</p>` : ''}${p.id === 'decked-out-home' ? compactMarkup`<div class="deo-detail-links">
              <a href="https://sce.nau.edu/capstone/projects/CS/2026/DeckedOut_F25/" target="_blank" rel="noopener noreferrer">Homepage ↗</a>
              <a href="https://sce.nau.edu/capstone/projects/CS/2026/DeckedOut_F25/project.html" target="_blank" rel="noopener noreferrer">Project ↗</a>
              <a href="https://sce.nau.edu/capstone/projects/CS/2026/DeckedOut_F25/timeline.html" target="_blank" rel="noopener noreferrer">Timeline ↗</a>
            </div>` : ''}${/^https?:\/\//.test(p.link || '') ? `<a class="cta" href="${escape(p.link)}" target="_blank" rel="noopener noreferrer">${escape(p.linkText || 'Visit project')} ↗</a>` : ''}${p.model ? `<a class="cta alt-cta" href="${escape(p.model)}" target="_blank" rel="noopener noreferrer">Open GLB asset ↗</a>` : ''}<a class="cta" href="${region}">← Back to ${escape(p.category)}</a>
            </div>
            </section>`;
};
