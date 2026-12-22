import { register } from '../core/sim.js';
import { h, clear, shuffle } from '../core/dom.js';

// Audio picture book: listen to one short page, then find the picture that
// shows the new word. The story is audio only (P04, P46): on screen there are
// pictures, a 1–2 word label and a listen button. Each page asks for exactly
// one word with three picture choices (P10). A wrong tap is answered with what
// the word means and, after a second try, by pointing at the right picture
// (P43). The second activity repeats the same three words in a new story
// (P70-like retrieval in a new context) instead of adding more words.

const WORDS = {
  'snaigė': { emoji: '❄️' },
  'kepurė': { emoji: '🧢' },
  'pirštinė': { emoji: '🧤' }
};

const NAMES = {
  '❄️': 'snaigė',
  '🌧️': 'lietus',
  '☀️': 'saulė',
  '🧢': 'kepurė',
  '🧤': 'pirštinė',
  '👟': 'batas',
  '🧦': 'kojinė',
  '🧣': 'šalikas',
  '👒': 'skrybėlė',
  '🍁': 'lapas'
};

const STORIES = {
  jonas: [
    {
      narration: 'Už lango krito snaigės. Viena snaigė nusileido ant stiklo.',
      ask: 'snaigė',
      choices: ['❄️', '🌧️', '☀️'],
      say: 'Tai snaigė. Ji nusileido ant stiklo.'
    },
    {
      narration: 'Jonas norėjo eiti į kiemą. Jis užsidėjo kepurę.',
      ask: 'kepurė',
      choices: ['🧤', '🧢', '👟'],
      say: 'Tai kepurė. Jonas ją užsidėjo ant galvos.'
    },
    {
      narration: 'Lauke buvo šalta. Jonas užmovė pirštinę.',
      ask: 'pirštinė',
      choices: ['🧦', '🧣', '🧤'],
      say: 'Tai pirštinė. Jonas ją užmovė ant rankos.'
    }
  ],
  onute: [
    {
      narration: 'Onutė norėjo pagauti snaigę. Ji užmovė pirštinę.',
      ask: 'pirštinė',
      choices: ['🧢', '🧤', '🧦'],
      say: 'Tai pirštinė. Onutė ją užmovė ant rankos.'
    },
    {
      narration: 'Lauke šąla. Onutė užsidėjo kepurę.',
      ask: 'kepurė',
      choices: ['🧣', '🧢', '👒'],
      say: 'Tai kepurė. Onutė ją užsidėjo ant galvos.'
    },
    {
      narration: 'Ant pirštinės nusileido balta snaigė.',
      ask: 'snaigė',
      choices: ['🍁', '❄️', '🌧️'],
      say: 'Tai snaigė. Ji nusileido ant pirštinės.'
    }
  ]
};

const CARD = {
  width: 'clamp(64px, 20vw, 96px)',
  height: 'clamp(64px, 20vw, 96px)',
  minWidth: '64px',
  minHeight: '64px',
  padding: '0',
  fontSize: 'clamp(2rem, 9vw, 2.8rem)',
  lineHeight: '1',
  borderRadius: '20px',
  border: '2px solid var(--line, #e9dfd0)',
  background: '#fff',
  cursor: 'pointer',
  boxShadow: 'var(--shadow-s, 0 2px 6px rgba(0,0,0,.08))'
};

