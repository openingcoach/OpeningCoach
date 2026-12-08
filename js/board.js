// Interactive chessboard component (no dependencies).
// Usage:
//   const board = new Board(el, { onMove(from, to, promo) -> bool, dests(sq) -> [sq] });
//   board.setPosition(fen, { lastMove: ['e2','e4'], animate: true })
//   board.setOrientation('white'|'black'); board.setArrows([{from,to,color}]); ...

import { settings } from './settings.js';

const FILES = 'abcdefgh';
const PIECE_NAMES = { p: 'P', n: 'N', b: 'B', r: 'R', q: 'Q', k: 'K' };

function parseFen(fen) {
  const map = {};
  const rows = fen.split(' ')[0].split('/');
  for (let r = 0; r < 8; r++) {
    let f = 0;
    for (const ch of rows[r]) {
      if (/\d/.test(ch)) { f += +ch; continue; }
      const color = ch === ch.toUpperCase() ? 'w' : 'b';
      map[FILES[f] + (8 - r)] = color + PIECE_NAMES[ch.toLowerCase()];
      f++;
    }
  }
  return map;
}

export function pieceUrl(code) {
  return `assets/pieces/${settings.get('pieceSet')}/${code}.svg`;
}

export class Board {
  constructor(el, opts = {}) {
    this.el = el;
    this.opts = opts;
    this.orientation = opts.orientation || 'white';
    this.pieces = {};            // square -> element
    this.position = {};          // square -> code
    this.selected = null;
    this.lastMove = null;
    this.checkSquare = null;
    this.arrows = [];
    this.userArrows = [];
    this.marks = {};             // square -> css class
    this.interactive = true;
    this.turnColor = 'w';
    this.movableColor = 'w';     // 'w' | 'b' | 'both' | null
    this.build();
    this._unsub = settings.onChange(() => this.refreshTheme());
  }

  build() {
    this.el.classList.add('cb-wrap');
    this.el.innerHTML = '';
    this.boardEl = document.createElement('div');
    this.boardEl.className = 'cb-board';
    this.squaresEl = document.createElement('div');
    this.squaresEl.className = 'cb-squares';
    this.piecesEl = document.createElement('div');
    this.piecesEl.className = 'cb-pieces';
    this.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    this.svg.setAttribute('viewBox', '0 0 100 100');
    this.svg.classList.add('cb-arrows');
    this.svg.innerHTML = `<defs>${['green', 'red', 'blue', 'orange', 'user'].map(c =>
      `<marker id="ah-${c}-${this.uid()}" markerWidth="4" markerHeight="4" refX="2.05" refY="2" orient="auto"><path d="M0,0 L4,2 L0,4 z" class="ah ah-${c}"/></marker>`).join('')}</defs><g class="arrows-g"></g>`;
    this.boardEl.append(this.squaresEl, this.piecesEl, this.svg);
    this.el.append(this.boardEl);
    this.renderSquares();
    this.bindEvents();
  }

  uid() { return this._uid || (this._uid = Math.random().toString(36).slice(2, 8)); }

  sqToXY(sq) {
    const f = FILES.indexOf(sq[0]), r = +sq[1] - 1;
    return this.orientation === 'white' ? { x: f, y: 7 - r } : { x: 7 - f, y: r };
  }
  xyToSq(x, y) {
    if (x < 0 || x > 7 || y < 0 || y > 7) return null;
    return this.orientation === 'white' ? FILES[x] + (8 - y) : FILES[7 - x] + (y + 1);
  }

