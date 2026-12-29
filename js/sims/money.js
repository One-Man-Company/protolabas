import { register } from '../core/sim.js';
import { h, clear } from '../core/dom.js';

// 1 € and 2 € coins in a small shop.
//
// One idea, two directions: in "pay" the child builds a price from coins and
// discovers that 2 € is worth exactly two 1 € coins — so several different
// combinations are accepted as correct. In "wallet" the same knowledge is used
// backwards: a purse is given, the total has to be named.
//
// There is no wrong coin, only a consequence: paying 4 € for a 3 € item shows
// "4 € > 3 €" and invites the child to take a coin back (P43). Two coins only,
// never cents (P10). Everything important is spoken (P09).

const COINS = {
  1: { label: '1 €', bg: '#fff8d8', border: '#d4a617', ink: '#6b4e00' },
  2: { label: '2 €', bg: '#e0f2fe', border: '#0369a1', ink: '#0c4a6e' }
};

function coinFace(value, opts = {}) {
  const c = COINS[value] || COINS[1];
  return h(opts.tag || 'span', {
    class: 'coin',
    'aria-hidden': opts.hidden ? 'true' : null,
    style: {
      display: 'grid',
      placeItems: 'center',
      width: opts.size || 'clamp(56px, 15vw, 80px)',
      height: opts.size || 'clamp(56px, 15vw, 80px)',
      borderRadius: '50%',
      background: c.bg,
      border: `3px solid ${c.border}`,
      color: c.ink,
      fontWeight: '900',
      fontSize: 'clamp(1.1rem, 4.6vw, 1.5rem)',
      boxSizing: 'border-box',
      flex: '0 0 auto',
      padding: '0'
    }
  }, c.label);
}

function priceTag(amount) {
  return h('div', {
    'aria-label': `Kaina ${amount} eurai`,
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: '.35rem',
      background: '#fff',
      border: '3px solid var(--line, #e9dfd0)',
      borderRadius: '18px',
      padding: '.35rem 1.1rem',
      boxShadow: 'var(--shadow-s, 0 2px 6px rgba(0,0,0,.08))'
    }
  },
    h('span', { style: { fontSize: '.85rem', fontWeight: '800', color: '#8a7a63', letterSpacing: '.06em' } }, 'KAINA'),
    h('span', { style: { fontSize: 'clamp(2.2rem, 10vw, 3rem)', fontWeight: '900', lineHeight: '1', color: 'var(--ink, #17212b)' } }, String(amount)),
    h('span', { style: { fontSize: 'clamp(1.6rem, 7vw, 2.2rem)', fontWeight: '900', color: 'var(--ink, #17212b)' } }, '€')
  );
}

function piecesFor(total) {
  const out = [];
  for (let left = total; left > 0; left -= 2) out.push(left >= 2 ? 2 : 1);
  return out;
}

const comboText = (coins) => coins.map((v) => `${v} €`).join(' ir ');

