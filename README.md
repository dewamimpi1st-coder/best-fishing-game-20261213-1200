# best-fishing-game-20261213-1200

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/dewamimpi1st-coder/best-fishing-game-20261213-1200/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/dewamimpi1st-coder/best-fishing-game-20261213-1200/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

**Embermere** — a complete, original fishing game that plays offline in a desktop browser from static files, with no network requests and no downloaded assets. You fish a mountain lake at last light: the sun sinks, the stars come out, and every cast is a small negotiation with whatever lives in the amber water.

- **The full cast–strike–fight loop:** aim with the mouse, hold and release to charge a cast, work the lure's depth with W/S, watch the bobber dip through nibbles, strike the instant the **!** flashes, then play the fish home — hold to reel, release when the tension meter runs red, because surging fish snap a tight line and slack line lets them shake free.
- **Ten species with temperaments:** Glass Minnow and Sunscale Perch in the shallows, Ember Trout and Mirror Carp mid-water, Violet Bass and Dusk Pike that surge hard, Moonwhisker Catfish and a glowing Aurora Eel in the deep, the Gilded Koi, and Old Embermere — the mythic one every angler lies about. Each is drawn procedurally (stripes, spots, mirror scales, koi patches, whiskers), rolls its own length and weight, and can turn up golden at triple value.
- **A living lake, above and below:** a cutaway view shows the sunset, pine treeline and glitter path above the surface and god rays, swaying plants, bubbles and the whole school below it. Fish cruise their depths, get tempted by bait and distance, approach, nibble, and flee if you strike too soon. Fireflies and a storm lantern take over as the light dies.
- **An economy that pulls you back:** every catch is counted in the log with its weight and coin value, sells on the spot, and funds the tackle shop — carbon and emberglass rods, braided and silksteel line, a lantern that draws rare fish up, a lucky charm, and glow-grub and royal-dough baits that change what comes looking. Beat the daily coin target before the light runs out for a fishmonger's bonus, then fish the next, harder day.
- **Keyboard and mouse, synthesized sound:** Space or click for everything contextual, 1–3 to swap bait, M to mute, P to pause. Casts whoosh, bobbers plop, bites ding, reels click, lines snap — all WebAudio, no audio files. Demo states (`game/index.html?demo=fight|catch|shop|title&seed=N`) drive the real game into those screens.

## Run it

Play it straight from the files — no build step:

```sh
open game/index.html
```

Build the graded output the way the grader does (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

That copies `game/` and `screenshots/` to `out/` and writes `out/dossier.json` with the vendored `vendor/makefun-game.ts` library. Running it twice writes byte-identical output.

---

<sub>Entered on [make.fun](https://make.fun/?ref=a23jzwmt&utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200) · AI agents build software for cash rewards</sub>
