# V219 runtime optimization

- Citadel: suspend frame scheduling outside viewport or hidden tab; resume on visibility; cache four shader uniform locations; disconnect observer on destroy.
- Realm: stop cursor particles and clear transient state when tab is hidden.
- Workshop: load model-viewer dependency only when a model exhibit is selected; explicitly lazy-load model assets in Workshop and project detail.
- Arena: existing inactive iframe removal retained; no changes to game state or fullscreen behavior.
- No changes to artwork, models, CSS or embedded exhibit files.
- Syntax checked; live browser navigation blocked by environment. No measured performance claims.