register('money', () => ({
  mount(root, cfg, api) {
    const mode = cfg && cfg.mode === 'wallet' ? 'wallet' : 'pay';
    const payPlan = (cfg && cfg.prices) || [3, 4, 2, 5];
    const walletPlan = (cfg && cfg.purses) || [[2, 1], [2, 1, 1], [2, 2, 1]];

    let round = 0;
    let fails = 0;
    let locked = false;
    const timers = [];
    const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id; };
    api.cleanup(() => timers.forEach(clearTimeout));

    const wrap = h('div', { class: 'sim' });
    const prompt = h('p', { class: 'sim-prompt' });
    const top = h('div', { class: 'sim-row' });
    const tray = h('div', {
      'aria-live': 'polite',
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: '.5rem',
        minHeight: 'clamp(84px, 22vw, 104px)',
        minWidth: 'clamp(180px, 60vw, 320px)',
        maxWidth: '100%',
        padding: '.5rem',
        borderRadius: '20px',
        border: '3px dashed #d6c9b6',
        background: 'var(--cream, #fdf8f0)',
        boxSizing: 'border-box'
      }
    });
    const totalLine = h('p', {
      style: { fontSize: 'clamp(1.15rem, 4.6vw, 1.4rem)', fontWeight: '800', color: 'var(--ink, #17212b)', margin: '0' },
      'aria-live': 'polite'
    });
    const pad = h('div', {
      class: 'pad',
      style: { gridTemplateColumns: 'repeat(2, minmax(80px, 96px))', gap: '.75rem' }
    });
    wrap.append(prompt, top, tray);
    if (mode === 'pay') wrap.append(totalLine);
    wrap.append(pad);
    root.append(wrap);

    /* ---------------- pay ---------------- */
    const held = [];
    const total = () => held.reduce((s, c) => s + c.value, 0);

    function paintTray() {
      clear(tray);
      if (!held.length) {
        tray.append(h('span', { style: { color: 'var(--muted, #8a7a63)', fontWeight: '700' } }, 'Tuščias prekystalis'));
      }
      held.forEach((c) => {
        c.el = coinFace(c.value, { tag: 'button' });
        c.el.setAttribute('type', 'button');
        c.el.setAttribute('aria-label', `Nuimti ${c.value} euro monetą`);
        c.el.addEventListener('click', () => removeCoin(c));
        tray.append(c.el);
      });
      totalLine.textContent = held.length ? `Iš viso: ${total()} €` : '';
      totalLine.style.visibility = held.length ? 'visible' : 'hidden';
    }

    function payDraw() {
      locked = false;
      fails = 0;
      held.length = 0;
      api.feedback('');
      clear(pad);
      clear(top);
      top.append(priceTag(payPlan[round]));
      paintTray();
      prompt.textContent = 'Sumokėk tikslią kainą';
      api.speak(`Kaina ${payPlan[round]} eurai. Sumokėk tikslią kainą monetomis.`);
      [2, 1].forEach((v) => {
        const b = h('button', {
          type: 'button',
          'aria-label': `Padėti ${v} euro monetą`,
          style: {
            padding: '0', display: 'grid', placeItems: 'center',
            background: 'transparent', border: 'none', boxShadow: 'none',
            aspectRatio: 'auto', minHeight: '48px', cursor: 'pointer'
          }
        }, coinFace(v, { size: 'clamp(72px, 21vw, 92px)' }));
        b.addEventListener('click', () => addCoin(v));
        pad.append(b);
      });
    }

    function paid() {
      locked = true;
      held.forEach((c) => { c.el.classList.add('is-right'); });
      const sum = payPlan[round];
      if (held.length === 1) {
        api.feedback(`Tiksliai! ${sum} € – viena moneta.`, 'ok');
        api.speak(`Tiksliai. ${sum} eurai – viena moneta.`);
      } else {
        api.feedback(`Tiksliai! ${comboText(held.map((c) => c.value))} – tai ${sum} €.`, 'ok');
        api.speak(`Tiksliai. ${held.map((c) => c.value).join(' ir ')} – tai ${sum} eurai.`);
      }
      api.sfx && api.sfx.pop();
      api.skills && api.skills(null, true);
      later(() => {
        round++;
        if (round >= payPlan.length) {
          api.feedback('');
          api.success('Moki sumokėti tiksliai net keliomis monetomis.');
        } else {
          payDraw();
        }
      }, 1050);
    }

    function addCoin(v) {
      if (locked) return;
      held.push({ value: v });
      paintTray();
      api.feedback('');
      const now = total();
      const price = payPlan[round];
      if (now === price) { paid(); return; }
      if (now > price) {
        fails++;
        api.wrong(`${now} € – tai daugiau už ${price} €. Paliesk monetą, kad nuimtum.`);
        api.speak(`${now} eurai – daugiau už ${price}. Paliesk monetą, kad nuimtum.`);
        const last = held[held.length - 1];
        if (last && last.el) {
          last.el.style.borderColor = '#fca5a5';
          later(() => { if (last.el) last.el.style.borderColor = ''; }, 650);
        }
        if (fails === 2) {
          api.feedback(`${now} € – daugiau už ${price} €. 2 € moneta greitesnė: 2 € ir 1 €.`, 'hint');
        }
        if (fails >= 3) revealPay();
      }
    }

    function removeCoin(c) {
      if (locked) return;
      const i = held.indexOf(c);
      if (i >= 0) held.splice(i, 1);
      paintTray();
      api.feedback('');
    }

    function revealPay() {
      locked = true;
      const sum = payPlan[round];
      const pieces = piecesFor(sum);
      held.length = 0;
      clear(tray);
      pieces.forEach((v) => { held.push({ value: v }); });
      paintTray();
      held.forEach((c) => { c.el.classList.add('is-right'); });
      totalLine.style.visibility = 'visible';
      api.feedback(`Žiūrėk: ${comboText(pieces)} – tai ${sum} €.`, 'hint');
      api.speak(`Žiūrėk. ${pieces.join(' ir ')} – tai ${sum} eurai.`);
      later(() => {
        round++;
        if (round >= payPlan.length) {
          api.feedback('');
          api.success('Padeda, kai suma lygi kainai.');
        } else {
          payDraw();
        }
      }, 2400);
    }

    /* ---------------- wallet ---------------- */
    function walletDraw() {
      locked = false;
      fails = 0;
      api.feedback('');
      clear(pad);
      clear(top);
      clear(tray);
      const coins = walletPlan[round];
      const sum = coins.reduce((s, v) => s + v, 0);
      prompt.textContent = 'Kiek € yra piniginėje?';
      api.speak('Kiek eurų yra piniginėje?');

      const purse = h('div', {
        style: {
          display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
          flexWrap: 'wrap', gap: '.7rem', padding: '.8rem 1.1rem',
          borderRadius: '26px', border: '3px solid #b98a4a', background: '#f6e7cf',
          maxWidth: '100%', boxSizing: 'border-box'
        }
      });
      coins.forEach((v) => {
        purse.append(h('span', {
          style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '.15rem' }
        },
          coinFace(v, { hidden: true, size: 'clamp(52px, 14vw, 70px)' }),
          h('span', { class: 'run-label', style: { fontSize: '.95rem', fontWeight: '800', color: 'var(--ink, #17212b)', visibility: 'hidden' } }, '')
        ));
      });
      top.append(purse);

      const options = [Math.max(1, sum - 1), sum, sum + 1];
      options.forEach((n) => {
        const b = h('button', {
          type: 'button',
          'aria-label': `${n} eurai`,
          style: { fontSize: 'clamp(1.5rem, 6vw, 2rem)' }
        }, `${n} €`);
        b.addEventListener('click', () => answerWallet(n, b, coins, sum, purse));
        pad.append(b);
      });
    }

    function labelRunning(purse, coins) {
      const labels = [...purse.querySelectorAll('.run-label')];
      let acc = 0;
      coins.forEach((v, i) => {
        acc += v;
        const el = labels[i];
        if (!el) return;
        el.textContent = `${acc} €`;
        el.style.visibility = 'visible';
      });
    }

    function answerWallet(n, btn, coins, sum, purse) {
      if (locked) return;
      if (n === sum) {
        locked = true;
        btn.classList.add('is-right');
        api.feedback(`Taip! ${comboText(coins)} – tai ${sum} €.`, 'ok');
        api.speak(`Taip. ${coins.join(' ir ')} – tai ${sum} eurai.`);
        api.sfx && api.sfx.pop();
        api.skills && api.skills(null, true);
        later(() => {
          round++;
          if (round >= walletPlan.length) {
            api.feedback('');
            api.success('Suskaičiavai monetas piniginėje.');
          } else {
            walletDraw();
          }
        }, 1050);
        return;
      }

      fails++;
      btn.classList.add('is-wrong');
      later(() => btn.classList.remove('is-wrong'), 500);

      if (fails >= 3) {
        locked = true;
        const right = [...pad.querySelectorAll('button')].find((b) => b.textContent === `${sum} €`);
        if (right) right.classList.add('is-right');
        labelRunning(purse, coins);
        api.feedback(`Žiūrėk: ${comboText(coins)} – tai ${sum} €.`, 'hint');
        api.speak(`Žiūrėk. ${coins.join(' ir ')} – tai ${sum} eurai.`);
        later(() => {
          round++;
          if (round >= walletPlan.length) {
            api.feedback('');
            api.success('Padeda skaičiuoti monetą po monetos.');
          } else {
            walletDraw();
          }
        }, 2400);
        return;
      }

      if (fails === 1) {
        api.wrong(`Ne ${n} €. Skaičiuok monetą po monetos: pirma ${coins[0]} €.`);
        api.speak(`Ne ${n}. Skaičiuok monetą po monetos. Pirma ${coins[0]} eurai.`);
        return;
      }

      labelRunning(purse, coins);
      api.feedback('Suskaičiuok kartu: prie kiekvienos monetos parašyta, kiek jau yra.', 'hint');
      api.speak('Suskaičiuok kartu. Prie kiekvienos monetos parašyta, kiek jau yra.');
    }

    if (mode === 'wallet') walletDraw();
    else payDraw();
  }
}));
