# V4 port

Source https://github.com/bchiang7/v4 and https://v4.brittanychiang.com/. See V4-LICENSE.txt. The original styled-component rules are adapted as nested CSS in app/globals.css. No original fonts or personal assets are bundled.

| Original | Next.js equivalent | Treatment |
|---|---|---|
| variables, GlobalStyle, mixins | globals.css, layout | Navy palette, 1600px main, 1000px sections, responsive gutters. Source Sans 3 and Fira Mono replace licensed fonts. |
| nav, menu | Navigation | 100/70px header, 75vw drawer capped at 400px, static V monogram, 100ms stagger |
| side, email, social, footer | layout | Fixed rails through 769px, mobile footer links |
| hero, about | page | Full viewport, 3:2 split, full-color portrait |
| featured, projects | Projects | Alternating 12-column overlap, mobile image backdrop, 7px card lift |
| contact, archive | page, archive/page | Centered email invitation and responsive table |
| ScrollReveal | Navigation | IntersectionObserver, 25% visibility, 20px rise over 500ms, 200ms default delay or 100ms per item. Reduced motion bypasses entrances. |
