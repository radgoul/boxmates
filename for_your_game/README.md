# Boxmates in your own game

Walking pixel characters from Toybox Closet, BROBOX and BONKBOX for 2D games, and how to make or change them.

## The quick way
1. Open `example/index.html` and walk around with the arrow keys.
2. Take a character out of `sheets/`: a picture (PNG) and a small text file (JSON) that says where every frame is.
3. Copy `example/character.js` into your game, or load the sheet with your own engine. `JSON.md` explains every field.

## Make your own character
No code needed. Open a box, dress somebody up, then:
- Toybox Closet and BROBOX: Settings > Save files > Make sprite sheet
- BONKBOX: Save > Make sprite sheet, for the Bonkler or for the pilot

You choose the frame size (16 to 256 pixels, or your own), 1 to 64 directions, how far above the camera is, which moves, how many frames, how many colors, a dark outline and a bigger head. 48 and 64 pixels look best. At 16 only the hair and the main colors are left.

Want a 3D model instead? Save files also has .glb and .vrm, with skeleton and moves.

## Change things

| I want to change | Easiest | In the source (`Boxmates-3.10-source.zip`) |
|---|---|---|
| Clothes, hair, colors, skin | in the box, then make a new sheet | |
| Frame size, directions, outline | in Make sprite sheet | `moves/sprites/ui.js` for the choices, `moves/sprites/sprites.js` for the drawing |
| A few pixels | any pixel editor. Keep the picture the same size and the JSON still fits | |
| Add a piece of clothing | drop a .glb into the box (Add your own) | save it as `girls/addons/<kind>__<Name>.glb` (or `boys/addons/`) and run `python build_all.py`. `girls/AGENTS.md` has all sizes, bones and rules |
| Take a piece out | | `girls/settings.json` or `boys/settings.json`, `remove` |
| Add a move | Add a move, takes .fbx, .bvh, .vrma or .glb | `moves/moves3.js` for hand-made ones, see `moves/MAKE_A_MOVE.md` |
| Themes of Surprise me | | `girls/src/themes.js`, colors in `girls/src/colors.js`. Same for `boys/` |
| Eyes, mouths, tattoos | | `girls/src/face.js` and pictures in `girls/data/textures/` |
| A Bonkler head, body, weapon or shield | | a line in `bonk/src/made1.js` or `made2.js`, then `python bonk/build.py --one`. `bonk/README.md` has the sizes |
| Bonkler armor, places, faces | | `arms.js`, `places.js`, `faces.txt` in `bonk/src/` |
| Music | | the songs are plain text: `src/music.js` in `girls/`, `boys/` and `bonk/` |

`girls/AGENTS.md` is written so that an AI can follow it too: give it that file and say which piece you want.

## Licence
Pick one: the [Viral Public License](LICENSE.txt) (copyleft, what you make with it stays free too) or the [Goulicense](GOULICENSE.txt) (do whatever the fuck you want). A few things by other people keep their own terms, see [LICENSE_PLAIN_WORDS.md](LICENSE_PLAIN_WORDS.md).
