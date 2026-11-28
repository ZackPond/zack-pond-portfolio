window.PortfolioPages = window.PortfolioPages || {};

window.PortfolioPages["about"] = ({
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
        main.innerHTML = realmHeading('ABOUT ZACK', 'The Architect', 'The developer behind the worlds, interfaces, and systems.') + `
<section class="architect-layout" aria-label="About Zackary Pond">
  <div class="architect-story">
    <span class="eyebrow">BEHIND THE WORK</span>
    <h2>Hi, I’m Zack.</h2>
    <p>I’m a graduate of <span class="architect-value">Northern Arizona University</span> with a B.S. in <span class="architect-value">Immersive Media and Games</span>. I’m interested in game development, programming, and interactive technologies, bringing together software development, engineering, 3D modeling, and a lifelong enthusiasm for games.</p>
    <p>I began in mechanical engineering before following that enthusiasm into game development. The change of direction gave me a foundation in technical design, prototyping, and problem-solving that still shapes how I build software and interactive systems.</p>
    <p>My work spans C, C++, C#, Java, JavaScript, Kotlin, HTML, and CSS, as well as Unity, Unreal Engine, and Godot. I also bring more than seven years of SolidWorks experience and experience with Blender.</p>
    <p>Since 2023, I’ve worked in security at Forest Highlands Golf Club while independently developing software to help support its operations. I value opportunities to put development skills to work on real problems, beyond assignments and prototypes.</p>
    <div class="architect-highlights" aria-label="Background highlights">
      <div><small>EDUCATION</small><span class="architect-value">B.S. · Immersive Media and Games</span><span>NAU · Graduated May 2026 · GPA: 3.62/4.00</span></div>
      <div><small>ACADEMIC HONORS</small><span class="architect-value">Six consecutive semesters on the Dean’s List</span><span>Dean’s List · 3.5+ semester GPA</span></div>
      <div><small>DISCIPLINES</small><span class="architect-value">Games · Software · 3D</span><span>Development, prototyping, and design</span></div>
    </div>
    <h3>Beyond the Workshop</h3>
    <p>Outside development, I enjoy reading high-fantasy novels, hiking, competitive gaming, and getting together for board and card games—especially those from Unstable Games.</p>
    <p>I’ve competed at the collegiate level in <span class="architect-value">Overwatch</span> and <span class="architect-value">Marvel Rivals</span>, and reached a top-15 North American ranking in Overwatch’s Mystery Heroes mode. Competition has shaped the way I think about game mechanics, teamwork, balance, and player experience.</p>
    <p>I also created <span class="architect-value">Game Studio</span>, a tool for finding gameplay highlights and turning clips into montages. The videos on my YouTube channel were produced using this software, connecting my love of games with the tools I enjoy building.</p>
    <p>I’m pursuing opportunities in game development, game design, gameplay programming, and software engineering.</p>
    <div class="profile-actions"><a class="cta" href="assets/Zackary_Pond_Resume.pdf" download>Download résumé ↓</a><a class="cta alt-cta" href="archives.html">Explore my work →</a><a class="cta alt-cta" href="contact.html">Get in touch →</a></div>
  </div>
  <aside class="architect-identity" aria-label="Portrait and socials">
    <div class="architect-portrait-panel">
      <div class="architect-portrait-frame" data-portrait="zack">
        <img class="architect-portrait architect-portrait-zack" src="assets/zack-portrait.jpg" alt="Portrait of Zackary Pond outdoors" loading="eager" decoding="async">
        <img class="architect-portrait architect-portrait-avatar" src="assets/zack-panda-avatar.png" alt="Zack’s panda warrior avatar with blue magical runes" loading="eager" decoding="async" aria-hidden="true">
      </div>
      <div class="architect-toggle" role="group" aria-label="Choose portrait"><button class="is-active" type="button" data-choose-portrait="zack" aria-pressed="true">Zack</button><button type="button" data-choose-portrait="avatar" aria-pressed="false">Avatar</button></div>
      <p class="architect-portrait-caption" id="architectPortraitCaption">THE DEVELOPER</p>
    </div>
    <div class="architect-social-panel"><span class="eyebrow">SOCIALS</span><div class="architect-social-links">
      <a href="https://zdp35nauedu.itch.io/" target="_blank" rel="noopener noreferrer" aria-label="Zack's games on itch.io"><span class="architect-social-symbol" aria-hidden="true">✦</span><span>itch.io</span></a>
      <a href="https://www.linkedin.com/in/zackary-pond-50795b271/" target="_blank" rel="noopener noreferrer" aria-label="Zack on LinkedIn"><span class="architect-social-symbol" aria-hidden="true">in</span><span>LinkedIn</span></a>
      <a href="https://www.youtube.com/@lokiol-g2q" target="_blank" rel="noopener noreferrer" aria-label="Zack's YouTube gaming montages"><span class="architect-social-symbol" aria-hidden="true">▶</span><span>YouTube</span></a>
    </div><p class="architect-social-note">Every video on YouTube was made with my Game Studio software.</p></div>
  </aside>
</section>
</div>`;
        const frame = main.querySelector('.architect-portrait-frame');
        const caption = main.querySelector('#architectPortraitCaption');
        main.querySelectorAll('[data-choose-portrait]').forEach(button => button.addEventListener('click', () => {
            const choice = button.dataset.choosePortrait;
            frame.dataset.portrait = choice;
            frame.querySelector('.architect-portrait-zack').setAttribute('aria-hidden', String(choice !== 'zack'));
            frame.querySelector('.architect-portrait-avatar').setAttribute('aria-hidden', String(choice !== 'avatar'));
            main.querySelectorAll('[data-choose-portrait]').forEach(el => { const active = el === button; el.classList.toggle('is-active', active); el.setAttribute('aria-pressed', String(active)); });
            caption.textContent = choice === 'zack' ? 'THE DEVELOPER' : 'THE AVATAR';
        }));
};
