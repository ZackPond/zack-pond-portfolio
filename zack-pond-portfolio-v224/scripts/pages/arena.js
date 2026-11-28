window.PortfolioPages = window.PortfolioPages || {};

window.PortfolioPages["games"] = ({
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
        const games = D.projects.filter(p => p.category === 'games');
        // Official itch.io playable iframe URLs can be inserted here by project ID.
        const embeds = {
            paradox: {
                type: 'playable', url: 'https://itch.io/embed-upload/19989361?color=04006a'
            },
            jellyfish: {
                type: 'playable', url: 'https://itch.io/embed-upload/16820556?color=080168'
            },
            lantern: {
                type: 'playable', url: 'https://itch.io/embed-upload/17009835?color=343d13'
            },
            timeslio: {
                type: 'playable', url: 'https://itch.io/embed-upload/9298335?color=333333'
            },
            zombie: {
                type: 'playable', url: 'https://itch.io/embed-upload/9298311?color=333333'
            },
            apple: {
                type: 'playable', url: 'https://itch.io/embed-upload/16517823?color=72049c'
            },
            mission: {
                type: 'playable', url: 'https://itch.io/embed-upload/17169658?color=09bde8'
            },
            'tempest-relics': {
                type: 'playable', url: 'https://itch.io/embed-upload/20044552?color=333333'
            },
            'iron-tide': {
                type: 'github-pages', url: 'https://oracle451.github.io/IMG-421-Final-Project/'
            }
        };
        const safeEmbed = id => { const value = embeds[id]; if (!value || typeof value.url !== 'string')
            return null; try {
            const url = new URL(value.url);
            if (url.protocol !== 'https:')
                return null;
            if (value.type === 'github-pages' && id === 'iron-tide' && url.hostname === 'oracle451.github.io' && url.pathname === '/IMG-421-Final-Project/')
                return {
                    ...value, url: url.href
                };
            if (url.hostname !== 'itch.io')
                return null;
            if (value.type === 'playable' && url.pathname.startsWith('/embed-upload/'))
                return {
                    ...value, url: url.href
                };
            if (value.type === 'widget' && url.pathname.startsWith('/embed/') && /^\d+$/.test(url.pathname.slice(7)))
                return {
                    ...value, url: url.href
                };
            return null;
        }
        catch {
            return null;
        } };
        const arenaControls = {
            paradox: [
                ['Player 1 · Move', 'A / D'], ['Player 1 · Jump', 'W'], ['Player 1 · Attack', 'F'], ['Player 1 · Special ability', 'E'], ['Player 1 · Teleport', 'Q'], ['Player 2 · Move', 'Left / Right Arrow'], ['Player 2 · Jump', 'Up Arrow'], ['Player 2 · Attack', 'M'], ['Player 2 · Special ability', 'K'], ['Player 2 · Teleport', '/'], ['Pause', 'Esc']
            ],
            'tempest-relics': [['Move', 'Left / Right Arrow'], ['Jump', 'Up Arrow']],
            timeslio: [['Advance story', 'Click narrative choices']],
            lantern: [['Steer', 'WASD / Arrow Keys']],
            apple: [['Move', 'Mouse (horizontal) / Arrow Keys / A / D']],
            jellyfish: [['Start game', 'Space / Enter / Click Start']],
            mission: [['Aim and launch', 'Mouse · Click and drag, then release'], ['Select difficulty', 'Click Play beside desired difficulty']],
            zombie: [['Move', 'Arrow Keys']],
            'iron-tide': [
                ['Move ship', 'Right-click'], ['Select ship', 'Left-click'], ['Deselect ship', 'Q'], ['Toggle shop', 'B'], ['Toggle instructions', 'C'], ['Zoom camera out', 'Space'], ['Return to menu / close panel', 'Esc']
            ]
        };
        const fitGame = player => {
            const frame = player.querySelector('iframe');
            if (!frame)
                return;
            const w = 1280, h = 800;
            const resize = () => { const scale = Math.min(player.clientWidth / w, player.clientHeight / h); frame.style.transform = `translate(-50%, -50%) scale(${scale})`; };
            frame.classList.add('arena-scaled-frame');
            frame.style.width = w + 'px';
            frame.style.height = h + 'px';
            const observer = new ResizeObserver(() => { if (!frame.isConnected) {
                observer.disconnect();
                return;
            } resize(); });
            observer.observe(player);
            resize();
        };
        const controlsPanel = p => arenaControls[p.id] ? compactMarkup`<section class="arena-development arena-controls" aria-label="Game controls">
              <h2>Controls</h2>
              <dl class="arena-binding-grid">${arenaControls[p.id].map(([action, input]) => compactMarkup`<div class="arena-binding">
              <dt>${escape(action)}</dt>
              <dd>${escape(input)}</dd>
            </div>`).join('')}</dl>
            </section>` : "";
        const face = p => compactMarkup`<article class="arena-cylinder-face" data-game="${escape(p.id)}" aria-hidden="true">
            <div class="arena-game-heading">
              <span class="eyebrow">${escape(p.tag)}</span>
              <h1>${escape(p.name)}</h1>
              <p>${escape(p.summary)}</p>
            </div>
            <div class="arena-player-group">
              <h2>Play the Game</h2><div class="arena-player" data-player="${escape(p.id)}">
              <div class="arena-player-empty"><img src="assets/${encodeURIComponent(p.id)}.svg" alt=""/>
                <strong>${p.id === 'iron-tide' ? 'Iron Tide · Unity WebGL' : 'Game player'}</strong>
                <p>${p.id === 'iron-tide' ? 'Select this face to open the Unity WebGL player.' : 'A playable embed is not yet verified for this game.'}</p><a href="${escape(p.link || D.links.itch)}" target="_blank" rel="noopener noreferrer">View game project ↗</a>
            </div>
            </div>
            </div>${controlsPanel(p)}<section class="arena-development">
              <h2>Behind the Game</h2>
              <div class="arena-development-grid">
                <article>
                  <h3>The Challenge</h3>
                  <p>${escape(p.challenge)}</p>
                </article>
                <article>
                  <h3>The Approach</h3>
                  <p>${escape(p.approach)}</p>
                </article>
                <article>
                  <h3>The Result</h3>
                  <p>${escape(p.outcome)}</p>
                </article>
              </div>
              <p>${escape(p.competencies || "")}</p>
              <div class="chips">${p.tools.map(t => `<span>${escape(t)}</span>`).join('')}</div><a class="arena-more" href="project.html?id=${encodeURIComponent(p.id)}">View full project details ↗</a>
            </section>
            </article>`;
        main.innerHTML = realmHeading("GAMES & PLAY", "The Arena", "Explore playable games, experiments, and interactive worlds.") + compactMarkup`<section class="arena-showcase" aria-label="Nine-sided rotating game gallery">
              <div class="arena-stage-nav" aria-label="Game carousel navigation">
                <button type="button" class="arena-arrow arena-side-arrow" id="arenaPrevious" aria-label="Previous game">
                  <span aria-hidden="true">‹</span>
                </button>
                <div class="arena-cylinder-viewport">
                  <div class="arena-cylinder" id="arenaCylinder">${games.map(face).join('')}</div>
                </div>
                <button type="button" class="arena-arrow arena-side-arrow" id="arenaNext" aria-label="Next game">
                  <span aria-hidden="true">›</span>
                </button>
              </div>
            </section>`;
        const requestedGame = new URLSearchParams(location.search).get('project');
        let selected = Math.max(0, games.findIndex(p => p.id === requestedGame)), step = selected;
        const cylinder = main.querySelector('#arenaCylinder');
        const faces = [...cylinder.children];
        const update = () => {
            cylinder.style.setProperty('--turn', `${-step * (360 / games.length)}deg`);
            const active = ((selected % games.length) + games.length) % games.length;
            faces.forEach((el, i) => { const on = i === active; el.setAttribute('aria-hidden', String(!on)); if ('inert' in el)
                el.inert = !on;
            else {
                el.querySelectorAll('a,button,iframe').forEach(link => link.tabIndex = on ? 0 : -1);
            } });
            faces.forEach((el, i) => { const player = el.querySelector('[data-player]'); const live = player.querySelector('iframe'); if (live && i !== active) {
                live.remove();
                player.innerHTML = compactMarkup`<div class="arena-player-empty"><img src="assets/${encodeURIComponent(games[i].id)}.svg" alt=""/>
              <strong>Game player</strong>
              <p>Choose this face to view its game.</p><a href="${escape(games[i].link || D.links.itch)}" target="_blank" rel="noopener noreferrer">View game project ↗</a>
            </div>`;
            } });
            const embed = safeEmbed(games[active].id);
            if (embed) {
                const player = faces[active].querySelector('.arena-player');
                if (embed.type === 'github-pages') {
                    player.innerHTML = compactMarkup`<div class="arena-unity-launch">
              <strong>IRON TIDE · UNITY WEBGL</strong>
              <p>Iron Tide requires fullscreen play.</p>
              <button type="button" class="arena-launch-unity" id="arenaLaunchUnity">⛶ Play Iron Tide fullscreen</button>
            </div>`;
                }
                else if (embed.type === 'playable') {
                    player.innerHTML = compactMarkup`<iframe src="${escape(embed.url)}" title="Play ${escape(games[active].name)}" allow="fullscreen; gamepad" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin">
            </iframe>`;
                    fitGame(player);
                }
                else {
                    player.innerHTML = compactMarkup`<div class="arena-itch-widget">
              <p>This game's itch.io embed is a project card, not an in-browser player.</p><iframe src="${escape(embed.url)}" title="${escape(games[active].name)} on itch.io" width="552" height="167" loading="lazy" referrerpolicy="strict-origin-when-cross-origin">
            </iframe><a href="${escape(embed.page)}" target="_blank" rel="noopener noreferrer">View ${escape(games[active].name)} on itch.io ↗</a>
            </div>`;
                }
            }
        };
        const unityUrl = 'https://oracle451.github.io/IMG-421-Final-Project/';
        const unityOverlay = document.createElement('div');
        unityOverlay.className = 'arena-unity-overlay';
        unityOverlay.hidden = true;
        document.body.appendChild(unityOverlay);
        const closeUnity = () => { unityOverlay.hidden = true; unityOverlay.replaceChildren(); document.body.classList.remove('arena-unity-open'); main.querySelector('#arenaLaunchUnity')?.focus(); };
        const openUnity = async () => {
            if (!unityOverlay.requestFullscreen) {
                alert('Fullscreen is unavailable in this browser. Please use a fullscreen-capable browser to play Iron Tide.');
                return;
            }
            unityOverlay.hidden = false;
            document.body.classList.add('arena-unity-open');
            try {
                await unityOverlay.requestFullscreen();
                unityOverlay.innerHTML = compactMarkup`<iframe class="arena-iron-fullscreen-frame" src="${unityUrl}" title="Play Iron Tide" allow="fullscreen; gamepad" allowfullscreen>
            </iframe>`;
                unityOverlay.querySelector('iframe').focus();
            }
            catch {
                closeUnity();
                alert('Fullscreen could not be started. Please try again.');
            }
        };
        main.addEventListener('click', e => { if (e.target.closest('#arenaLaunchUnity'))
            openUnity(); });
        document.addEventListener('fullscreenchange', () => { if (!unityOverlay.hidden && !document.fullscreenElement)
            closeUnity(); });
        const move = delta => { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
            cylinder.classList.add('no-motion'); step += delta; selected = ((step % games.length) + games.length) % games.length; update(); };
        main.querySelector('#arenaPrevious').addEventListener('click', () => move(-1));
        main.querySelector('#arenaNext').addEventListener('click', () => move(1));
        main.querySelector('.arena-stage-nav').addEventListener('keydown', e => { if (e.key === 'ArrowLeft') {
            e.preventDefault();
            move(-1);
        } if (e.key === 'ArrowRight') {
            e.preventDefault();
            move(1);
        } });
        update();
        if (requestedGame && games.some(p => p.id === requestedGame))
            requestAnimationFrame(() => main.querySelector('.arena-showcase')?.scrollIntoView({ block: 'start' }));
};
