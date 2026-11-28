window.PortfolioPages = window.PortfolioPages || {};

window.PortfolioPages["contact"] = ({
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
        document.body.classList.add('gateway-viewport-page');
        main.innerHTML = realmHeading('GET IN TOUCH', 'The Gateway', 'Have a question, an opportunity, or a project in mind? Reach out through the form or connect on LinkedIn.') + `
<div class="gateway-environment">
<section class="gateway-stage" aria-label="Animated magical gateway">
  <div class="gateway-portal-scene" aria-hidden="true">
    <div class="gateway-portal-halo"></div>
    <div class="gateway-portal-ring"></div>
    <div class="gateway-portal-core"></div>
    <div class="gateway-portal-stars"></div>
    <div class="gateway-portal-arcs"></div>
    <div class="gateway-portal-particles"><i style="--i:0;--angle:0.00deg;--radius:28%;--size:2px;--dur:3s;--delay:-0.00s"></i><i style="--i:1;--angle:137.51deg;--radius:69%;--size:3px;--dur:4s;--delay:-0.37s"></i><i style="--i:2;--angle:275.02deg;--radius:66%;--size:4px;--dur:5s;--delay:-0.74s"></i><i style="--i:3;--angle:412.52deg;--radius:63%;--size:5px;--dur:6s;--delay:-1.11s"></i><i style="--i:4;--angle:550.03deg;--radius:60%;--size:2px;--dur:7s;--delay:-1.48s"></i><i style="--i:5;--angle:687.54deg;--radius:57%;--size:3px;--dur:8s;--delay:-1.85s"></i><i style="--i:6;--angle:825.05deg;--radius:54%;--size:4px;--dur:9s;--delay:-2.22s"></i><i style="--i:7;--angle:962.56deg;--radius:51%;--size:5px;--dur:3s;--delay:-2.59s"></i><i style="--i:8;--angle:1100.06deg;--radius:48%;--size:2px;--dur:4s;--delay:-2.96s"></i><i style="--i:9;--angle:1237.57deg;--radius:45%;--size:3px;--dur:5s;--delay:-3.33s"></i><i style="--i:10;--angle:1375.08deg;--radius:42%;--size:4px;--dur:6s;--delay:-3.70s"></i><i style="--i:11;--angle:1512.59deg;--radius:39%;--size:5px;--dur:7s;--delay:-4.07s"></i><i style="--i:12;--angle:1650.10deg;--radius:36%;--size:2px;--dur:8s;--delay:-4.44s"></i><i style="--i:13;--angle:1787.60deg;--radius:33%;--size:3px;--dur:9s;--delay:-4.81s"></i><i style="--i:14;--angle:1925.11deg;--radius:30%;--size:4px;--dur:3s;--delay:-5.18s"></i><i style="--i:15;--angle:2062.62deg;--radius:71%;--size:5px;--dur:4s;--delay:-5.55s"></i><i style="--i:16;--angle:2200.13deg;--radius:68%;--size:2px;--dur:5s;--delay:-5.92s"></i><i style="--i:17;--angle:2337.64deg;--radius:65%;--size:3px;--dur:6s;--delay:-6.29s"></i><i style="--i:18;--angle:2475.14deg;--radius:62%;--size:4px;--dur:7s;--delay:-6.66s"></i><i style="--i:19;--angle:2612.65deg;--radius:59%;--size:5px;--dur:8s;--delay:-7.03s"></i><i style="--i:20;--angle:2750.16deg;--radius:56%;--size:2px;--dur:9s;--delay:-7.40s"></i><i style="--i:21;--angle:2887.67deg;--radius:53%;--size:3px;--dur:3s;--delay:-7.77s"></i><i style="--i:22;--angle:3025.18deg;--radius:50%;--size:4px;--dur:4s;--delay:-8.14s"></i><i style="--i:23;--angle:3162.68deg;--radius:47%;--size:5px;--dur:5s;--delay:-8.51s"></i><i style="--i:24;--angle:3300.19deg;--radius:44%;--size:2px;--dur:6s;--delay:-8.88s"></i><i style="--i:25;--angle:3437.70deg;--radius:41%;--size:3px;--dur:7s;--delay:-9.25s"></i><i style="--i:26;--angle:3575.21deg;--radius:38%;--size:4px;--dur:8s;--delay:-9.62s"></i><i style="--i:27;--angle:3712.72deg;--radius:35%;--size:5px;--dur:9s;--delay:-9.99s"></i><i style="--i:28;--angle:3850.22deg;--radius:32%;--size:2px;--dur:3s;--delay:-10.36s"></i><i style="--i:29;--angle:3987.73deg;--radius:29%;--size:3px;--dur:4s;--delay:-10.73s"></i><i style="--i:30;--angle:4125.24deg;--radius:70%;--size:4px;--dur:5s;--delay:-11.10s"></i><i style="--i:31;--angle:4262.75deg;--radius:67%;--size:5px;--dur:6s;--delay:-11.47s"></i><i style="--i:32;--angle:4400.26deg;--radius:64%;--size:2px;--dur:7s;--delay:-11.84s"></i><i style="--i:33;--angle:4537.76deg;--radius:61%;--size:3px;--dur:8s;--delay:-12.21s"></i><i style="--i:34;--angle:4675.27deg;--radius:58%;--size:4px;--dur:9s;--delay:-12.58s"></i><i style="--i:35;--angle:4812.78deg;--radius:55%;--size:5px;--dur:3s;--delay:-12.95s"></i><i style="--i:36;--angle:4950.29deg;--radius:52%;--size:2px;--dur:4s;--delay:-13.32s"></i><i style="--i:37;--angle:5087.80deg;--radius:49%;--size:3px;--dur:5s;--delay:-13.69s"></i><i style="--i:38;--angle:5225.30deg;--radius:46%;--size:4px;--dur:6s;--delay:-14.06s"></i><i style="--i:39;--angle:5362.81deg;--radius:43%;--size:5px;--dur:7s;--delay:-14.43s"></i><i style="--i:40;--angle:5500.32deg;--radius:40%;--size:2px;--dur:8s;--delay:-14.80s"></i><i style="--i:41;--angle:5637.83deg;--radius:37%;--size:3px;--dur:9s;--delay:-15.17s"></i><i style="--i:42;--angle:5775.34deg;--radius:34%;--size:4px;--dur:3s;--delay:-15.54s"></i><i style="--i:43;--angle:5912.84deg;--radius:31%;--size:5px;--dur:4s;--delay:-15.91s"></i><i style="--i:44;--angle:6050.35deg;--radius:28%;--size:2px;--dur:5s;--delay:-16.28s"></i><i style="--i:45;--angle:6187.86deg;--radius:69%;--size:3px;--dur:6s;--delay:-16.65s"></i><i style="--i:46;--angle:6325.37deg;--radius:66%;--size:4px;--dur:7s;--delay:-17.02s"></i><i style="--i:47;--angle:6462.88deg;--radius:63%;--size:5px;--dur:8s;--delay:-17.39s"></i><i style="--i:48;--angle:6600.38deg;--radius:60%;--size:2px;--dur:9s;--delay:-17.76s"></i><i style="--i:49;--angle:6737.89deg;--radius:57%;--size:3px;--dur:3s;--delay:-18.13s"></i><i style="--i:50;--angle:6875.40deg;--radius:54%;--size:4px;--dur:4s;--delay:-18.50s"></i><i style="--i:51;--angle:7012.91deg;--radius:51%;--size:5px;--dur:5s;--delay:-18.87s"></i><i style="--i:52;--angle:7150.42deg;--radius:48%;--size:2px;--dur:6s;--delay:-19.24s"></i><i style="--i:53;--angle:7287.92deg;--radius:45%;--size:3px;--dur:7s;--delay:-19.61s"></i><i style="--i:54;--angle:7425.43deg;--radius:42%;--size:4px;--dur:8s;--delay:-19.98s"></i><i style="--i:55;--angle:7562.94deg;--radius:39%;--size:5px;--dur:9s;--delay:-20.35s"></i><i style="--i:56;--angle:7700.45deg;--radius:36%;--size:2px;--dur:3s;--delay:-20.72s"></i><i style="--i:57;--angle:7837.96deg;--radius:33%;--size:3px;--dur:4s;--delay:-21.09s"></i><i style="--i:58;--angle:7975.46deg;--radius:30%;--size:4px;--dur:5s;--delay:-21.46s"></i><i style="--i:59;--angle:8112.97deg;--radius:71%;--size:5px;--dur:6s;--delay:-21.83s"></i><i style="--i:60;--angle:8250.48deg;--radius:68%;--size:2px;--dur:7s;--delay:-22.20s"></i><i style="--i:61;--angle:8387.99deg;--radius:65%;--size:3px;--dur:8s;--delay:-22.57s"></i><i style="--i:62;--angle:8525.50deg;--radius:62%;--size:4px;--dur:9s;--delay:-22.94s"></i><i style="--i:63;--angle:8663.00deg;--radius:59%;--size:5px;--dur:3s;--delay:-23.31s"></i><i style="--i:64;--angle:8800.51deg;--radius:56%;--size:2px;--dur:4s;--delay:-23.68s"></i><i style="--i:65;--angle:8938.02deg;--radius:53%;--size:3px;--dur:5s;--delay:-24.05s"></i><i style="--i:66;--angle:9075.53deg;--radius:50%;--size:4px;--dur:6s;--delay:-24.42s"></i><i style="--i:67;--angle:9213.04deg;--radius:47%;--size:5px;--dur:7s;--delay:-24.79s"></i><i style="--i:68;--angle:9350.54deg;--radius:44%;--size:2px;--dur:8s;--delay:-25.16s"></i><i style="--i:69;--angle:9488.05deg;--radius:41%;--size:3px;--dur:9s;--delay:-25.53s"></i><i style="--i:70;--angle:9625.56deg;--radius:38%;--size:4px;--dur:3s;--delay:-25.90s"></i><i style="--i:71;--angle:9763.07deg;--radius:35%;--size:5px;--dur:4s;--delay:-26.27s"></i></div>
  </div>
</section>
<section class="gateway-layout" aria-label="Contact Zackary Pond">
  <div class="gateway-correspondence">
    <span class="eyebrow">SEND A MESSAGE</span>
    <h2>Start a conversation</h2>
    <p>I'd love to hear about opportunities in game development, gameplay programming, software engineering, or interactive media. Fill out the form below and your message will be delivered to my inbox.</p>
    <form class="gateway-form" action="https://formsubmit.co/pandabearzp@gmail.com" method="POST" accept-charset="UTF-8">
      <input type="hidden" name="_subject" value="New message from Zack Pond Portfolio">
      <input type="hidden" name="_template" value="table">
      <div class="gateway-honeypot" aria-hidden="true"><label for="gateway-website">Leave this blank</label><input id="gateway-website" type="text" name="_honey" tabindex="-1" autocomplete="off"></div>
      <div class="gateway-form-row">
        <label>YOUR NAME <input type="text" name="name" placeholder="Your name" autocomplete="name" maxlength="120" required></label>
        <label>YOUR EMAIL <input type="email" name="email" placeholder="you@example.com" autocomplete="email" maxlength="254" required></label>
      </div>
      <label>SUBJECT <input type="text" name="subject" placeholder="What would you like to discuss?" maxlength="160" required></label>
      <label>MESSAGE <textarea name="message" rows="7" placeholder="Tell me a little about your project, question, or opportunity…" maxlength="8000" required></textarea></label>
      <button class="cta gateway-send" type="submit">Send message ↗</button>
      <p class="gateway-privacy">Your message is processed by FormSubmit and forwarded by email. You'll be taken to a submission confirmation page.</p>
    </form>
  </div>
  <aside class="gateway-connections" aria-label="Professional connections and résumé">
    <div class="gateway-connection-item">
      <span class="eyebrow">PROFESSIONAL CONNECTIONS</span>
      <p>Prefer LinkedIn?</p>
      <a class="cta gateway-link" href="https://www.linkedin.com/in/zackary-pond-50795b271/" target="_blank" rel="noopener noreferrer">Message me on LinkedIn ↗</a>
    </div>
    <div class="gateway-connection-item">
      <span class="eyebrow">MY BACKGROUND</span>
      <p>Education, development experience, and technical skills.</p>
      <a class="cta alt-cta gateway-link" href="assets/Zackary_Pond_Resume.pdf" download="Zackary_Pond_Resume.pdf">Download résumé ↓</a>
    </div>
  </aside>
</section>`;
};
