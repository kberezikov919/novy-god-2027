(() => {
  'use strict';

  const MAX_SHAKES = 3;
  const STORAGE_KEY = 'snow-globe-2027-v1';
  const ORDINALS = ['первое', 'второе', 'третье'];

  const PREDICTIONS = [
    { id: 'p01', tag: 'о себе', text: 'В 2027 году у вас появится привычка, которая тихо сделает жизнь легче. Не обесценивайте её – через пару месяцев она станет вашей опорой.' },
    { id: 'p02', tag: 'о друзьях', text: 'Однажды вы поймаете себя на том, что смеётесь от души в компании, где не нужно никем казаться. Пусть таких вечеров будет больше, чем планов.' },
    { id: 'p03', tag: 'о дороге', text: 'Дорога в 2027-м подарит не только новое место, но и новое чувство себя. Возможно, путешествие будет совсем небольшим – главное, что вы решитесь.' },
    { id: 'p04', tag: 'о доме', text: 'Дом в этом году станет теплее не от ремонта, а от людей, которые в нём соберутся. Найдите вечер для большого чая и долгих разговоров.' },
    { id: 'p05', tag: 'о смелости', text: 'Вам предстоит шаг, который сейчас кажется чуть больше ваших возможностей. Сделайте его медленно – и удивитесь, как много людей захочет вас поддержать.' },
    { id: 'p06', tag: 'о деле', text: 'Деньги в 2027-м будут приходить за смелость назвать свою работу вслух. Не прячьте то, что умеете, за скромностью.' },
    { id: 'p07', tag: 'о любви', text: 'Вас ждёт разговор, после которого станет легче дышать. Вы давно его откладывали – выберите спокойный вечер и начните с первой фразы.' },
    { id: 'p08', tag: 'о спокойствии', text: 'В этом году вам особенно идут небольшие ритуалы: утренний свет, любимая чашка, десять минут тишины. Они не отнимут время, а вернут его вам.' },
    { id: 'p09', tag: 'о друзьях', text: 'Кто-то из вашего прошлого напишет или позвонит в самый обычный день. Не удивляйтесь, если разговор станет добрым продолжением, а не возвращением назад.' },
    { id: 'p10', tag: 'о деле', text: 'В 2027-м у вас появится дело, ради которого захочется вставать чуть раньше. Пусть поначалу оно будет маленьким – дайте ему место в расписании.' },
    { id: 'p11', tag: 'о творчестве', text: 'Ваша идея стоит того, чтобы увидеть её не только в голове, но и на бумаге. В этом году первый набросок важнее идеального результата.' },
    { id: 'p12', tag: 'о любви', text: 'Вас ждёт встреча с человеком, рядом с которым не нужно придумывать историй. Будьте внимательны к тем, кто умеет слушать.' },
    { id: 'p13', tag: 'о смелости', text: 'Одно смелое «да» в 2027-м откроет дверь, которую вы давно рассматривали издалека. Соглашайтесь, если от этой мысли становится теплее, а не тяжелее.' },
    { id: 'p14', tag: 'о доме', text: 'Ваш дом в этом году пополнится чем-то новым: растением, светом, картиной или традицией. Пусть это будет вещь, на которую приятно смотреть по утрам.' },
    { id: 'p15', tag: 'о себе', text: 'Вам представится шанс навести порядок в одном важном деле. Не пытайтесь разобрать всё сразу – начните с одного письма, одной полки, одного звонка.' },
    { id: 'p16', tag: 'о дороге', text: 'В 2027-м вам чаще будет везти на хороших попутчиков. Не бойтесь заговаривать первым: короткий разговор может стать началом большой дружбы.' },
    { id: 'p17', tag: 'о деле', text: 'Ваш талант в этом году заметят быстрее, чем вы ожидаете. Продолжайте делать своё дело хорошо и не забывайте показывать его людям.' },
    { id: 'p18', tag: 'о спокойствии', text: 'Вас ждёт тихая радость, которую не нужно никому объяснять: утро без спешки, любимая музыка, снег за окном. Заметьте её и оставьте себе.' },
    { id: 'p19', tag: 'о тепле', text: 'Одно из самых добрых событий года случится без громких поводов. Это будет обычный день, который вы проведёте с нужными людьми.' },
    { id: 'p20', tag: 'о себе', text: 'В 2027-м вы наконец позволите себе то, что давно откладывали «на потом». Не ждите идеального момента – он уже почти наступил.' },
    { id: 'p21', tag: 'о любви', text: 'Ваша забота о близких вернётся к вам тёплым кругом. В этом году особенно важно не забывать говорить «спасибо» тем, кто рядом.' },
    { id: 'p22', tag: 'о деле', text: 'В работе или учёбе вам покорится то, что раньше казалось скучным. Однажды вы поймёте, что стали в этом по-настоящему хороши.' },
    { id: 'p23', tag: 'о творчестве', text: 'В этом году вам стоит чаще выбирать дорогу без навигатора: недолгая прогулка подарит идею, которую вы искали дома.' },
    { id: 'p24', tag: 'о доме', text: 'В 2027-м в вашей жизни станет больше света – и в прямом смысле тоже. Не откладывайте то, что делает ваш день уютнее.' },
    { id: 'p25', tag: 'о друзьях', text: 'Вас ждёт приятная новость от человека, о котором вы часто думаете. А пока – напишите ему сами, не дожидаясь повода.' },
    { id: 'p26', tag: 'о спокойствии', text: 'В этом году вы научитесь спокойнее относиться к чужим ожиданиям. Ваш темп уже достаточный. Сверяйтесь с собой, а не с шумом вокруг.' },
    { id: 'p27', tag: 'о дороге', text: 'Одно небольшое приключение в 2027-м запомнится на годы. Скажите «да» приглашению, которое сначала покажется не вовремя.' },
    { id: 'p28', tag: 'о деле', text: 'В 2027-м вам улыбнётся удача в деле, к которому вы давно готовились. Когда появится шанс – не спорьте с ним долго.' },
    { id: 'p29', tag: 'о себе', text: 'В этом году у вас появится повод гордиться собой. Не сравнивайте свой путь с чужим: ваша победа будет выглядеть именно так, как нужно вам.' },
    { id: 'p30', tag: 'о тепле', text: 'Пусть в 2027-м у вас всегда будет человек, которому можно позвонить в любой час, и тот, кому вы сами сможете стать опорой. Это и есть настоящее богатство.' },
    { id: 'p31', tag: 'о тепле', text: 'В этом году вам особенно удадутся подарки, выбранные от сердца. Один из них запомнят навсегда.' },
    { id: 'p32', tag: 'о смелости', text: 'Ваша смелость проявится не в громких поступках, а в одном честном разговоре. После него вы почувствуете, что стали ближе к себе.' },
    { id: 'p33', tag: 'о тепле', text: 'В 2027-м вам откроется красота простых вещей: запах мандаринов, тёплый свитер, чужой добрый взгляд. Собирайте такие минуты, как сокровища.' },
    { id: 'p34', tag: 'о творчестве', text: 'В этом году одно ваше увлечение может превратиться во что-то большее. Не бойтесь относиться к нему серьёзно.' },
    { id: 'p35', tag: 'о себе', text: 'В 2027-м у вас будет достаточно сил, чтобы выбрать себя – без чувства вины. Отдых, о котором вы мечтаете, окупится сторицей.' },
    { id: 'p36', tag: 'о доме', text: 'Вас ждёт тёплый приём там, где вы давно не были. Возвращение окажется приятнее, чем ожидания.' }
  ];

  const byId = new Map(PREDICTIONS.map((item) => [item.id, item]));
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  const $ = (id) => document.getElementById(id);

  const card = $('fortune');
  const body = $('fortuneBody');
  const labelEl = $('fortuneLabel');
  const tagEl = $('fortuneTag');
  const textEl = $('fortuneText');
  const countEl = $('fortuneCount');
  const button = $('shakeButton');
  const buttonLabel = $('shakeLabel');
  const attemptsText = $('attemptsText');
  const pips = Array.from(document.querySelectorAll('.attempts__pip'));
  const historyEl = $('history');
  const historyTabs = $('historyTabs');
  const stage = $('globeStage');
  const visual = document.querySelector('.hero__visual');
  const parallax = $('globeParallax');
  const copyButton = $('copyButton');
  const copyLabel = $('copyLabel');
  const siteLink = $('siteLink');

  let drawn = [];
  let active = 0;
  let isBusy = false;
  let drawTimer = 0;
  let animTimer = 0;
  let copyTimer = 0;
  let tiltFrame = 0;
  let tiltX = 0;
  let tiltY = 0;

  /* ---------- Состояние и память браузера ---------- */

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { drawn: [], active: 0 };

      const parsed = JSON.parse(raw);
      const rawDrawn = Array.isArray(parsed && parsed.drawn) ? parsed.drawn : [];
      const ids = rawDrawn
        .filter((id, index, list) => typeof id === 'string' && byId.has(id) && list.indexOf(id) === index)
        .slice(0, MAX_SHAKES);

      if (ids.length === 0) return { drawn: [], active: 0 };

      const parsedActive = Number.isInteger(parsed.active) ? parsed.active : ids.length - 1;
      const activeIndex = Math.min(Math.max(parsedActive, 0), ids.length - 1);
      return { drawn: ids, active: activeIndex };
    } catch (error) {
      return { drawn: [], active: 0 };
    }
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ drawn, active }));
    } catch (error) {
      /* Приватный режим или переполненное хранилище – просто живём до перезагрузки. */
    }
  }

  function plural(count, one, few, many) {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
    return many;
  }

  /* ---------- Отрисовка билета, счётчика и истории ---------- */

  function renderCard(options = {}) {
    const animate = Boolean(options.animate);
    const quick = Boolean(options.quick);
    const item = drawn[active] ? byId.get(drawn[active]) : null;

    if (!item) {
      card.classList.add('fortune--empty');
      labelEl.textContent = 'Ваше предсказание';
      tagEl.textContent = 'пока в тумане';
      textEl.textContent = 'Шар ещё молчит. Встряхните его – и он прошепчет что-то доброе про ваш 2027 год.';
      countEl.textContent = '00 / 03';
    } else {
      card.classList.remove('fortune--empty');
      labelEl.textContent = 'Предсказание ' + ORDINALS[active];
      tagEl.textContent = item.tag;
      textEl.textContent = item.text;
      countEl.textContent = String(active + 1).padStart(2, '0') + ' / 03';
    }

    if (animate) {
      body.classList.remove('is-revealing');
      void body.offsetWidth;
      body.style.setProperty('--reveal-duration', quick ? '280ms' : '560ms');
      body.classList.add('is-revealing');
    }
  }

  function remainingLabel(remaining) {
    if (remaining === 0) return 'Все три встряски позади';
    if (remaining === 3) return 'В запасе 3 встряски';
    const noun = plural(remaining, 'встряска', 'встряски', 'встрясок');
    return remaining === 1 ? 'Осталась 1 ' + noun : 'Осталось ' + remaining + ' ' + noun;
  }

  function renderControls() {
    const remaining = MAX_SHAKES - drawn.length;

    pips.forEach((pip, index) => {
      pip.classList.toggle('is-used', index >= remaining);
    });

    button.disabled = remaining === 0;
    button.classList.toggle('is-busy', isBusy);

    if (isBusy) {
      button.setAttribute('aria-busy', 'true');
    } else {
      button.removeAttribute('aria-busy');
    }

    if (remaining === 0) {
      buttonLabel.textContent = 'Три предсказания ваши';
    } else if (isBusy) {
      buttonLabel.textContent = 'Снег кружится…';
    } else if (remaining === 3) {
      buttonLabel.textContent = 'Встряхнуть шар';
    } else if (remaining === 2) {
      buttonLabel.textContent = 'Встряхнуть ещё раз';
    } else {
      buttonLabel.textContent = 'Встряхнуть в последний раз';
    }

    attemptsText.textContent = remainingLabel(remaining);
  }

  function onTabClick(event) {
    const tab = event.currentTarget;
    const index = Number(tab.dataset.index);
    selectPrediction(index);
  }

  function renderHistory() {
    while (historyTabs.children.length < drawn.length) {
      const index = historyTabs.children.length;
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'history__tab';
      tab.dataset.index = String(index);
      tab.textContent = String(index + 1);
      tab.addEventListener('click', onTabClick);
      historyTabs.appendChild(tab);
    }

    while (historyTabs.children.length > drawn.length) {
      historyTabs.lastElementChild.remove();
    }

    Array.from(historyTabs.children).forEach((tab, index) => {
      tab.setAttribute('aria-label', 'Предсказание ' + ORDINALS[index]);
      tab.setAttribute('aria-pressed', index === active ? 'true' : 'false');
    });

    const visible = drawn.length >= 2;
    historyEl.classList.toggle('is-visible', visible);
    historyEl.setAttribute('aria-hidden', visible ? 'false' : 'true');
  }

  function selectPrediction(index) {
    if (isBusy || index === active || index < 0 || index >= drawn.length) return;
    active = index;
    saveState();
    renderCard({ animate: true, quick: true });
    renderHistory();
  }

  /* ---------- Тряска и выпадение предсказания ---------- */

  function drawPrediction() {
    const available = PREDICTIONS.filter((item) => !drawn.includes(item.id));
    if (available.length === 0) return;

    const random = new Uint32Array(1);
    window.crypto.getRandomValues(random);
    const pick = available[random[0] % available.length];

    drawn.push(pick.id);
    active = drawn.length - 1;
    saveState();
    renderCard({ animate: true });
    renderHistory();
  }

  function handleShake() {
    if (isBusy || drawn.length >= MAX_SHAKES) return;

    isBusy = true;
    const reduced = motionQuery.matches;

    window.clearTimeout(drawTimer);
    window.clearTimeout(animTimer);

    stage.classList.remove('is-shaking');
    void stage.offsetWidth;
    stage.classList.add('is-shaking');

    renderControls();

    drawTimer = window.setTimeout(() => {
      drawPrediction();
      isBusy = false;
      renderControls();
    }, reduced ? 0 : 640);

    animTimer = window.setTimeout(() => {
      stage.classList.remove('is-shaking');
    }, reduced ? 0 : 980);
  }

  /* ---------- Снег внутри шара ---------- */

  function mulberry32(seed) {
    let value = seed >>> 0;
    return () => {
      value += 0x6d2b79f5;
      let next = value;
      next = Math.imul(next ^ (next >>> 15), next | 1);
      next ^= next + Math.imul(next ^ (next >>> 7), next | 61);
      return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
    };
  }

  function createSnow() {
    const layers = [
      { el: $('snowFar'), count: 26, rMin: 0.9, rMax: 1.7, durMin: 12, durMax: 19, alphaMin: 0.34, alphaMax: 0.62, drift: 10 },
      { el: $('snowMid'), count: 26, rMin: 1.7, rMax: 2.8, durMin: 9, durMax: 14, alphaMin: 0.58, alphaMax: 0.88, drift: 16 },
      { el: $('snowNear'), count: 14, rMin: 2.8, rMax: 4.3, durMin: 6.5, durMax: 10, alphaMin: 0.72, alphaMax: 0.97, drift: 22 }
    ];
    const reduced = motionQuery.matches;
    const random = mulberry32(2027);
    const ns = 'http://www.w3.org/2000/svg';

    layers.forEach((layer) => {
      if (!layer.el) return;
      const fragment = document.createDocumentFragment();

      for (let index = 0; index < layer.count; index += 1) {
        const flake = document.createElementNS(ns, 'circle');
        const radius = layer.rMin + random() * (layer.rMax - layer.rMin);
        const cx = 330 + (random() * 2 - 1) * 224;
        const cy = reduced ? 92 + random() * 424 : 310;
        const alpha = layer.alphaMin + random() * (layer.alphaMax - layer.alphaMin);
        const duration = layer.durMin + random() * (layer.durMax - layer.durMin);
        const drift = (random() * 2 - 1) * layer.drift;

        flake.setAttribute('cx', cx.toFixed(1));
        flake.setAttribute('cy', cy.toFixed(1));
        flake.setAttribute('r', radius.toFixed(2));
        flake.setAttribute('fill', '#FFFFFF');
        flake.setAttribute('opacity', alpha.toFixed(2));
        flake.setAttribute('class', 'flake');

        if (!reduced) {
          flake.style.setProperty('--dur', duration.toFixed(2) + 's');
          flake.style.setProperty('--delay', '-' + (random() * duration).toFixed(2) + 's');
          flake.style.setProperty('--drift', drift.toFixed(1) + 'px');
        }

        fragment.appendChild(flake);
      }

      layer.el.appendChild(fragment);
    });
  }

  /* ---------- Лёгкий наклон шара за курсором ---------- */

  function setupParallax() {
    if (!visual || !parallax) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return;

    const applyTilt = () => {
      tiltFrame = 0;
      parallax.style.setProperty('--tilt-x', tiltX.toFixed(2) + 'deg');
      parallax.style.setProperty('--tilt-y', tiltY.toFixed(2) + 'deg');
    };

    const schedule = () => {
      if (!tiltFrame) tiltFrame = window.requestAnimationFrame(applyTilt);
    };

    visual.addEventListener('pointermove', (event) => {
      if (motionQuery.matches || event.pointerType !== 'mouse') return;
      const rect = visual.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      tiltY = nx * 6;
      tiltX = -ny * 4;
      schedule();
    });

    visual.addEventListener('pointerleave', () => {
      tiltX = 0;
      tiltY = 0;
      schedule();
    });
  }

  /* ---------- Копирование ссылки ---------- */

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (error) {
        /* Пробуем запасной способ ниже. */
      }
    }

    try {
      const field = document.createElement('textarea');
      field.value = text;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.top = '-9999px';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand('copy');
      field.remove();
      return copied;
    } catch (error) {
      return false;
    }
  }

  async function handleCopy() {
    if (!copyButton || !copyLabel || !siteLink) return;
    const copied = await copyText(siteLink.href);

    window.clearTimeout(copyTimer);
    copyButton.classList.toggle('is-copied', copied);
    copyLabel.textContent = copied ? 'Ссылка скопирована' : 'Выделите ссылку выше';

    copyTimer = window.setTimeout(() => {
      copyButton.classList.remove('is-copied');
      copyLabel.textContent = 'Скопировать ссылку';
    }, 2400);
  }

  /* ---------- Запуск ---------- */

  const saved = loadState();
  drawn = saved.drawn;
  active = saved.active;

  createSnow();
  renderCard();
  renderHistory();
  renderControls();
  setupParallax();

  button.addEventListener('click', handleShake);
  body.addEventListener('animationend', () => body.classList.remove('is-revealing'));

  if (copyButton) {
    copyButton.addEventListener('click', handleCopy);
  }
})();
