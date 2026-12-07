# Container Shipping in a Nutshell

An interactive, browser-based introduction to container shipping, plus the flashcard series that goes with it. It is split into nine numbered containers and a final game. Each container is a short read built around 2D models you can change: route finders, a stowage puzzle, queue and cost calculators. There are no quizzes.

The material is original, written from public sources such as UNCTAD, IMO, ISO, BIC, ICC, UNCITRAL, DCSA, the EU, the FMC, and carrier and canal publications. Each container lists its sources under "Go deeper". Market figures are dated where they appear and will age.

## What's inside

| Folder | Contents |
| --- | --- |
| [`course/`](course/) | The course as plain HTML pages, one per container. Start at `course/index.html`. |
| [`course/src/`](course/src/) | Sources for the course pages (shared `base.css` and `common.js`, plus one `.html`/`.js`/`.css` set per page). |
| [`cards/`](cards/) | The 31 flashcards as PNG (1080×1350) and the three carousel PDFs. |
| [`cards/src/`](cards/src/) | The Node + Playwright generator that renders the cards. |

### Course map

| Container | Page | Topic |
| --- | --- | --- |
| 1 | [Why the Box Won](course/m1.html) | From break-bulk to the standard box, and what it did to the cost of trade |
| 2 | [Chokepoints](course/m2.html) | Canals and straits, the shocks since 2020, what a detour costs |
| 3 | [The Ship](course/m3.html) | Ship size, physical limits, and speed as a fuel decision |
| 4 | [Stow the Bay](course/m4.html) | Bay, row and tier, and a stowage plan to fix |
| 5 | [The Box](course/m5.html) | Markings and check digits, box types, verified weights, packing |
| 6 | [Ports and Terminals](course/m6.html) | Berth queues, yards, demurrage and detention |
| 7 | [The Price of a Box](course/m7.html) | Costs, rate cycles, contracts and the spot market |
| 8 | [Who Runs the Ships](course/m8.html) | Concentration, the 2025 alliances, regulators |
| 9 | [Paper and Carbon](course/m9.html) | Incoterms, electronic bills of lading, carbon rules |
| 10 | [Run the Loop](course/m10.html) | Final game: run an Asia–Europe service for eight quarters |

## Viewing it

Open `course/index.html` in any modern browser. The pages are self-contained apart from Google Fonts (Geist) and, on containers 2, 6 and 9, GSAP from a CDN.

With GitHub Pages turned on for the `main` branch, the course is served at `https://emiliosolanes.github.io/container-shipping-in-a-nutshell/`.

## Rebuilding

Containers 1–3, 5, 6 and 8–10 and the home page are built from `course/src`:

```sh
python3 course/src/build.py m1     # writes course/m1.html; m0 writes course/index.html
```

Containers 4 and 7 are standalone files edited directly.

Flashcards (needs Node and `npm i playwright`):

```sh
node cards/src/cards.js            # all cards, into cards/src/out
node cards/src/cards.js 4 5.2      # only card group 4 and card 5.2
OUT=cards node cards/src/cards.js  # write over the PNGs in cards/
```

## License

[MIT](LICENSE), covering everything in this repo: code, text, flashcards and PDFs. Fonts (Geist, Anton, Big Shoulders, JetBrains Mono, via Google Fonts) and GSAP (via cdnjs) are loaded from their CDNs, not bundled here, and stay under their own licenses.
