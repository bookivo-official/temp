# Reference comparison and release checks

The target was the logged-out Patreon public website and the supplied December 3 audit. The recording shows the local build. The artwork and data come from the accompanying licensed footage and original generated fixtures.

## What was compared

- Desktop navigation, its white expanded surface, inverted active capsule, transparent hero state and compact symbol after scrolling.
- The homepage section sequence, pale-blue creator collage, quote placement, creative-control composition, community and earnings sections, central account card and five-column footer.
- The public account, search, creator-profile and membership entry points.
- In separate Chrome sessions, the cursor moved across each desktop menu in 16 increments with 24 ms between steps, followed by a 320 ms settling interval. The reference label layers declared 500 ms vertical motion and the outlined pill fill declared 250 ms. The local CSS implements both transitions. Raw reference observations are in the three reference JSON files.
- The local browser pass covered privacy dismissal, matching and empty search, keyboard dismissal and focus return, post filtering, browser history, account and membership previews, reduced-motion playback, breakpoint changes, footer disclosures and the pricing and product anchors. The exact front-end destinations visited and observed console/network errors are in checks.json.

## Differences that remain

The composition, navigation behavior and measured timing values were compared at selected viewports. This is a frontend recreation. Campaigns use four stock excerpts and two generated hero images. The display font is the redistributable DM Sans variable font. The creator directory uses five fictional profiles. Campaign duration, swipe threshold, pointer activation zone and easing curves are implementation choices where the reference audit supplied no exact measurement. The reference and local source media differ, so a screenshot pixel difference would also measure the asset substitution.

Public help, integrations, mobile and company pages provide a smaller local content set or link to the official destination. Account, payment, gifting and moderation actions stop at local previews. External checkout, provider authentication, private dashboards, all devices and every animation frame were outside the browser checks.
