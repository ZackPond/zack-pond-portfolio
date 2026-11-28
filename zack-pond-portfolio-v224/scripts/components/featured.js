(() => {
    'use strict';
    const slides = [
        {
            id: 'lantern', title: 'LANTERN DRIFT', kind: 'GAME DESIGN', description: 'Navigate a swamp boat through shifting tides, collecting lanterns while avoiding alligators and sandbars.', image: 'assets/lantern.svg'
        },
        {
            id: 'paradox', title: 'PROJECT PARADOX', kind: 'GODOT GAME', description: 'An original Godot game project, developed for interactive play and presented in the itch.io collection.', image: 'assets/paradox.svg'
        },
        {
            id: 'shorts', title: 'SHORTS CLIP STUDIO', kind: 'SOFTWARE & MEDIA', description: 'A custom workflow for reviewing, selecting and preparing short-form gaming and media clips.', image: 'assets/shorts.svg'
        },
        {
            id: 'security', title: 'SECURITY OPERATIONS PLATFORM', kind: 'SOFTWARE & SYSTEMS', description: 'An evolving management application for property monitoring, department workflows and operational information.', image: 'assets/security.svg'
        }
    ];
    const dots = [...document.querySelectorAll('.featured-dots button')], img = document.getElementById('featureImage'), title = document.getElementById('featureTitle'), desc = document.getElementById('featureDescription'), kind = document.getElementById('featureEyebrow'), link = document.getElementById('featureLink');
    if (!dots.length || !img || !title || !desc || !kind || !link)
        return;
    function show(i) { const s = slides[(i + slides.length) % slides.length]; img.src = s.image; img.alt = 'Concept illustration for ' + s.title; title.textContent = s.title; desc.textContent = s.description; kind.textContent = 'FEATURED PROJECT · ' + s.kind; link.href = 'project.html?id=' + encodeURIComponent(s.id); dots.forEach((d, j) => { d.classList.toggle('active', i === j); d.setAttribute('aria-pressed', String(i === j)); }); }
    dots.forEach((dot, i) => { dot.addEventListener('click', () => show(i)); dot.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + dots.length) % dots.length;
        dots[next].focus();
        show(next);
    } }); });
    show(0);
})();
