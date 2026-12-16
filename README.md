# HWD Media — RU

Static website at https://hwdmedia.ru/, published by GitHub Pages from
`master` at the repository root. No installation or build command is required.

- `index.html`: company homepage, team and contact details.
- `engineering.html`: HWD Engineering — поддержка, модернизация и развитие ПО по подписке (цены, путь клиента, FAQ).
- `boomstream.html`: localized product overview, capabilities, use cases and integration resources.
- `assets/site.css`: shared responsive layout and light/dark themes.
- `assets/product.css`: styling for the product, HWD Engineering and privacy pages.
- `assets/engineering.css`: styling scoped to the HWD Engineering page (loaded after `product.css`).
- `assets/theme-init.js` and `assets/site.js`: theme preferences, language links,
  optional photo dialogs and the official Boomstream embed.
- `assets/team/`: supplied original team portraits.
- `privacy.html`: personal data policy of OOO HWD; `assets/consent.js`: cookie banner, loads Yandex Metrica only after consent.
- `404.html`, `sitemap.xml`, `robots.txt`, `favicon.ico`, `assets/og/`: error page, search engine files and link preview images.
- `CNAME`: custom domain; preserve it when editing the website.

The player uses Boomstream iframe SDK 1.5.0, automatic site theme matching and
`config.jsonp?title=0`. The product page and homepage keep the same localized video.
Language links on the product page point to its counterpart on the other domain.

Product descriptions are based on the official localized sources:

- https://boomstream.ru/
- https://boomstream.ru/online-video-platform
- https://boomstream.ru/live-broadcasting
- https://boomstream.ru/video-protection
- https://boomstream.ru/pay-per-view
- https://boomstream.ru/meet
- https://boomstream.ru/documentation/api

Before merging, check local links and assets, canonical/hreflang URLs, JavaScript
syntax, light/dark themes and responsive layouts. Also verify homepage navigation,
photo dialogs and the player when changing shared JavaScript.