register('picturebook', () => ({
  mount(root, cfg, api) {
    const key = cfg && STORIES[cfg.story] ? cfg.story : 'jonas';
    const pages = STORIES[key];

    let idx = 0;
    let fails = 0;
    let locked = false;
    let autoTimer = null;
    const timers = [];

    const later = (fn, ms) => {
      const id = setTimeout(fn, ms);
      timers.push(id);
      return id;
    };
    const stopTimers = () => {
      timers.forEach(clearTimeout);
      timers.length = 0;
      autoTimer = null;
    };
    api.cleanup(stopTimers);

    const wrap = h('div', { class: 'sim' });
    root.append(wrap);

    const current = () => pages[idx];

    function speakPage() {
      const p = current();
      if (!p) return;
      api.speak(`${p.narration} Rask: ${p.ask}.`);
    }

    function mark(btn, kind) {
      if (kind === 'right') {
        btn.style.borderColor = '#86efac';
        btn.style.background = 'var(--ok-soft, #ecfdf5)';
        btn.style.outline = 'none';
      } else if (kind === 'wrong') {
        btn.style.borderColor = '#fca5a5';
        btn.style.background = '#fef2f2';
      } else if (kind === 'hint') {
        btn.style.outline = '3px solid #c2410c';
        btn.style.outlineOffset = '2px';
      } else {
        btn.style.borderColor = 'var(--line, #e9dfd0)';
        btn.style.background = '#fff';
      }
    }

    function nextPage() {
      stopTimers();
      idx++;
      if (idx >= pages.length) {
        api.success('Radai visus tris žodžius ir juos įsiminei!');
        return;
      }
      startPage(600);
    }

    function choose(btn, p, correctBtn) {
      if (locked) return;

      if (btn === correctBtn) {
        locked = true;
        mark(btn, 'right');
        prompt.textContent = `Tai ${p.ask}.`;
        api.feedback(p.say, 'ok');
        api.speak(`Taip. ${p.say}`);
        later(nextPage, 1900);
        return;
      }

      fails++;
      mark(btn, 'wrong');
      later(() => mark(btn, 'normal'), 600);

      if (fails === 1) {
        api.wrong(`Čia ne ${p.ask}. Paklausyk dar kartą ir ieškok: ${p.ask}.`);
        speakPage();
        return;
      }

      if (fails === 2) {
        mark(correctBtn, 'hint');
        api.wrong(`${p.ask} yra čia. Paliesk paryškintą paveikslėlį.`);
        api.speak(`${p.ask} yra čia. Paliesk paryškintą paveikslėlį.`);
        return;
      }

      locked = true;
      mark(correctBtn, 'right');
      api.feedback(`Žiūrėk: ${p.say}`, 'hint');
      api.speak(`Žiūrėk. ${p.say}`);
      later(nextPage, 2600);
    }

    let prompt = null;

    function startPage(delayMs) {
      stopTimers();
      locked = false;
      fails = 0;
      const p = current();
      const correctEmoji = WORDS[p.ask].emoji;

      clear(wrap);
      const progress = h('p', {
        class: 'sim-sub',
        style: { margin: '0', fontWeight: '800', letterSpacing: '.04em' }
      }, `📖 ${idx + 1} / ${pages.length}`);

      const listen = h('button', {
        class: 'speak-btn',
        type: 'button',
        'aria-label': 'Paklausyti šios knygos puslapio dar kartą',
        style: { minHeight: '44px', padding: '.55rem 1rem', fontSize: '.95rem' }
      }, '🔊 Klausyk istorijos');

      prompt = h('p', { class: 'sim-prompt', 'aria-live': 'polite' }, `Rask: ${p.ask}`);

      const row = h('div', {
        class: 'sim-row',
        style: { gap: 'clamp(8px, 2.2vw, 14px)', flexWrap: 'nowrap' }
      });

      const choices = shuffle([...p.choices]);
      let correctBtn = null;
      choices.forEach((emoji) => {
        const name = NAMES[emoji] || emoji;
        const b = h('button', {
          type: 'button',
          'aria-label': `Paveikslėlis: ${name}`,
          style: { ...CARD }
        }, emoji);
        if (emoji === correctEmoji) correctBtn = b;
        b.addEventListener('click', () => choose(b, p, correctBtn));
        row.append(b);
      });

      listen.addEventListener('click', () => {
        if (autoTimer) {
          clearTimeout(autoTimer);
          autoTimer = null;
        }
        speakPage();
      });

      wrap.append(progress, listen, prompt, row);

      autoTimer = later(() => {
        autoTimer = null;
        speakPage();
      }, delayMs);
    }

    startPage(3200);
  }
}));
