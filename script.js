const lines = [
  { text: '$ cat letter.txt', cls: 'cmd',     delay: 300 },
  { text: '',                                  cls: 'blank',   delay: 100 },
  { text: '# --- ПИСЬМО ---',                 cls: 'comment', delay: 100 },
  { text: '',                                  cls: 'blank',   delay: 80  },
  { text: 'Привет',                           cls: 'hi',      delay: 120 },
  { text: '',                                  cls: 'blank',   delay: 80  },
  { text: 'Хз, когда ты это прочитаешь.', cls: '',       delay: 90  },
  { text: 'Может, поздно вечером.',            cls: '',        delay: 80  },
  { text: 'Может, в три ночи.',                cls: '',        delay: 80  },
  { text: '',                                  cls: 'blank',   delay: 70  },
  { text: 'Я пишу это на случай, если',        cls: '',        delay: 90  },
  { text: 'Я забуду ваще чекнуть страничку',    cls: '',        delay: 80  },
  { text: '',                                  cls: 'blank',   delay: 70  },
  { text: 'Просто в момент вспомнил ваше трио',      cls: '',        delay: 90  },
  { text: 'Захотелось снова с вами законтачиться.',      cls: '',        delay: 80  },
  { text: '',                                  cls: 'blank',   delay: 70  },
  { text: 'Хз ваще помнишь ли ты меня и се такое',                         cls: 'blank',      delay: 120 },
  { text: 'Но было бы круто если бы ты меня анлокнул',        cls: '',        delay: 80  },
  { text: 'И мы бы общались как раньше:D', cls: '',        delay: 80  },
  { text: '',                                  cls: 'blank',   delay: 70  },
  { text: 'я до сих пор помню те кружки где ты на заводе херачил',               cls: '',        delay: 90  },
  { text: '',                                  cls: 'blank',   delay: 70  },
  { text: 'или как ты жаловался на своего батю, когда тот пол коробки разобрал',                      cls: 'blank',     delay: 100 },
  { text: ':DDDDDD',                                  cls: 'blank',   delay: 80  },
  { text: '',                                  cls: 'blank',   delay: 70  },
  { text: '> с уважением (не сильным)))',                    cls: 'sign',    delay: 100 },
  { text: '> @tehdom1n',       cls: 'sign',    delay: 80  },
  { text: '',                                  cls: 'blank',   delay: 80  },
  { text: '# :)',                             cls: 'comment', delay: 100 },
  { text: 'p.s, НО, если тебе похуй, просто напиши мне в лс на этом акке "Иди нахуй" и всё.',                             cls: 'comment', delay: 100 },
];

const output = document.getElementById('output');

function renderLine(item) {
  return new Promise(resolve => {
    setTimeout(() => {
      const span = document.createElement('span');
      span.className = 'line' + (item.cls ? ' ' + item.cls : '');
      span.textContent = item.text;
      output.appendChild(span);
      resolve();
    }, item.delay);
  });
}

async function typeLetter() {
  let cumulative = 0;
  for (const item of lines) {
    cumulative += item.delay;
    await renderLine({ ...item, delay: cumulative });
  }
}

const TRACK_SRC = 'matrix.mp3';

const startScreen = document.getElementById('startScreen');
const startBtn    = document.getElementById('startBtn');
const terminal    = document.getElementById('terminal');

startBtn.addEventListener('click', () => {
  startScreen.style.display = 'none';
  terminal.style.display = '';

  if (TRACK_SRC) {
    const audio = new Audio(TRACK_SRC);
    audio.loop = true;
    audio.volume = 0.1;
    audio.play().catch(() => {});
  }

  typeLetter();
});
