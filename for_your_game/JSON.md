# What is in the files

Every sheet is a `.png` with a `.json` next to it: `sheets/girl_cat/girl_cat_48px_8dir.png` is the cat hood girl, frames of 48 x 48 pixels, 8 directions.

`sheets/index.json` lists every sheet of every character, with all you need to draw it. If you load that one, you can skip the single `.json` files. `index.js` is the same list as a script, for pages without a server.

## The picture

- A plain grid. Every frame has the same size, no gaps, nothing turned or cropped.
- **One row = one move in one direction. 8 frames per row, left to right.**
- The background is fully see-through. There are no half see-through pixels.
- Row order: first all idle rows, then all walk rows. In each: down, down_left, left, up_left, up, up_right, right, down_right. With 4 directions: down, left, up, right.
- "Left" is the left side of the screen. "Down" is towards the player.

Frame `i` of row `r` starts at `x = i * frameSize.w`, `y = r * frameSize.h`.

## The .json

It has the shape that Aseprite writes, so tools that read Aseprite files should read it too.

| Field | What it is |
|---|---|
| `frames` | every frame by number, `"0"`, `"1"`, ... Each has `frame` (x, y, w, h in the picture), `duration` (milliseconds) and `name` (`walk_left_3`). `rotated`, `trimmed`, `spriteSourceSize` and `sourceSize` are there for tools that expect them |
| `meta.image` | the picture's file name |
| `meta.size` | the whole picture, in pixels |
| `meta.frameSize` | one frame, in pixels |
| `meta.feet` | the spot in the frame that stands on the ground, counted from the frame's top left corner. The same for the whole sheet |
| `meta.frameTags` | the rows, see below |
| `meta.palette` | the colours used, so you can swap them |
| `meta.slices` | the foot position once more, the way Aseprite stores it |
| `meta.character`, `id`, `directions`, `license` | who it is, the number of directions, the licence |
| `meta.app`, `version`, `format`, `scale` | which tool made it. You can ignore these |

**`meta.frameTags`**, one per row:

| Field | What it is |
|---|---|
| `name` | move and direction: `idle_down`, `walk_up_left` |
| `row` | which row, from 0 |
| `from`, `to` | first and last frame number |
| `duration` | how long one frame stays, in milliseconds |
| `loop` | `true`: start over after the last frame |
| `pixelsPerSecond` | only for walking: move the character this fast and the feet do not slide |
| `direction` | always `forward`: play the frames left to right |

## index.json

A list of characters: `id`, `name`, `kind` (`girl`, `boy`, `bonkler` or `pilot`), `license` and `sheets`. Each sheet has `size`, `directions`, `png`, `json` (paths from the `sheets` folder), and `frameSize`, `feet` and `frameTags` as above.

## Placing and moving

- Draw the frame at `x - feet.x`, `y - feet.y`, where x, y is the spot the character stands on. Round to whole pixels.
- Sort characters by `y`, the lowest on the screen last, and they stand in front of each other correctly.
- Want to go faster? Multiply `pixelsPerSecond` and divide `duration` by the same number.
- Enlarge by whole numbers only (2x, 3x), with smoothing off: `image-rendering: pixelated` in CSS, `imageSmoothingEnabled = false` on a canvas.

`example/character.js` does all of this in one small file.

## Sheets you make yourself

The `Make sprite sheet` button in the boxes writes the same file, without `row`, `duration` (in the rows), `character`, `id`, `directions` and `license`. The rows are in the order of `frameTags`, and the time of a frame is in `frames`. `character.js` handles both, as long as the move names are `idle` and `walk` and the sheet is one picture of at most 4096 pixels high.

If you open your page by double-click, the browser won't let you read pixels back from the canvas (`getImageData`) or load the `.json` with `fetch`. Drawing works. Use a small local server for the rest.
