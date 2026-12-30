// A walking character from a sprite sheet. Plain JavaScript, nothing else needed: copy this file and use it.
// Licence: VPL or Goulicense, your choice (LICENSE.txt, GOULICENSE.txt).
//
//   const hero = new Character('sheets/girl_cat/girl_cat_48px_8dir.png', data, { x: 100, y: 120 });
//   every frame:  hero.walk(right - left, down - up, seconds);   // 0, 0 = stand still
//                 hero.draw(ctx);
//
// data is the .json next to the picture (or one entry of sheets/index.json, which is shorter). See JSON.md.
// x and y are where the feet stand, in pixels of your game.
class Character {
  // angle on the screen: 0 = down (towards you), then turning to the right
  static ANGLES = { down: 0, down_right: 45, right: 90, up_right: 135, up: 180, up_left: 225, left: 270, down_left: 315 };

  constructor(picture, data, { x = 0, y = 0, speed = 1, facing = 'down' } = {}) {
    const m = data.meta || data;
    this.size = m.frameSize;            // { w, h } of one frame
    this.feet = m.feet;                 // the spot in the frame that stands on the ground
    this.rows = {};                     // 'walk_left' -> its row in the sheet
    // sheets you save in a box yourself have no row and duration in here: then they follow from the order and the first frame
    m.frameTags.forEach((t, i) => { this.rows[t.name] = { row: i, duration: data.frames?.[t.from].duration, ...t, frames: t.to - t.from + 1 }; });
    this.x = x; this.y = y;
    this.speed = speed;                 // 1 = as fast as his own steps. 2 = twice as fast, and his legs go twice as fast too
    this.move = 'idle'; this.dir = this.nearest(Character.ANGLES[facing]); this.time = 0;
    this.image = new Image(); this.ready = new Promise((ok, no) => { this.image.onload = () => ok(this); this.image.onerror = () => no(Error('No picture at ' + picture)); });
    this.image.src = picture;
  }

  get row() { return this.rows[this.move + '_' + this.dir] || Object.values(this.rows)[0]; }

  // the direction in the sheet closest to this angle. Exactly between two (diagonal on a 4 direction sheet): he keeps the one he has
  nearest(angle) {
    let best, least = 999;
    for (const d in Character.ANGLES) {
      if (!this.rows[this.move + '_' + d]) continue;
      const off = Math.abs((Character.ANGLES[d] - angle + 540) % 360 - 180) - (d == this.dir ? 1 : 0);
      if (off < least) { least = off; best = d; }
    }
    return best;
  }

  // plays a move from the start, unless he is doing it already
  play(move) { if (move != this.move) { this.move = move; this.time = 0; } }

  // dx, dy: where to, any length (diagonal is not faster). seconds: time since the last frame
  walk(dx, dy, seconds) {
    const far = Math.hypot(dx, dy), was = this.dir;
    this.turned = (this.turned ?? 9) + seconds;
    // nobody lets go of two keys at the very same moment: he keeps looking the diagonal way he walked
    if (!far && this.move == 'walk' && this.turned < .1 && this.diagonal) this.dir = this.diagonal;
    const going = this.move == 'walk';
    this.play(far ? 'walk' : 'idle');
    if (far) {
      this.dir = this.nearest(Math.atan2(dx, dy) * 180 / Math.PI);
      if (this.dir != was) { this.turned = 0; this.diagonal = going && was.includes('_') ? was : null; }
      const step = this.pace * seconds;
      this.x += dx / far * step; this.y += dy / far * step;
    }
    this.time += seconds * 1000 * (far ? this.speed : 1);
  }

  // pixels per second at which his feet do not slide
  get pace() { return (this.row.pixelsPerSecond || this.size.h * .6) * this.speed; }

  get frame() { return Math.floor(this.time / this.row.duration) % this.row.frames; }

  // whole pixels only, so he stays sharp. To make him bigger, scale the whole canvas (see the example)
  draw(ctx) {
    if (!this.image.complete || !this.image.naturalWidth) return;
    const { w, h } = this.size;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(this.image, this.frame * w, this.row.row * h, w, h, Math.round(this.x) - this.feet.x, Math.round(this.y) - this.feet.y, w, h);
  }
}
