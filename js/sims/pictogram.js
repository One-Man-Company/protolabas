import { register } from '../core/sim.js';
import { h, clear } from '../core/dom.js';

// Pictogram: one glyph = one object, so the tallest column is the largest amount.
//
// Two modes share one question. "build": the child taps glyphs from a pile and each
// tap raises its own column, so the rule is made by hand before it is read. "read":
// the columns are already there and only the height can be used, because the numbers
// appear under a column only after the answer and never before it (P03 — a label must
// not answer for the child). Glyphs differ by shape, not only by colour (P47), and they
// are neutral geometric marks rather than detailed pictures (P15). Three columns, one
// question, no timer (P10, S1-13).
//
// The height is the whole answer, so the column frame has a fixed track and only the
// inner fill grows. Putting the number on the frame would clamp every column to the
// same minimum and make 2 glyphs look as tall as 5.

const CATS = [
  { id: 'ap', mark: '●', label: 'Apskritimai' },
  { id: 'tr', mark: '▲', label: 'Trikampiai' },
  { id: 'kv', mark: '■', label: 'Kvadratai' }
];

const GLYPH_H = 26;
const byId = (id) => CATS.find((c) => c.id === id);

// Build rounds stay small — every glyph is one tap, so a round is 8–9 taps at most.
// Read rounds narrow the gap to a single glyph, which is the part that has to transfer.
const PLANS = {
  build: [
    { ap: 4, tr: 2, kv: 3 },
    { ap: 2, tr: 5, kv: 3 }
  ],
  read: [
    { ap: 5, tr: 4, kv: 2 },
    { ap: 3, tr: 6, kv: 5 },
    { ap: 7, tr: 3, kv: 4 },
    { ap: 2, tr: 5, kv: 4 }
  ]
};

// Lithuanian needs three forms here: 1 figūrėlė, 2–9 figūrėlės, 10–20 figūrėlių.
function glyphWord(n) {
  const tens = n % 100;
  if (tens >= 11 && tens <= 19) return 'figūrėlių';
  if (n % 10 === 1) return 'figūrėlė';
  if (n % 10 >= 2 && n % 10 <= 9) return 'figūrėlės';
  return 'figūrėlių';
}

function tallest(counts) {
  let best = CATS[0].id;
  CATS.forEach((c) => { if (counts[c.id] > counts[best]) best = c.id; });
  return best;
}

