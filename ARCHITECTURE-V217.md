# V217 architecture

Root HTML entry points and asset URLs remain stable. Stylesheets retain their original cascade order. Each interior HTML page loads its own classic-script page handler, followed by the shared interior bootstrap. Shared helpers remain in the bootstrap and are passed explicitly to handlers. No bundler or module server is required.

- `data/projects.js`: existing project dataset.
- `scripts/core/`: interior shell, shared helpers, travel transitions.
- `scripts/pages/`: individual page handlers and homepage.
- `scripts/components/`: featured carousel code.
- `scripts/rendering/`: Citadel renderer.
- `styles/core/`: global styles and theme tokens.
- `styles/components/`: header, ornaments, shared theme interface.
- `styles/pages/`: Arena and shared interior styles (not yet split by realm, to preserve cascade).
- `assets/`: unchanged, including embedded exhibits.

Validation: Node syntax checks, root HTML script/style references, relocated CSS asset references, byte equality of all original assets. Browser navigation blocked by environment policy; visual and interactive regression tests remain pending. Older README entries describe historical versions.
