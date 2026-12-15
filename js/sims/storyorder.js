import { register } from '../core/sim.js';
import { h, clear, shuffle } from '../core/dom.js';

// Listening comprehension: order the three pictures of a short spoken story.
//
// The child hears three sentences and builds the sequence "pirma – paskui –
// galiausia" from picture cards. There is no story text on screen (P46): the
// words are the audio, the cards are the pictures. A wrong order is answered
// with what the story says, not with a verdict (P43). Three cards and three
// slots only, so working memory stays within grade-1 limits (P10).

const STORIES = {
  breakfast: {
    text: 'Rytą Jonas atsikėlė. Paskui jis pavalgė košės. Galiausia jis nuėjo į mokyklą.',
    cards: [
      { emoji: '🛏️', say: 'Jonas atsikėlė' },
      { emoji: '🥣', say: 'Jonas pavalgė košės' },
      { emoji: '🎒', say: 'Jonas nuėjo į mokyklą' }
    ]
  },
  flower: {
    text: 'Lina pasodino gėlę į vazoną. Paskui ji kasdien ją laistė. Galiausia gėlė pražydo.',
    cards: [
      { emoji: '🌱', say: 'Lina pasodino gėlę' },
      { emoji: '💧', say: 'Ji laistė gėlę' },
      { emoji: '🌸', say: 'Gėlė pražydo' }
    ]
  },
  plane: {
    text: 'Mantas sulankstė popieriaus lėktuvėlį. Paskui jis metė jį į orą. Galiausia lėktuvėlis užkibo ant medžio.',
    cards: [
      { emoji: '📄', say: 'Mantas sulankstė lėktuvėlį' },
      { emoji: '✈️', say: 'Jis metė lėktuvėlį į orą' },
      { emoji: '🌳', say: 'Lėktuvėlis užkibo ant medžio' }
    ]
  },
  rain: {
    text: 'Vaikai žaidė kieme su kamuoliu. Pradėjo lyti. Vaikai grįžo namo.',
    cards: [
      { emoji: '⚽', say: 'Vaikai žaidė kieme' },
      { emoji: '🌧️', say: 'Pradėjo lyti' },
      { emoji: '🏠', say: 'Vaikai grįžo namo' }
    ]
  },
  drawing: {
    text: 'Aistė paėmė popieriaus lapą. Ji nupiešė katę. Ji pakabino piešinį ant sienos.',
    cards: [
      { emoji: '📝', say: 'Aistė paėmė lapą' },
      { emoji: '🐈', say: 'Ji nupiešė katę' },
      { emoji: '🖼️', say: 'Ji pakabino piešinį' }
    ]
  },
  mushroom: {
    text: 'Tėtis miške rado grybą. Jis įdėjo jį į krepšį. Namie mama išvirė sriubą.',
    cards: [
      { emoji: '🍄', say: 'Tėtis rado grybą' },
      { emoji: '🧺', say: 'Jis įdėjo grybą į krepšį' },
      { emoji: '🍲', say: 'Mama išvirė sriubą' }
    ]
  }
};

const ORDER_WORDS = ['pirma', 'paskui', 'galiausia'];
const AUTO_MS = 3400;

function sequenceText(cards) {
  return `Pirma – ${cards[0].say}. Paskui – ${cards[1].say}. Galiausia – ${cards[2].say}.`;
}

const BOX = {
  width: 'clamp(64px, 20vw, 96px)',
  height: 'clamp(64px, 20vw, 96px)',
  minWidth: '64px',
  minHeight: '64px',
  padding: '0',
  fontSize: 'clamp(1.9rem, 8.5vw, 2.7rem)',
  lineHeight: '1'
};