register('pictogram', () => ({
  mount(root, cfg, api) {
    const mode = cfg && cfg.mode === 'read' ? 'read' : 'build';
    const order = PLANS[mode];
    const total = order.length;

    let round = 0;
    let counts = { ...order[0] };
    let pile = [];
    let phase = mode === 'read' ? 'answer' : 'build';
    let fails = 0;
    let locked = false;

    const timers = [];
    const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id; };
    api.cleanup(() => timers.forEach(clearTimeout));

    const wrap = h('div', { class: 'sim' });
    const prompt = h('p', { class: 'sim-prompt' });
    const board = h('div', {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
        gap: 'clamp(.25rem, 1.2vw, .6rem)',
        justifyItems: 'center',
        alignItems: 'end',
        width: 'min(100%, 320px)'
      }
    });
    const pileRow = h('div', {
      style: {
        display: 'flex', flexWrap: 'wrap', gap: '.4rem',
        justifyContent: 'center', width: 'min(100%, 320px)', minHeight: '0px'
      }
    });
    const caption = h('p', { class: 'sim-sub' });
    wrap.append(prompt, board, pileRow, caption);
    root.append(wrap);

    const track = Math.max(...order.flatMap((c) => CATS.map((k) => c[k.id]))) * GLYPH_H + 10;

    function prepare(next) {
      round = next;
      counts = { ...order[round] };
      fails = 0;
      locked = false;
      pile = [];
      CATS.forEach((c) => {
        for (let i = 0; i < counts[c.id]; i++) pile.push(c.id);
      });
      pile.sort(() => Math.random() - 0.5);
      phase = mode === 'read' ? 'answer' : 'build';
      clear(numbers);
      // A new round must not inherit the previous round's praise: otherwise "Taip!"
      // sits under an unsolved pictogram and the child thinks this one is done.
      api.feedback('');
      draw();
    }

    function upCount(c) {
      if (mode === 'read') return counts[c.id];
      return counts[c.id] - pile.filter((p) => p === c.id).length;
    }

    function drawColumn(c, asButton) {
      const filled = upCount(c);
      const marks = [];
      for (let i = 0; i < Math.max(filled, 0); i++) {
        marks.push(h('span', {
          style: { fontSize: 'clamp(10px, 3vw, 14px)', lineHeight: `${GLYPH_H - 4}px`, color: 'var(--ink)' },
          'aria-hidden': 'true'
        }, c.mark));
      }

      const fill = h('div', {
        style: {
          display: 'flex',
          flexDirection: 'column-reverse',
          alignItems: 'center',
          width: '100%',
          height: `${Math.max(filled, 0) * GLYPH_H}px`,
          background: filled > 0 ? 'var(--sky-soft)' : 'transparent',
          borderRadius: '7px 7px 2px 2px',
          transition: 'height .22s var(--ease)'
        }
      }, marks);

      const frameStyle = {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        alignItems: 'stretch',
        width: '100%',
        height: `${track}px`,
        padding: '3px 3px 0',
        background: 'transparent',
        border: '2px solid var(--line)',
        borderBottom: '5px solid var(--line)',
        borderRadius: '12px 12px 4px 4px',
        boxSizing: 'border-box'
      };

      const label = filled > 0 ? `${c.label}: ${filled}` : c.label;

      if (!asButton) {
        // Not clickable, but still the column's content: hiding it from the a11y tree
        // would leave a screen-reader user with three bare numbers and no categories.
        return h('div', { style: frameStyle, role: 'img', 'aria-label': label }, fill);
      }
      const b = h('button', {
        type: 'button',
        'aria-label': label,
        style: { ...frameStyle, cursor: 'pointer', font: 'inherit', padding: '3px 3px 0' }
      }, fill);
      b.addEventListener('click', () => answer(c.id, b));
      return b;
    }

    function draw() {
      clear(board);
      clear(pileRow);
      const asButton = phase === 'answer' && !locked;

      CATS.forEach((c) => board.append(drawColumn(c, asButton)));

      if (phase === 'build') {
        prompt.textContent = 'Paliesk figūrėlę – ji užlips į savo stulpelį.';
        caption.textContent = `Liko ${pile.length} ${glyphWord(pile.length)}.`;
        pile.forEach((id) => {
          const c = byId(id);
          const b = h('button', {
            type: 'button',
            'aria-label': c.label,
            style: {
              width: '52px', height: '52px', borderRadius: '12px',
              border: '2px solid var(--line)', background: '#fff',
              font: 'inherit', fontSize: '1.1rem', cursor: 'pointer',
              boxShadow: 'var(--shadow-s)'
            }
          }, c.mark);
          b.addEventListener('click', () => lift(id, b));
          pileRow.append(b);
        });
      } else {
        prompt.textContent = 'Kurio daugiausia? Paliesk aukščiausią stulpelį.';
        caption.textContent = locked
          ? 'Skaičius po stulpeliu sako, kiek yra figūrėlių.'
          : 'Aukštesnis stulpelis – daugiau figūrėlių.';
      }
    }

    function lift(id, btn) {
      if (locked || phase !== 'build') return;
      const at = pile.indexOf(id);
      if (at === -1) return;
      pile.splice(at, 1);
      btn.remove();
      api.sfx && api.sfx.pop();
      if (pile.length === 0) {
        phase = 'answer';
        draw();
        api.speak('Dabar pažiūrėk į stulpelius. Kurio daugiausia?');
        return;
      }
      redrawColumns();
      caption.textContent = `Liko ${pile.length} ${glyphWord(pile.length)}.`;
    }

    function redrawColumns() {
      const asButton = phase === 'answer' && !locked;
      clear(board);
      CATS.forEach((c) => board.append(drawColumn(c, asButton)));
    }

    // The last-failure explanation has to outlive the spoken sentence: 1 s would cut
    // the voice off mid-word and wipe the answer before the child looked at it.
    function finishRound(delay = 1000) {
      later(() => {
        if (round + 1 >= total) {
          api.success(mode === 'read'
            ? 'Skaitai piktogramą be skaičių.'
            : 'Sudėliojai piktogramą ir perskaitei, ko daugiausia.');
        } else {
          prepare(round + 1);
        }
      }, 1000);
    }

    function finishReveal() {
      finishRound(2400);
    }

    function answer(id, btn) {
      if (locked || phase !== 'answer') return;
      const right = tallest(counts);

      if (id === right) {
        locked = true;
        btn.style.borderColor = '#86efac';
        btn.style.background = 'var(--ok-soft)';
        const n = counts[right];
        api.feedback(`Taip! Aukščiausias stulpelis – ${byId(right).label.toLowerCase()}, ${n} ${glyphWord(n)}.`, 'ok');
        api.speak(`Taip. Daugiausia – ${byId(right).label.toLowerCase()}.`);
        caption.textContent = 'Skaičius po stulpeliu sako, kiek yra figūrėlių.';
        showNumbers();
        finishRound();
        return;
      }

      fails++;
      btn.style.borderColor = '#fca5a5';
      btn.style.background = '#fef2f2';

      if (fails >= 3) {
        locked = true;
        const idx = CATS.findIndex((c) => c.id === right);
        const target = board.children[idx];
        if (target) {
          target.style.borderColor = '#86efac';
          target.style.background = 'var(--ok-soft)';
        }
        api.feedback(`Žiūrėk: aukščiausias yra ${byId(right).label.toLowerCase()}.`, 'hint');
        api.speak(`Žiūrėk. Aukščiausias – ${byId(right).label.toLowerCase()}.`);
        caption.textContent = 'Skaičius po stulpeliu sako, kiek yra figūrėlių.';
        showNumbers();
        finishReveal();
        return;
      }

      if (fails === 1) {
        api.wrong('Šis stulpelis žemesnis – jame mažiau figūrėlių. Palygink aukštį.');
        api.speak('Šis stulpelis žemesnis. Palygink aukštį.');
        return;
      }

      const idx = CATS.findIndex((c) => c.id === right);
      const tall = board.children[idx];
      if (tall) {
        tall.style.outline = '3px solid #c2410c';
        tall.style.outlineOffset = '2px';
      }
      api.feedback(`Daugiausia yra ${byId(right).label.toLowerCase()}. Skaičiuok, kur daugiau figūrėlių.`, 'hint');
      api.speak(`Daugiausia yra ${byId(right).label.toLowerCase()}. Skaičiuok figūrėles.`);
    }

    // Numbers under the columns appear only after the answer: before it, the height
    // alone has to carry the information (P03). The row exists from the start but is
    // empty, so showing it does not shift the columns.
    const numbers = h('div', {
      style: {
        display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
        gap: 'clamp(.25rem, 1.2vw, .6rem)', width: 'min(100%, 320px)',
        minHeight: '1.3em'
      }
    });
    wrap.insertBefore(numbers, pileRow);

    function showNumbers() {
      clear(numbers);
      CATS.forEach((c) => {
        numbers.append(h('span', {
          style: {
            textAlign: 'center', fontSize: '.9rem', fontWeight: '900',
            color: 'var(--ink-soft)', lineHeight: '1.3'
          }
        }, String(counts[c.id])));
      });
    }

    prepare(0);
    api.speak(mode === 'read'
      ? 'Kurio daugiausia? Paliesk aukščiausią stulpelį.'
      : 'Paliesk figūrėlę – ji užlips į savo stulpelį.');
  }
}));
