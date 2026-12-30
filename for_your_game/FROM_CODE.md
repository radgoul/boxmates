# Letting players wear their own box character

**Short answer:** Toybox Closet and BROBOX can do it since 3.0. BONKBOX can't yet: there a player makes a sheet by hand (`Make sprite sheet`) and your game takes the PNG and JSON as an upload.

## Why it needs the box
The sheet is photographed from the 3D character, so somebody has to load the clothes, the moves and three.js. The sprite maker itself is only about 50 KB of code, but on its own it has nothing to photograph. The short way is to put the box in your page as an `<iframe>` and ask it for a sheet with `postMessage`. Your game needs no 3D code.

## How it works
```js
// the box says {boxmates: 'ready'} when it can start
box.contentWindow.postMessage({ boxmates: 'make', id: 1, size: 48, directions: 8, moves: ['Idle', 'Walk'] }, BOX_ORIGIN);

addEventListener('message', e => {
  if (e.source != box.contentWindow || e.data.boxmates != 'sheet') return;   // or 'error', with a message
  hero = new Character(URL.createObjectURL(e.data.png), e.data.json);
});
```
- Without `look` it takes what the player is wearing in the box right now: show the box, let them dress up, then ask.
- The answer also has `look`, a short text that describes the outfit. Save that and send it along next time as `look`, and the same character comes back.
- The JSON is the one from [JSON.md](JSON.md), so `example/character.js` can use it as it is.

## Measured
In a test browser on a PC, from a server on the same PC:

| | |
|---|---|
| Loaded until the box is ready | about 10 MB, 4 seconds without a real internet connection in between |
| Extra for a different outfit | about 0.6 MB |
| One sheet, 48 px, idle and walk, 8 directions | 23 seconds |
| The same with 4 directions | 11 seconds |

That browser drew without a graphics card, so a normal PC should be faster. How much, and how long a phone takes, is not measured. Make the sheet once and store it, not at every start.

## What is left to do
Small:
- The same for BONKBOX (it has its own way of dressing).
- Band shirts: the answer names their makers in `meta.credits`. A game should refuse a sheet that has credits it can't honour.

Bigger:
- Smaller download. Everything a player might wear comes with the box; a version for one look only would have to be made.
- Making sheets on a server, so players wait less and nobody can send in a picture of their own. That needs a browser running there.
- In a game with other players, don't trust the picture a player sends. Send the `look` around instead, or make the sheet on the server.
