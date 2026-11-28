window.PortfolioPages = window.PortfolioPages || {};

window.PortfolioPages["projects"] = ({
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
        const c = cats[kind];
        main.innerHTML = realmHeading('ALL PROJECTS', 'The Archives', c ? c[2] : 'Explore the projects behind the realm.') + cards(c ? D.projects.filter(p => p.category === kind) : D.projects);
};