  renderSquares() {
    this.squaresEl.innerHTML = '';
    this.squareEls = {};
    const coords = settings.get('coordinates');
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        const sq = this.xyToSq(x, y);
        const d = document.createElement('div');
        const light = (FILES.indexOf(sq[0]) + +sq[1]) % 2 === 1;
        d.className = 'cb-sq ' + (light ? 'light' : 'dark');
        d.dataset.sq = sq;
        if (coords) {
          if (x === 0) d.insertAdjacentHTML('beforeend', `<span class="coord rank">${sq[1]}</span>`);
          if (y === 7) d.insertAdjacentHTML('beforeend', `<span class="coord file">${sq[0]}</span>`);
        }
        this.squaresEl.appendChild(d);
        this.squareEls[sq] = d;
      }
    }
    this.applyHighlights();
  }

  refreshTheme() {
    this.renderSquares();
    for (const [sq, el] of Object.entries(this.pieces)) el.style.backgroundImage = `url(${pieceUrl(this.position[sq])})`;
  }

  setOrientation(o) {
    if (o === this.orientation) return;
    this.orientation = o;
    this.renderSquares();
    for (const [sq, el] of Object.entries(this.pieces)) this.placeEl(el, sq);
    this.drawArrows();
    this.onOrientation?.(o);
  }
  flip() { this.setOrientation(this.orientation === 'white' ? 'black' : 'white'); }

  placeEl(el, sq) {
    const { x, y } = this.sqToXY(sq);
    el.style.transform = `translate(${x * 100}%, ${y * 100}%)`;
  }

  setPosition(fen, { lastMove = null, animate = true, check = null } = {}) {
    const next = parseFen(fen);
    this.turnColor = fen.split(' ')[1] || 'w';
    const old = this.pieces;
    const newEls = {};
    const unmatchedNew = [];
    const usedOld = new Set();
    // keep identical pieces in place
    for (const [sq, code] of Object.entries(next)) {
      if (old[sq] && this.position[sq] === code) { newEls[sq] = old[sq]; usedOld.add(sq); }
      else unmatchedNew.push(sq);
    }
    const freeOld = Object.keys(old).filter(sq => !usedOld.has(sq));
    const animMs = animate ? settings.get('animationMs') : 0;
    for (const sq of unmatchedNew) {
      const code = next[sq];
      // find nearest old element with same code
      let best = null, bestD = 99;
      for (const o of freeOld) {
        if (this.position[o] !== code) continue;
        const a = this.sqToXY(o), b = this.sqToXY(sq);
        const d = Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
        if (d < bestD) { bestD = d; best = o; }
      }
      let el;
      if (best) {
        el = old[best];
        freeOld.splice(freeOld.indexOf(best), 1);
        el.style.transition = animMs ? `transform ${animMs}ms ease` : 'none';
      } else {
        el = document.createElement('div');
        el.className = 'cb-piece';
        el.style.transition = 'none';
        this.piecesEl.appendChild(el);
      }
      el.style.backgroundImage = `url(${pieceUrl(code)})`;
      this.placeEl(el, sq);
      newEls[sq] = el;
    }
    for (const o of freeOld) {
      const el = old[o];
      if (animMs) { el.style.opacity = '0'; setTimeout(() => el.remove(), animMs); } else el.remove();
    }
    this.pieces = newEls;
    this.position = next;
    this.lastMove = lastMove;
    this.checkSquare = check;
    this.selected = null;
    this.marks = {};
    this.applyHighlights();
  }

  setMarks(marks) { this.marks = marks || {}; this.applyHighlights(); }

  applyHighlights() {
    if (!this.squareEls) return;
    for (const [sq, el] of Object.entries(this.squareEls)) {
      el.classList.remove('last', 'sel', 'check', 'dest', 'dest-cap', 'good', 'bad', 'hint', 'ucircle');
      if (this.lastMove && (this.lastMove[0] === sq || this.lastMove[1] === sq)) el.classList.add('last');
      if (this.selected === sq) el.classList.add('sel');
      if (this.checkSquare === sq) el.classList.add('check');
      if (this.marks[sq]) el.classList.add(...this.marks[sq].split(' '));
    }
    if (this.selected && this.opts.dests) {
      for (const d of this.opts.dests(this.selected)) {
        const el = this.squareEls[d];
        if (el) el.classList.add(this.position[d] ? 'dest-cap' : 'dest');
      }
    }
    for (const c of this.userCircles || []) this.squareEls[c]?.classList.add('ucircle');
  }

  setArrows(arrows) { this.arrows = arrows || []; this.drawArrows(); }

  drawArrows() {
    const g = this.svg.querySelector('.arrows-g');
    g.innerHTML = '';
    for (const a of [...this.arrows, ...this.userArrows]) {
      const p1 = this.sqToXY(a.from), p2 = this.sqToXY(a.to);
      const x1 = p1.x * 12.5 + 6.25, y1 = p1.y * 12.5 + 6.25;
      let x2 = p2.x * 12.5 + 6.25, y2 = p2.y * 12.5 + 6.25;
      const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
      x2 -= dx / len * 4; y2 -= dy / len * 4;
      const c = a.color || 'green';
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', x1); line.setAttribute('y1', y1);
      line.setAttribute('x2', x2); line.setAttribute('y2', y2);
      line.setAttribute('class', `arrow arrow-${c}`);
      line.setAttribute('marker-end', `url(#ah-${c}-${this.uid()})`);
      g.appendChild(line);
    }
  }

  canMove(sq) {
    if (!this.interactive) return false;
    const code = this.position[sq];
    if (!code) return false;
    const c = code[0];
    if (this.movableColor === 'both') return c === this.turnColor;
    return this.movableColor === c && c === this.turnColor;
  }

  eventSq(e) {
    const r = this.boardEl.getBoundingClientRect();
    const x = Math.floor((e.clientX - r.left) / r.width * 8);
    const y = Math.floor((e.clientY - r.top) / r.height * 8);
    return this.xyToSq(x, y);
  }

  bindEvents() {
    this.boardEl.addEventListener('contextmenu', e => e.preventDefault());
    this.boardEl.addEventListener('pointerdown', e => this.onDown(e));
    this._mv = e => this.onMoveDrag(e);
    this._up = e => this.onUp(e);
    window.addEventListener('pointermove', this._mv);
    window.addEventListener('pointerup', this._up);
  }

  destroy() {
    window.removeEventListener('pointermove', this._mv);
    window.removeEventListener('pointerup', this._up);
    if (this._unsub) this._unsub();
  }

  onDown(e) {
    const sq = this.eventSq(e);
    if (!sq) return;
    if (e.button === 2) { this.rightStart = sq; return; }
    if (e.button !== 0) return;
    // clear user drawings on left click
    if (this.userArrows.length || (this.userCircles && this.userCircles.length)) {
      this.userArrows = []; this.userCircles = []; this.drawArrows(); this.applyHighlights();
    }
    if (this.selected && this.selected !== sq && !this.canMove(sq)) {
      this.tryMove(this.selected, sq);
      return;
    }
    if (this.canMove(sq)) {
      this.selected = sq;
      this.applyHighlights();
      const el = this.pieces[sq];
      const r = this.boardEl.getBoundingClientRect();
      this.drag = { sq, el, startX: e.clientX, startY: e.clientY, size: r.width / 8, moved: false, rect: r };
      e.preventDefault();
    } else {
      this.selected = null;
      this.applyHighlights();
    }
  }

  onMoveDrag(e) {
    const d = this.drag;
    if (!d) return;
    const dist = Math.hypot(e.clientX - d.startX, e.clientY - d.startY);
    if (!d.moved && dist < 4) return;
    d.moved = true;
    d.el.classList.add('dragging');
    d.el.style.transition = 'none';
    const x = e.clientX - d.rect.left - d.size / 2;
    const y = e.clientY - d.rect.top - d.size / 2;
    d.el.style.transform = `translate(${x}px, ${y}px)`;
    const over = this.eventSq(e);
    for (const el of Object.values(this.squareEls)) el.classList.remove('hover');
    if (over) this.squareEls[over].classList.add('hover');
  }

  onUp(e) {
    if (e.button === 2 && this.rightStart) {
      const to = this.eventSq(e);
      const from = this.rightStart;
      this.rightStart = null;
      if (!to) return;
      this.userCircles = this.userCircles || [];
      if (to === from) {
        const i = this.userCircles.indexOf(to);
        if (i >= 0) this.userCircles.splice(i, 1); else this.userCircles.push(to);
        this.applyHighlights();
      } else {
        const i = this.userArrows.findIndex(a => a.from === from && a.to === to);
        if (i >= 0) this.userArrows.splice(i, 1); else this.userArrows.push({ from, to, color: 'user' });
        this.drawArrows();
      }
      return;
    }
    const d = this.drag;
    if (!d) return;
    this.drag = null;
    for (const el of Object.values(this.squareEls)) el.classList.remove('hover');
    d.el.classList.remove('dragging');
    if (!d.moved) return; // click-select handled in onDown
    const to = this.eventSq(e);
    if (to && to !== d.sq) this.tryMove(d.sq, to, true);
    else { this.placeEl(d.el, d.sq); }
  }

  async tryMove(from, to, dragged = false) {
    const dests = this.opts.dests ? this.opts.dests(from) : null;
    if (dests && !dests.includes(to)) {
      if (dragged) this.placeEl(this.pieces[from], from);
      this.selected = this.canMove(to) ? to : null;
      this.applyHighlights();
      return;
    }
    let promo;
    const code = this.position[from];
    if (code && code[1] === 'P' && (to[1] === '8' || to[1] === '1')) {
      promo = await this.askPromotion(code[0], to);
      if (!promo) { this.placeEl(this.pieces[from], from); this.selected = null; this.applyHighlights(); return; }
    }
    this.selected = null;
    if (dragged) {
      // snap the dragged element to destination instantly
      const el = this.pieces[from];
      el.style.transition = 'none';
      this.placeEl(el, to);
      delete this.pieces[from];
      const cap = this.pieces[to];
      if (cap && cap !== el) cap.remove();
      this.pieces[to] = el;
      this.position[to] = code; delete this.position[from];
    }
    const ok = this.opts.onMove ? this.opts.onMove(from, to, promo) : false;
    if (ok === false && this.opts.fen) { const mk = this.marks; this.setPosition(this.opts.fen(), { animate: false, lastMove: this.lastMove, check: this.checkSquare }); this.marks = mk; }
    this.applyHighlights();
  }

  askPromotion(color, to) {
    return new Promise(resolve => {
      const box = document.createElement('div');
      box.className = 'cb-promo';
      for (const p of ['Q', 'N', 'R', 'B']) {
        const b = document.createElement('button');
        b.style.backgroundImage = `url(${pieceUrl(color + p)})`;
        b.onclick = ev => { ev.stopPropagation(); box.remove(); resolve(p.toLowerCase()); };
        box.appendChild(b);
      }
      box.addEventListener('pointerdown', ev => ev.stopPropagation());
      const cancel = document.createElement('button');
      cancel.className = 'cancel'; cancel.textContent = '✕';
      cancel.onclick = ev => { ev.stopPropagation(); box.remove(); resolve(null); };
      box.appendChild(cancel);
      this.boardEl.appendChild(box);
    });
  }

  shake() {
    this.boardEl.classList.remove('shake');
    void this.boardEl.offsetWidth;
    this.boardEl.classList.add('shake');
  }
}
