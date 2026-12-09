# Marketing recovery after machine resets

## Restored now

- service advertisement drafts in EN, PL, DE, FR and ES; historical PL/EN source preserved
- WhatsApp first-reply template
- quote-request field list
- deterministic offline generator
- generated review pack and machine-readable connector status
- CI guard that refuses paid or automatic publication settings

## Verified topology

- HP is the primary management and approval machine.
- MSI is a separate worker and future offline-agent host.
- Lenovo remains a separate Windows and MT5 workstation. Its SSH timeout is investigated independently.
- Google Drive is evidence and backup, not runtime source of truth.
- GitHub is the versioned source for the public Profito site and this marketing pack.

## Connector state

- GitHub Pages: public HTTPS200 verified on 9 December 2026; https://mattmurz.github.io/profito-systems.github.io/ (deployment 48360434758, job 148505183096).
- Google Drive: verified evidence source
- Telegram: historical approval evidence; current marketing approval path has not been verified. Reuse an existing authorized bot if applicable.
- Gemini: concept and responsibility were documented, but no verified post-reset API configuration exists
- Jotform and Gmail: planned lead intake and notifications, not yet verified after reset
- Google Ads: publishing disabled; no campaign or budget action is performed by this repository

## Safe activation order

1. Generate and review the pack locally with `npm run marketing:generate`.
2. Confirm the published business email and the verified portfolio URL are present in the generated pack; both are now configured. Manual approval is still required before external publication.
3. If Telegram approval is needed, first verify the existing approved HP bot and its owner contract. Do not rebuild or rotate credentials merely because this historical recovery note mentions a reset.
4. Verify Jotform and Gmail with one low-data test submission.
5. Optionally connect Gemini only for draft generation, with human approval still required.
6. Configure an advertising account only after the complete dry run is accepted.

## Do not change yet

Do not publish ads, enable paid campaigns, rotate machine keys, or alter Lenovo services, firewall rules, scheduled tasks, watchdogs, or autosync until their separate verification is complete.
