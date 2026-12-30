# Hoop IQ 🏀

Free, ad-free basketball games for phone and computer: 11 games, 4 difficulties, a daily challenge and a 3D arena.

**Play it:** https://bennekhanevich-commits.github.io/hoop-iq/

On Android, open it in Chrome and choose **Add to Home screen** or **Install app** to use it like an app. After the first visit it also works offline (player photos appear offline once you have seen them).

## The games

Trivia Quiz · Stat Math · Guess the Number · Team Colors · Shot Clock (3D) · Who Am I? · Timeline · Name That Jumper · Hoop Connections · Deep Cuts · True or False Blitz

On a computer you can play with the keyboard: `1`–`4` to answer, `Enter` for next, `H` for a hint, `Space` to shoot and `Esc` to close a game.

## How the code is organised

| Where | What |
| --- | --- |
| `src/index.html`, `src/styles.css` | The page and its look |
| `src/js/` | The game code, one file per game. The files are joined in number order, so they share one scope |
| `photos/` | Player photos |
| `build.mjs` | Joins everything together |
| `index.html` | Built website. Don't edit it by hand |
| `Hoop-IQ.html` | Built single file with photos inside. Download it and open it in any browser |
| `tests/` | Automatic checks, also run on GitHub for every change |
| `archive/` | The first app version |

No libraries and nothing to install except [Node.js](https://nodejs.org):

```
node build.mjs
node --test tests/
```

## Photos and names

Player photos come from Wikimedia Commons under Creative Commons licenses or the public domain. Each photo's author, source and license is listed in the game under **Photo credits** and in `src/js/09-guess-number.js`. Photos keep their own licenses.

Hoop IQ is a fan-made game. It is not affiliated with any league, team or player.
