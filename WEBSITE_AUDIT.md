# Website audit & implementation notes

## Current route map

| Route | Purpose / current content | Existing interactions retained |
|---|---|---|
| `/` | Brand introduction, featured programmes, latest-news area and contact section | Programme/news Swiper carousels; links to contact and radio player |
| `/about` | About, vision, mission and station story | Scroll-reveal content |
| `/Programs` | Programme catalogue and category tabs | Category filtering, programme detail overlay, carousel |
| `/News` | News catalogue and category tabs | Category filtering, article detail overlay, carousel |
| `/contact` | Contact information and map embed | Email/telephone links and map |

Routes use Vue Router history mode and lazy-load the secondary pages. Shared navigation and footer are componentized. The radio player lives at the application root, outside `RouterView`, so route navigation does not recreate its audio element.

## Design and functionality changes

- Replaced separate desktop/mobile navigation presentations with a single responsive, keyboard-operable navigation component.
- Added a shared editorial footer, links to all page routes and direct contact actions.
- Added responsive styles for the navigation, player, footer, cards and modal surfaces; hover effects honor reduced-motion preferences.
- Fixed detail overlays to close on backdrop/close action, use a viewport-sized responsive surface, and avoid accidental close when interacting inside.
- Replaced unstable random ordering in the “more” card list with stable ordering.
- Added Arabic document language/direction, page titles, description and Open Graph defaults. Route changes update the title.
- Added a persistent, user-initiated audio player with volume and connection state. Set `VITE_RADIO_STREAM_URL` to the station's actual HTTP(S) Icecast/SHOUTcast stream URL to enable playback. A frequency such as 88.1 FM is not a streaming URL.

## Audit findings / outstanding dependencies

- The project has five routes listed above; no article detail route, API integration, CMS or database is present in this checkout. Existing catalogues are locally defined demo content and several programme/news visuals are served from third-party image hosts.
- A real stream URL has not been supplied, so live playback cannot be verified. The player correctly remains OFFLINE and does not autoplay until configured.
- Contact values and social account URLs in legacy content should be confirmed by the station before production publication. The contact page includes a third-party map embed.
- The existing `AboutBG.png` is unusually large (roughly 28 MB in the production bundle); optimize/replace it with a modern, compressed asset before public launch. Some other large homepage graphics also merit conversion/compression.
- No dedicated automated browser/device test suite is configured. Validate the deployed routes, actual stream, links, and representative mobile/tablet/desktop layouts before release.
