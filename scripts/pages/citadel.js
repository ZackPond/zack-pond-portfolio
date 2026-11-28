window.PortfolioPages = window.PortfolioPages || {};

window.PortfolioPages["software"] = ({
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
        const stations = [
            {
                id: 'security', competencies: "Workflow design, property-record organization, interface prototyping", name: 'Security Operations Platform', room: 'Sentinel Fortress', glyph: '♜', discipline: 'Freelance prototype · HTML / CSS / JavaScript', role: 'Independent freelance developer', technology: 'HTML, CSS, JavaScript', scope: 'Community security department · Prototype in active development', lead: 'A centralized operational workspace being developed for a community security department, designed to manage daily assignments and accurate property records for approximately 900 residential lots.', focus: [
                    'Officer dashboard with assignments and daily work', 'Individual lot profiles, member records, key numbers and photos', 'Special Requests and House Watch workflows', 'Supervisor oversight, calendars, reporting and exports'
                ], challenge: 'Designing a reliable property record system that associates images and changing information with the correct property across approximately 900 lots.', solution: 'An independently designed, browser-based interface connecting property details with officer duties, special requests and supervisory tools.', status: 'Prototype in development · Intended for real departmental use', about: [
                    ['Purpose & design', 'Created as a freelance development project for a community security department, Security Operations Platform aims to consolidate its operational tasks and property information into a single, navigable application. The prototype is designed to support daily officer work and give supervisors a clearer picture of activity across the community.'], ['Functionality', 'The application brings together an Officer Home dashboard, lot and property records, Special Requests, House Watch, calendars, supervisor tools and reports. Lot profiles associate identifying information, key details and images with individual homes, while dedicated views support everyday assignments and operational history.'], ['Development challenge', 'Building a data-management foundation for roughly 900 residential lots has been the largest engineering challenge. Each property needs its own accurate information and images, and the interface must make those records practical to find and maintain. The project remains a prototype in active development, rather than a deployed production system.']
                ]
            },
            {
                id: 'game-studio', competencies: "Media processing, metadata management, audio synchronization", name: 'Game Studio', room: 'The Ironworks', glyph: '⚙', discipline: 'Personal creator tool · Python / FFmpeg', role: 'Independent developer', technology: 'Python, FFmpeg', scope: 'Personal desktop application', lead: 'A custom gameplay footage workflow that moves from game-specific libraries through frame-level highlight review to automated music-based montage creation.', focus: [
                    'Game-specific workspaces and footage libraries', 'Frame-level review, clip trimming, scoring and keep/discard decisions', 'Reusable clip metadata and source timestamp management', 'Randomized montage arrangements and music-based rendering', 'Gameplay audio balancing and production output'
                ], challenge: 'Learning unfamiliar multimedia engineering concepts while solving clip extraction, persistent review data, automated montage arrangements and music/audio synchronization together.', solution: 'Built an integrated review-to-render workflow around Python and FFmpeg to reduce repetitive decisions involved in assembling personal highlight videos.', status: 'Independently developed desktop tool', about: [
                    ['Purpose & design', 'Game Studio was built for personal gameplay montages. Rather than juggling multiple utilities, it organizes recordings and clip decisions in dedicated workspaces for games including Valorant, Overwatch 2, League of Legends, Teamfight Tactics and Marvel Rivals.'], ['Functionality', 'The software follows a Library → Review → Build workflow. Source recordings are browsed and evaluated at the frame level; clips can be trimmed, rated, kept or discarded, and retained with their metadata. Approved highlights then enter the montage builder, where arrangements can be generated, varied and rendered around selected music.'], ['Development challenge', 'Video processing was largely new territory. Building reliable clip extraction, preserving review decisions across large footage libraries, varying montage arrangements and synchronizing gameplay audio with music required learning FFmpeg and working through several interconnected engineering problems.']
                ]
            },
            {
                id: 'dnd', competencies: "JSON import, record organization, interface design", name: 'Ash & Starlight — D&D Companion', room: 'Circle of the Ancients', glyph: '⚜', discipline: 'Solo tabletop RPG companion · Python', role: 'Independent developer', technology: 'Python, JSON', scope: 'Personal campaign companion · Adaptable to other campaigns', lead: 'A standalone companion for solo Dungeons & Dragons sessions with ChatGPT, preserving an evolving world of characters, lore, artwork and campaign history.', focus: [
                    'Character statistics, equipment, maps and artwork', 'Interactive tabletop dice tools', 'Searchable quests, NPCs, items and campaign journal', 'Chapter-by-chapter story archive', 'Structured JSON campaign updates and backup transfer'
                ], challenge: 'Reliably accepting and formatting evolving ChatGPT JSON campaign exports into the appropriate application panels without losing story continuity.', solution: 'Designed a structured import-and-display workflow so campaign records can be updated from JSON instead of maintained through repeated manual entry.', status: 'Independent Python desktop application', about: [
                    ['Purpose & design', 'Ash & Starlight was created to accompany solo Dungeons & Dragons campaigns played with ChatGPT. It acts as a persistent reference alongside the conversation, keeping information about the character and the world close at hand without interrupting the roleplaying experience. The approach can be adapted to other campaigns.'], ['Functionality', 'Its interface combines character attributes, dice rolling, map and image viewing, quest and NPC records, lore, items and story history. A searchable journal and chapter archive make it easier to revisit earlier moments in a long-running campaign.'], ['Development challenge', 'The biggest challenge was turning campaign JSON exports into useful, well-formatted interface data. The app needs to accept changing, structured campaign information and route it to the proper records, supporting ongoing continuity through imports and backups.']
                ]
            },
            {
                id: 'faceless', competencies: "Speech and caption synchronization, media composition, automation", name: 'Faceless Shorts Maker', room: 'The Observatory', glyph: '◈', discipline: 'Freelance media concept · Python / FFmpeg', role: 'Independent developer', technology: 'Python, FFmpeg', scope: 'Freelance business concept', lead: 'A narrated short-form video generator that combines written scripts, synthetic narration, timed captions, vertical background video and optional audio.', focus: [
                    'Script input and text-to-speech voice selection', 'Narration pace controls and preview', 'Forced alignment and word-by-word highlighted captions', 'Gameplay background video with vertical 1080 × 1920 cropping', 'Optional music and source-audio management'
                ], challenge: 'Synchronizing generated narration, individual word timing and background video into a coherent final short.', solution: 'Built a single production flow that coordinates speech generation, alignment, captions and FFmpeg video assembly.', status: 'Independent desktop project · Freelance concept', about: [
                    ['Purpose & design', 'Faceless Shorts Maker explores an automated workflow for producing narrated short-form videos as a freelance business concept. It brings the script, voice, captions and supporting footage together in one production environment.'], ['Functionality', 'A user can supply written narration, choose a voice and speed, select the caption presentation, and pair the result with vertically cropped gameplay footage. Optional music and gameplay audio settings support the final composition.'], ['Development challenge', 'Synchronization was the most difficult technical problem. Word-level caption highlighting depends on accurate timing between the speech audio and individual words, while the finished video also needs to stay coordinated with the background footage and audio mix.']
                ]
            },
            {
                id: 'shorts', competencies: "JSON processing, timestamp handling, render workflow design", name: 'Shorts Clip Studio', room: 'Clockwork Mill', glyph: '✧', discipline: 'Freelance clipping concept · Python / FFmpeg', role: 'Independent developer', technology: 'Python, FFmpeg, JSON', scope: 'Freelance video clipping business concept', lead: 'A desktop production tool for turning externally prepared JSON clipping instructions into edited short-form videos with repeatable campaign settings and branding.', focus: [
                    'JSON-driven source clip instructions and timestamp processing', 'Video extraction and assembly', 'Reusable campaign production profiles', 'Subtitle and transcription settings', 'Custom watermark editing and render queue management'
                ], challenge: 'Interpreting external JSON clipping instructions accurately and converting their timestamps and settings into dependable video-processing operations.', solution: 'Created a JSON-to-render workflow, supported by campaign configuration, subtitle controls, watermark placement and a managed queue.', status: 'Independent desktop application · Freelance concept', about: [
                    ['Purpose & design', 'Shorts Clip Studio was built around the idea of offering freelance video clipping services. Its central premise is that editing decisions can be prepared outside the application and then executed consistently by a dedicated desktop production tool.'], ['Functionality', 'The application accepts structured JSON instructions identifying parts of source recordings, processes the requested clips and prepares them for short-form output. Production profiles preserve repeatable settings; the interface also offers subtitle options, watermark editing, output configuration and a render queue.'], ['Development challenge', 'The hardest task was converting JSON into actual editing operations. The system must interpret the incoming clipping data, match instructions to the correct footage and translate source timestamps into accurate operations for processing and rendering video.']
                ]
            },
            {
                id: 'deckbox', competencies: "Team leadership, sponsor collaboration, website development, UI/UX design", name: 'Digital Deckbox', room: 'Vault of Cards', glyph: '♠', discipline: 'Sponsored senior capstone · Kotlin mobile application', role: 'Team lead · Website development · UI/UX design', technology: 'Kotlin', scope: 'Senior capstone · Monte Cook Games sponsor · Three-person team', lead: 'A sponsored senior capstone developed with Monte Cook Games, exploring digital card collections and remote tabletop play while preserving an in-person game feel.', focus: [
                    'Campaign creation and management', 'Organization of purchased Monte Cook Games cards', 'Digital deck browsing and card tracking', 'Virtual tabletop interaction for remote campaigns', 'Website and interface design'
                ], challenge: 'Learning Kotlin for the first time while leading a three-person student team and contributing to a sponsor-backed mobile application.', solution: 'Led the team and owned the project website and UI/UX work while learning the mobile technology needed to help deliver the capstone experience.', status: 'Senior capstone · Sponsored team project', about: [
                    ['Purpose & design', 'Digital Deckbox was a senior capstone project developed with Monte Cook Games as the external sponsor. The aim was to explore a digital application for its tabletop games, helping players manage campaign materials and connect across distance without losing the shared, tactile feel of playing in person.'], ['Functionality', 'The mobile application supports managing campaigns and purchased Monte Cook Games cards, organizing and tracking cards, and interacting with cards in a virtual tabletop environment. Its interface brings familiar physical-card activities into a format designed for remote participation.'], ['Team leadership & development', 'Developed by a three-person team, the project provided experience collaborating with a sponsor and coordinating student development responsibilities. As team lead, responsibilities also included the companion website and the application’s UI/UX design. Kotlin was entirely unfamiliar at the outset, so learning it while contributing to a sponsored capstone was the primary technical challenge.']
                ]
            }
        ];
        const requestedStation = new URLSearchParams(location.search).get('project');
        let selected = 0;
        const warTable = compactMarkup`<div class="citadel-webgl-scene" id="citadelWebGL">
              <div class="citadel-terrain-fallback" aria-hidden="true">
                <svg viewBox="0 0 1120 620" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <radialGradient id="fallback-surface">
                      <stop stop-color="#2b6e96"/>
                      <stop offset=".76" stop-color="#123654"/>
                      <stop offset="1" stop-color="#0a1a2c"/>
                    </radialGradient>
                    <linearGradient id="fallback-silver" x1="0" y1="0" x2=".65" y2="1">
                      <stop stop-color="#cceaff"/>
                      <stop offset=".45" stop-color="#6d95b0"/>
                      <stop offset="1" stop-color="#1a3c56"/>
                    </linearGradient>
                    <linearGradient id="fallback-peak" x1="0" x2=".85" y1="0" y2="1">
                      <stop stop-color="#e8faff"/>
                      <stop offset=".27" stop-color="#a3dcff"/>
                      <stop offset=".75" stop-color="#36719a"/>
                      <stop offset="1" stop-color="#17466d"/>
                    </linearGradient>
                    <filter id="fallback-glow">
                      <feGaussianBlur stdDeviation="6"/>
                    </filter>
                  </defs>
                  <ellipse cx="560" cy="405" rx="531" ry="189" fill="#050f1d" opacity=".65"/>
                  <path d="M38 341Q42 575 560 584Q1078 575 1082 341L1082 386Q1078 607 560 610Q42 607 38 386Z" fill="#0d2439" stroke="#76adcb" stroke-width="6"/>
                  <ellipse cx="560" cy="343" rx="520" ry="214" fill="url(#fallback-silver)" stroke="#d3ebff" stroke-width="6"/>
                  <ellipse cx="560" cy="341" rx="488" ry="192" fill="url(#fallback-surface)" stroke="#4cc5ff" stroke-width="5"/>
                  <path d="M130 349Q330 210 500 360T994 315" fill="none" stroke="#68d8ff" stroke-width="24" opacity=".26"/>
                  <path d="M130 349Q330 210 500 360T994 315" fill="none" stroke="#c0f7ff" stroke-width="4" opacity=".8"/>
                  <path d="M160 326L232 238L291 312L365 162L434 271L499 112L560 284L618 200L677 283L745 161L827 294L890 251L974 351" fill="url(#fallback-peak)" stroke="#b0dcf0" stroke-width="5"/>
                  <path d="M335 197L365 162L399 220L369 206L357 219Z M461 162L499 112L535 174L508 158L492 181Z M715 205L745 161L783 224L746 206L731 222Z" fill="#d9f6ff"/>
                  <g fill="#2ea6a9" stroke="#8df1ff" stroke-width="2">
                    <path d="M275 355l17-47 17 47zM309 370l13-34 14 34zM810 361l19-49 18 49zM855 375l14-38 15 38zM630 385l16-40 16 40zM679 391l13-30 13 30z"/>
                  </g>
                  <g stroke="#8fe7ff" opacity=".4" fill="none">
                    <ellipse cx="560" cy="341" rx="380" ry="140"/>
                    <ellipse cx="560" cy="341" rx="310" ry="112"/>
                    <path d="M560 162V525M170 340H950"/>
                  </g>
                  <ellipse cx="560" cy="341" rx="490" ry="192" fill="none" stroke="#effcff" stroke-width="2" opacity=".7"/>
                </svg>
              </div>
              <canvas id="citadelTerrainCanvas" aria-label="Drag to rotate the 3D table featuring six software landmarks">
              </canvas>
              <div class="citadel-webgl-labels" id="citadelLabels" role="group" aria-label="Software stations">${stations.map((s, i) => compactMarkup`<button class="citadel-webgl-marker${i === selected ? ' is-active' : ''}" data-station="${i}" aria-pressed="${i === selected}" type="button" aria-label="Select ${escape(s.name)}">
            <span class="citadel-building-aura" aria-hidden="true">
            </span>
            <span class="citadel-marker-name">
              <span class="citadel-marker-glyph">${s.glyph}</span>
              <span class="citadel-marker-text">${escape(s.name)}</span>
            </span>
            </button>`).join('')}</div>
              <div class="citadel-rotation-cue" aria-hidden="true">
                <svg viewBox="0 0 560 170" preserveAspectRatio="xMidYMid meet">
                  <defs>
                    <linearGradient id="citadelCueStroke" x1="0" x2="1">
                      <stop offset="0" stop-color="#6db7e3" stop-opacity=".10"/>
                      <stop offset=".35" stop-color="#c9e8ff"/>
                      <stop offset=".78" stop-color="#e7c781"/>
                      <stop offset="1" stop-color="#f7e1af"/>
                    </linearGradient>
                  </defs>
                  <path class="citadel-cue-path" d="M 44 73 C 94 159, 443 162, 514 72"/>
                  <path class="citadel-cue-tip" d="M 491 77 L 514 72 L 510 96"/>
                </svg>
                <span class="citadel-cue-caption">DRAG TO SPIN</span>
              </div>
              <div class="citadel-webgl-hint">SELECT A LOCATION OR DRAG THE TABLE TO ROTATE</div>
              <div class="citadel-map-offer" id="citadelMapOffer" role="status">
                <button type="button" id="citadelExploreProject">Explore Project</button>
              </div>
            </div>`;
        const galleryEntries = [
            [
                'Officer Home dashboard', 'Supervisor tools', 'Special Requests'
            ],
            [
                'Game selection hub', 'Montage builder', 'Clip review & analysis'
            ],
            [
                'Character & world map', 'Campaign journal', 'Story archive'
            ],
            ['Narration & video production workspace'],
            ['Production workspace & render queue'],
            [
                'Deck collections', 'Card viewer', 'Tabletop mode', 'Campaign library'
            ]
        ];
        const gallerySources = [
            [
                'security-1.webp', 'security-2.webp', 'security-3.webp'
            ],
            [
                'game-studio-1.webp', 'game-studio-2.webp', 'game-studio-3.webp'
            ],
            [
                'dnd-1.webp', 'dnd-2.webp', 'dnd-3.webp'
            ],
            ['faceless-1.webp'],
            ['shorts-1.webp'],
            [
                'deckbox-1.webp', 'deckbox-2.webp', 'deckbox-3.webp', 'deckbox-4.webp'
            ]
        ];
        const dossier = s => {
            const i = stations.indexOf(s), slides = galleryEntries[i], portrait = s.id === 'deckbox';
            return compactMarkup`<div class="citadel-dossier-inner${portrait ? ' citadel-dossier-portrait' : ''}">
            <button type="button" class="citadel-dossier-back" id="citadelBackToMap" aria-label="Back to the interactive map">
              <span aria-hidden="true">←</span> Back to map</button>
            <div class="citadel-dossier-kicker">THE CITADEL <span aria-hidden="true">/</span> APPLICATION DOSSIER 0${i + 1}</div>
            <header class="citadel-dossier-header">
              <span class="citadel-dossier-room">${escape(s.room)}</span>
              <h2>${escape(s.name)}</h2>
              <p>${escape(s.discipline)}</p>
            </header>
            <div class="citadel-dossier-top"><section class="citadel-dossier-gallery" aria-label="Screenshots of ${escape(s.name)}">
              <div class="citadel-gallery-viewport" tabindex="0" aria-label="Application screenshot gallery, use arrow keys to navigate">
                <div class="citadel-gallery-slides">${slides.map((name, j) => compactMarkup`<div class="citadel-gallery-slide" aria-hidden="${j !== 0}">
            <figure class="citadel-gallery-figure">
              <div class="citadel-gallery-imagebox"><img src="assets/software-gallery/${gallerySources[i][j]}" alt="${escape(s.name)} — ${escape(name)}" loading="${j === 0 ? 'eager' : 'lazy'}" decoding="async" title="Click to enlarge screenshot">
                <button type="button" class="citadel-gallery-expand" aria-label="Expand screenshot" title="Expand screenshot">⤢ <span>Expand</span>
                </button>
              </div>
              <figcaption>${escape(name)}</figcaption>
            </figure>
            </div>`).join('')}</div>
              </div>
              <div class="citadel-gallery-controls">
                <button type="button" class="citadel-gallery-arrow" data-gallery-dir="-1" aria-label="Previous screenshot">‹</button>
                <div class="citadel-gallery-dots" role="group" aria-label="Choose a screenshot">${slides.map((name, j) => compactMarkup`<button type="button" class="citadel-gallery-dot${j === 0 ? ' is-current' : ''}" data-slide="${j}" aria-label="Screenshot ${j + 1}: ${escape(name)}" aria-pressed="${j === 0}">
            </button>`).join('')}</div>
                <button type="button" class="citadel-gallery-arrow" data-gallery-dir="1" aria-label="Next screenshot">›</button>
              </div>
              <p class="citadel-gallery-caption" id="citadelGalleryCaption" aria-live="polite">${escape(slides[0])} <span>· 1 of ${slides.length}</span>
              </p>
            </section>
            <section class="citadel-dossier-specs" aria-label="Technical breakdown">
              <h3>Technical Overview</h3>
              <div class="citadel-spec-item">
                <span class="citadel-spec-label">Development role</span>
                <p>${escape(s.role)}</p>
              </div>
              <div class="citadel-spec-item">
                <span class="citadel-spec-label">Technology</span>
                <p>${escape(s.technology)}</p>
              </div>
              <div class="citadel-spec-item">
                <span class="citadel-spec-label">Project context</span>
                <p>${escape(s.scope)}</p>
              </div>
              <div class="citadel-spec-item">
                <span class="citadel-spec-label">Core capabilities</span>
                <ul>${s.focus.map(f => `<li>${escape(f)}</li>`).join('')}</ul>
              </div>
              <div class="citadel-spec-item">
                <span class="citadel-spec-label">Engineering challenge</span>
                <p>${escape(s.challenge)}</p>
              </div>
              <div class="citadel-spec-item">
                <span class="citadel-spec-label">Approach</span>
                <p>${escape(s.solution)}</p>
              </div>
              <div class="citadel-spec-item">
                <span class="citadel-spec-label">Demonstrated competencies</span>
                <p>${escape(s.competencies)}</p>
              </div>
              <div class="citadel-spec-item">
                <span class="citadel-spec-label">Project status</span>
                <p>${escape(s.status)}</p>
              </div>
            </section>
            </div>
            <section class="citadel-dossier-story">
              <div class="citadel-story-heading">
                <span class="citadel-story-rule">
                </span>
                <h3>About the Application</h3>
              </div>
              <p class="citadel-dossier-lead">${escape(s.lead)}</p>${s.about.map(([title, body]) => compactMarkup`<h4>${escape(title)}</h4>
            <p>${escape(body)}</p>`).join('')}</section>
            </div>`;
        };
        main.innerHTML = compactMarkup`<section class="citadel-warroom citadel-maproom" aria-label="Citadel War Room">
              <div class="citadel-warroom-intro citadel-warroom-intro--compact">
                <span class="eyebrow">SOFTWARE &amp; SYSTEMS</span>
                <h1>The Citadel</h1>
                <p>Select a landmark on the table to explore its software system.</p>
              </div>
              <div class="citadel-map-frame citadel-map-frame-constructed" id="citadelMapSection">${warTable}<div class="citadel-map-caption">
                  <span class="citadel-table-active-label">
                    <span>✦ DRAG TO ROTATE THE TABLE ✦</span>
                    <strong id="citadelMapSelected">${escape(stations[selected].name)}</strong>
                  </span>
                </div>
              </div>
            </section>
            <section class="citadel-dossier-section" id="citadelDossier" hidden aria-label="Full software project dossier">
              <div class="citadel-command-stage citadel-battle-report is-revealed" id="citadelBriefing">${dossier(stations[selected])}</div>
            </section>`;
        // Full-resolution screenshot lightbox, shared by every project dossier.
        const lightbox = document.createElement('div');
        lightbox.className = 'citadel-lightbox';
        lightbox.hidden = true;
        lightbox.setAttribute('role', 'dialog');
        lightbox.setAttribute('aria-modal', 'true');
        lightbox.setAttribute('aria-label', 'Expanded application screenshot');
        lightbox.innerHTML = compactMarkup`<div class="citadel-lightbox-toolbar">
              <span class="citadel-lightbox-title" id="citadelLightboxTitle">
              </span>
              <div class="citadel-lightbox-tools">
                <button type="button" data-zoom="out" aria-label="Zoom out">−</button>
                <span id="citadelLightboxZoom">Fit</span>
                <button type="button" data-zoom="in" aria-label="Zoom in">+</button>
                <button type="button" data-zoom="fit" aria-label="Fit image to screen">Fit</button>
                <button type="button" class="citadel-lightbox-close" aria-label="Close expanded screenshot">✕</button>
              </div>
            </div>
            <div class="citadel-lightbox-stage" tabindex="0">
              <img alt="">
            </div>
            <div class="citadel-lightbox-bottom">
              <button type="button" data-lightbox-move="-1" aria-label="Previous screenshot">‹</button>
              <span id="citadelLightboxCount">
              </span>
              <button type="button" data-lightbox-move="1" aria-label="Next screenshot">›</button>
            </div>`;
        document.body.appendChild(lightbox);
        const lightboxStage = lightbox.querySelector('.citadel-lightbox-stage');
        const lightboxImage = lightboxStage.querySelector('img');
        let lightboxZoom = 1, lightboxTrigger = null;
        const lightboxSizing = () => {
            if (lightbox.hidden || !lightboxImage.naturalWidth)
                return;
            const maxW = Math.max(1, lightboxStage.clientWidth - 32), maxH = Math.max(1, lightboxStage.clientHeight - 32);
            const fit = Math.min(maxW / lightboxImage.naturalWidth, maxH / lightboxImage.naturalHeight, 1);
            lightboxImage.style.width = Math.round(lightboxImage.naturalWidth * fit * lightboxZoom) + 'px';
            lightboxImage.style.height = 'auto';
            lightbox.querySelector('#citadelLightboxZoom').textContent = lightboxZoom === 1 ? 'Fit' : Math.round(lightboxZoom * 100) + '%';
        };
        const closeLightbox = () => { if (lightbox.hidden)
            return; lightbox.hidden = true; document.body.classList.remove('citadel-lightbox-open'); lightboxImage.removeAttribute('src'); lightboxTrigger?.focus(); };
        const updateLightbox = () => {
            const active = report.querySelectorAll('.citadel-gallery-slide')[slide];
            if (!active)
                return;
            const source = active.querySelector('img');
            lightboxImage.alt = source.alt;
            lightboxImage.onload = () => { lightboxSizing(); lightboxStage.scrollTo(0, 0); };
            lightboxImage.src = source.currentSrc || source.src;
            lightbox.querySelector('#citadelLightboxTitle').textContent = stations[selected].name + ' — ' + galleryEntries[selected][slide];
            lightbox.querySelector('#citadelLightboxCount').textContent = `${slide + 1} of ${galleryEntries[selected].length} · Scroll to pan when zoomed`;
            lightboxZoom = 1;
            lightboxSizing();
        };
        const openLightbox = trigger => { lightboxTrigger = trigger; lightbox.hidden = false; document.body.classList.add('citadel-lightbox-open'); updateLightbox(); lightbox.querySelector('.citadel-lightbox-close').focus(); };
        lightbox.querySelector('.citadel-lightbox-close').addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', e => { if (e.target === lightbox)
            closeLightbox(); });
        lightbox.querySelectorAll('[data-zoom]').forEach(button => button.addEventListener('click', () => {
            const action = button.dataset.zoom;
            lightboxZoom = action === 'fit' ? 1 : Math.max(1, Math.min(5, Number((lightboxZoom * (action === 'in' ? 1.5 : 1 / 1.5)).toFixed(3))));
            lightboxSizing();
        }));
        lightbox.querySelectorAll('[data-lightbox-move]').forEach(button => button.addEventListener('click', () => { showSlide(slide + Number(button.dataset.lightboxMove)); updateLightbox(); }));
        document.addEventListener('keydown', e => {
            if (lightbox.hidden)
                return;
            if (e.key === 'Escape') {
                e.preventDefault();
                closeLightbox();
            }
            else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                e.preventDefault();
                showSlide(slide + (e.key === 'ArrowRight' ? 1 : -1));
                updateLightbox();
            }
            else if (e.key === 'Tab') {
                const focusable = [...lightbox.querySelectorAll('button')];
                const first = focusable[0], last = focusable[focusable.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                }
                else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });
        window.addEventListener('resize', () => { if (!lightbox.hidden)
            lightboxSizing(); });
        const report = main.querySelector('#citadelBriefing');
        const dossierSection = main.querySelector('#citadelDossier');
        const labels = [...main.querySelectorAll('.citadel-webgl-marker')];
        const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let terrainController = null, cycle = 0, slide = 0;
        const jumpTo = el => el.scrollIntoView({
            behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start'
        });
        const showSlide = index => {
            const slides = [...report.querySelectorAll('.citadel-gallery-slide')], dots = [...report.querySelectorAll('.citadel-gallery-dot')];
            if (!slides.length)
                return;
            slide = (index + slides.length) % slides.length;
            report.querySelector('.citadel-gallery-slides').style.transform = `translateX(-${slide * 100}%)`;
            slides.forEach((el, i) => el.setAttribute('aria-hidden', String(i !== slide)));
            dots.forEach((el, i) => { el.classList.toggle('is-current', i === slide); el.setAttribute('aria-pressed', String(i === slide)); });
            report.querySelector('#citadelGalleryCaption').innerHTML = `${escape(galleryEntries[selected][slide])} <span>· ${slide + 1} of ${slides.length}</span>`;
        };
        const bindDossier = () => {
            report.querySelector('#citadelBackToMap').addEventListener('click', () => jumpTo(main.querySelector('#citadelMapSection')));
            report.querySelectorAll('[data-slide]').forEach(b => b.addEventListener('click', () => showSlide(Number(b.dataset.slide))));
            report.querySelectorAll('[data-gallery-dir]').forEach(b => b.addEventListener('click', () => showSlide(slide + Number(b.dataset.galleryDir))));
            report.querySelectorAll('.citadel-gallery-expand').forEach(button => button.addEventListener('click', () => openLightbox(button)));
            report.querySelectorAll('.citadel-gallery-imagebox img').forEach(img => img.addEventListener('click', () => openLightbox(img)));
            const viewport = report.querySelector('.citadel-gallery-viewport');
            viewport.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                e.preventDefault();
                showSlide(slide + (e.key === 'ArrowRight' ? 1 : -1));
            } });
            let downX = null;
            viewport.addEventListener('touchstart', e => { downX = e.changedTouches[0]?.clientX ?? null; }, { passive: true });
            viewport.addEventListener('touchend', e => { if (downX === null)
                return; const dx = (e.changedTouches[0]?.clientX ?? downX) - downX; downX = null; if (Math.abs(dx) > 45)
                showSlide(slide + (dx < 0 ? 1 : -1)); }, { passive: true });
        };
        const activateStation = (index, fromLandmarkClick = false) => {
            closeLightbox();
            const next = (index + stations.length) % stations.length;
            let delta = next - selected;
            if (delta > stations.length / 2)
                delta -= stations.length;
            if (delta < -stations.length / 2)
                delta += stations.length;
            cycle += delta;
            selected = next;
            labels.forEach((b, i) => { b.classList.toggle('is-active', i === selected); b.setAttribute('aria-pressed', String(i === selected)); });
            main.querySelector('#citadelMapSelected').textContent = stations[selected].name;
            main.querySelector('#citadelMapOffer').classList.toggle('is-visible', fromLandmarkClick);
            if (terrainController)
                terrainController.rotateTo(cycle);
            main.querySelector('#citadelWebGL')?.style.setProperty('--citadel-fallback-angle', (-cycle * 60) + 'deg');
            if (!dossierSection.hidden) {
                report.innerHTML = dossier(stations[selected]);
                slide = 0;
                bindDossier();
            }
        };
        const openDossier = () => {
            report.innerHTML = dossier(stations[selected]);
            slide = 0;
            bindDossier();
            dossierSection.hidden = false;
            requestAnimationFrame(() => jumpTo(dossierSection));
        };
        labels.forEach(b => b.addEventListener('click', () => activateStation(Number(b.dataset.station), true)));
        main.querySelector('#citadelExploreProject').addEventListener('click', openDossier);
        const destinationIndex = stations.findIndex(s => s.id === requestedStation);
        if (destinationIndex >= 0) {
            activateStation(destinationIndex, false);
            openDossier();
        }
        const cueScene = main.querySelector('#citadelWebGL');
        let cueIdleTimer;
        const cuePause = () => { cueScene.classList.add('has-rotated'); clearTimeout(cueIdleTimer); cueIdleTimer = setTimeout(() => { if (!cueScene.matches(':active') && !cueScene.matches(':focus-within'))
            cueScene.classList.remove('has-rotated'); }, 6500); };
        cueScene.addEventListener('pointerdown', cuePause);
        cueScene.addEventListener('wheel', cuePause, { passive: true });
        cueScene.addEventListener('keydown', cuePause);
        cueScene.addEventListener('pointerleave', () => { clearTimeout(cueIdleTimer); cueIdleTimer = setTimeout(() => cueScene.classList.remove('has-rotated'), 1800); });
        const script = document.createElement('script');
        script.src = 'scripts/rendering/citadel-webgl.js';
        script.onload = () => { try {
            terrainController = window.CitadelTerrain?.init(main.querySelector('#citadelWebGL'), labels);
        }
        catch (err) {
            console.error('War table could not initialize', err);
        } if (!terrainController) {
            main.querySelector('#citadelWebGL').classList.add('is-unavailable');
        } };
        script.onerror = () => { main.querySelector('#citadelWebGL').classList.add('is-unavailable'); };
        document.head.appendChild(script);
};