register('storyorder', () => ({
  mount(root, cfg, api) {
    const wanted = (cfg && Array.isArray(cfg.stories) ? cfg.stories : []).filter((k) => STORIES[k]);
    const plan = wanted.length ? wanted : ['breakfast', 'flower', 'plane'];

    let round = 0;
    let fails = 0;
    let locked = false;
    let placed = [null, null, null];
    let deck = [];
    let trayOrder = [];
    let storyText = '';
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
    const listen = h('button', {
      class: 'speak-btn',
      type: 'button',
      'aria-label': 'Paklausyti istorijos dar kartą',
      style: { minHeight: '44px', padding: '.55rem 1rem', fontSize: '.95rem' }
    }, '🔊 Klausyk istorijos');
    const slots = h('div', {
      class: 'sim-row',
      style: { gap: 'clamp(8px, 2.2vw, 14px)', flexWrap: 'nowrap' }
    });
    const tray = h('div', {
      class: 'sim-row',
      style: { gap: 'clamp(8px, 2.2vw, 14px)' }
    });
    wrap.append(listen, slots, tray);
    root.append(wrap);

    listen.addEventListener('click', () => {
      if (autoTimer) {
        clearTimeout(autoTimer);
        autoTimer = null;
      }
      api.speak(storyText);
    });

    function drawSlots() {
      clear(slots);
      for (let i = 0; i < 3; i++) {
        const card = placed[i];
        const b = h('button', {
          type: 'button',
          class: `slot${card ? ' filled' : ''}`,
          'aria-label': card
            ? `${card.say}. Vieta ${i + 1}. Paliesk, kad nuimtum.`
            : `Vieta ${i + 1} – ${ORDER_WORDS[i]}. Tuščia.`,
          style: BOX,
          disabled: !card
        }, card ? card.emoji : String(i + 1));
        if (card) {
          b.addEventListener('click', () => {
            if (locked) return;
            placed[i] = null;
            api.sfx && api.sfx.pop();
            redraw();
          });
        }
        slots.append(b);
      }
    }

    function drawTray() {
      clear(tray);
      const used = new Set(placed.filter(Boolean).map((c) => c.id));
      trayOrder.forEach((id) => {
        if (used.has(id)) return;
        const card = deck[id];
        const b = h('button', {
          type: 'button',
          class: 'tile',
          'aria-label': card.say,
          style: { ...BOX, cursor: 'pointer' }
        }, card.emoji);
        b.addEventListener('click', () => {
          if (locked) return;
          const slot = placed.findIndex((x) => x === null);
          if (slot < 0) return;
          placed[slot] = card;
          api.sfx && api.sfx.pop();
          redraw();
          if (placed.every(Boolean)) check();
          else api.speak(`${card.say}.`);
        });
        tray.append(b);
      });
    }

    function redraw() {
      drawSlots();
      drawTray();
    }

    function finishRound(correct) {
      locked = true;
      const btns = [...slots.querySelectorAll('button')];
      btns.forEach((b, i) => {
        b.style.borderStyle = 'solid';
        b.style.borderColor = correct || placed[i].id === i ? '#86efac' : '#fca5a5';
        b.style.background = correct || placed[i].id === i ? 'var(--ok-soft, #ecfdf5)' : '#fef2f2';
      });
    }

    function nextRound() {
      stopTimers();
      round++;
      if (round >= plan.length) {
        api.success('Sudėliojai visas istorijas eilės tvarka!');
        return;
      }
      startRound();
    }

    function check() {
      if (placed.every((c, i) => c.id === i)) {
        finishRound(true);
        const msg = sequenceText(placed);
        api.feedback(msg, 'ok');
        api.speak('Taip!');
        later(nextRound, 1700);
        return;
      }

      fails++;
      if (fails >= 3) {
        placed = deck.map((c) => c);
        redraw();
        finishRound(true);
        const msg = `Žiūrėk: ${sequenceText(placed)}`;
        api.feedback(msg, 'hint');
        api.speak(msg);
        later(nextRound, 3600);
        return;
      }

      finishRound(false);
      locked = true;
      if (fails === 1) {
        api.wrong('Seka dar ne ta. Paklausyk dar kartą ir pradėk nuo to, kas istorijoje buvo pirma.');
        api.speak(`Paklausyk dar kartą. ${storyText}`);
      } else {
        const msg = `Pirma buvo „${deck[0].say}“. Padėk šią kortelę į 1 vietą.`;
        api.feedback(msg, 'hint');
        api.speak(msg);
      }
      later(() => {
        placed = [null, null, null];
        locked = false;
        redraw();
      }, 1100);
    }

    function startRound() {
      stopTimers();
      locked = false;
      fails = 0;
      placed = [null, null, null];
      const story = STORIES[plan[round]];
      storyText = story.text;
      deck = story.cards.map((c, id) => ({ ...c, id }));
      trayOrder = shuffle([0, 1, 2]);
      if (trayOrder.every((v, i) => v === i)) {
        trayOrder = [trayOrder[1], trayOrder[2], trayOrder[0]];
      }
      redraw();
      autoTimer = later(() => {
        autoTimer = null;
        api.speak(storyText);
      }, AUTO_MS);
    }

    startRound();
  }
}));
