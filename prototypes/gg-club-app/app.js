/* Gains & Growth Club – klickbarer Prototyp.
 * Kein Backend: Inhalte stehen unten in DATA, was Tamara anklickt, bleibt im
 * localStorage dieses Browsers. Alles Erfundene steht in [eckigen Klammern]
 * und wird gelb markiert (wie auf der Landing-Page). */
(() => {
  'use strict';

  // ---------------------------------------------------------------------------
  // Inhalte
  // ---------------------------------------------------------------------------
  const ROUND = { name: 'Frühjahrsrunde 2027', start: '[Datum]', size: 14 };
  const MEMBER = { name: 'Andrea' };
  const CALL_TIME = '[Donnerstag, 19:00 Uhr]';
  const whenOf = (i) => (state.calls[i] && state.calls[i].when) || CALL_TIME;
  const KEEP_UNTIL = '[Datum]';

  const PHASES = [
    {
      name: 'Fundament', topics: ['Stress verstehen', 'Schlaf & Selbstwahrnehmung'],
      outcome: 'Du erkennst, was Stress mit dir macht, und merkst es früher.',
      img: 'img/phase-1.webp', alt: 'Frau in gelber Jacke atmet im Herbstwald tief durch',
      video: '[ca. 25 Min.]',
      habits: ['[5 Min. bewusst atmen]', '[Vor 23 Uhr im Bett]', '[Abends 3 Zeilen: Wie war mein Stress heute?]', '[10 Min. draußen ohne Handy]'],
      material: ['[Workbook „Stress-Check“]', '[Abendroutine für besseren Schlaf]'],
    },
    {
      name: 'Nährboden', topics: ['Crashkurs Ernährung', 'Unterversorgung & Mythen'],
      outcome: 'Klarheit statt Regelwerk. Du ordnest Trends selbst ein.',
      img: 'img/phase-2.webp', alt: 'Hand mit Gabel über einer Bowl',
      video: '[ca. 30 Min.]',
      habits: ['[Protein zu jeder Hauptmahlzeit]', '[2 Liter trinken]', '[Eine Handvoll Gemüse mehr]', '[Ohne Bildschirm essen]'],
      material: ['[Teller-Kompass]', '[Mythen-Check: Trends einordnen]'],
    },
    {
      name: 'Kraft', topics: ['Trainingsgrundlagen', 'Basisübungen & Planung'],
      outcome: 'Du startest bei null und planst deine Woche selbst.',
      img: 'img/phase-3.webp', alt: 'Tamara in der Hocke, lachend',
      video: '[ca. 35 Min.]',
      habits: ['[2× pro Woche Krafttraining]', '[10 Min. Mobility am Morgen]', '[7.000 Schritte]'],
      material: ['[Basisübungen – Anleitung]', '[Wochenplan-Vorlage Krafttraining]'],
    },
    {
      name: 'Verbindung', topics: ['Emotionen, ANS, Stress', 'Sport, ANS & TRE®'],
      outcome: 'Du lernst, dich selbst zu beruhigen, auch an lauten Tagen.',
      img: 'img/phase-4.webp', alt: 'Frau liegt entspannt auf einer Decke im Grünen',
      video: '[ca. 30 Min.]',
      habits: ['[3 Min. Runterkommen-Übung]', '[Einmal am Tag spüren: Wie geht’s mir gerade?]', '[Bewegung ohne Leistungsziel]'],
      material: ['[Notfall-Karte: 3 Übungen zum Runterkommen]', '[TRE®-Einführung als Audio]'],
    },
    {
      name: 'Rhythmus', topics: ['Female Health: Zyklus', '(Peri-)Menopause'],
      outcome: 'Du verstehst deine Phase und planst mit ihr, nicht gegen sie.',
      img: 'img/phase-5.webp', alt: 'Frau mit Trinkflasche lächelt auf ihr Handy',
      video: '[ca. 30 Min.]',
      habits: ['[Energie & Symptome kurz notieren]', '[Training an die Tagesform anpassen]', '[Abends Licht dimmen]'],
      material: ['[Notizbogen Zyklus & Wechseljahre]', '[Training nach Phase planen]'],
    },
    {
      name: 'Zuhause im Körper', topics: ['Body Image, Acceptance, Recomp', 'Alles-oder-Nichts vs. Durchhalten'],
      outcome: 'Ein freundlicherer Blick und ein Dranbleib-System, das zu dir passt.',
      img: 'img/phase-6.webp', alt: 'Frau dehnt den Nacken, Augen geschlossen',
      video: '[ca. 30 Min.]',
      habits: ['[Ein freundlicher Satz an mich]', '[Nach einem schlechten Tag: kleinster nächster Schritt]', '[Spiegel-Moment ohne Bewertung]'],
      material: ['Body-Acceptance-Übungen', 'Habit-Tracker zum Ausdrucken'],
    },
  ];

  // Fragen anderer Mitglieder (erfunden), je Live-Call
  const SEED_QUESTIONS = [
    [{ by: '[Claudia]', text: '[Ich wache fast jede Nacht um 3 Uhr auf. Hat das mit Stress zu tun?]' }, { by: null, text: '[Wie merke ich, dass ich gestresst bin, bevor es zu spät ist?]' }],
    [{ by: null, text: '[Brauche ich Nahrungsergänzung, oder reicht normales Essen?]' }, { by: '[Petra]', text: '[Ist Intervallfasten ab 40 sinnvoll?]' }],
    [{ by: '[Sabine]', text: '[Ich habe Knieprobleme. Welche Basisübungen gehen trotzdem?]' }, { by: null, text: '[Wie viel Gewicht soll ich am Anfang nehmen?]' }],
    [{ by: null, text: '[Was mache ich, wenn mich die Übung eher aufwühlt als beruhigt?]' }],
    [{ by: '[Karin]', text: '[Woran erkenne ich, dass ich in der Perimenopause bin?]' }],
    [{ by: null, text: '[Wie bleibe ich nach den 12 Wochen dran, ohne Gruppe?]' }],
  ];

  const MEMBERS = ['Andrea', 'Birgit', 'Claudia', 'Daniela', 'Elke', 'Gabi', 'Karin', 'Martina', 'Monika', 'Nicole', 'Petra', 'Sabine', 'Silvia', 'Ursula']
    .map((n, i) => ({ name: '[' + n + ']', early: i < 10 }));

  const OPEN_QUESTIONS = [
    'Feste Runde mit gemeinsamem Start – oder laufender Einstieg? (Der Prototyp nimmt eine feste Runde an.)',
    'Wann startet die Frühjahrsrunde 2027 genau?',
    'Bis wann bleiben Videos und Aufzeichnungen nach dem Club zugänglich?',
    'An welchem Wochentag und um wie viel Uhr finden die Live-Calls statt?',
    'Wie lang werden die Videos je Phase?',
    'Welches Boost-Material gibt es je Phase konkret?',
    'Passen die Gewohnheits-Vorschläge je Phase – was fehlt, was fliegt raus?',
    'Wie lautet deine Begrüßung beim ersten Öffnen der App?',
  ];

  // Zeitpunkte für den Zeitreise-Schalter. Tag 1 = Montag der ersten Woche.
  const TIMES = {
    w1: { label: 'Woche 1', hint: 'Alles neu, Phase 1 offen', week: 1, today: 3 },
    w5: { label: 'Woche 5', hint: 'Phase 3 offen, Live-Call übermorgen', week: 5, today: 30 },
    after: { label: 'Nach dem Club', hint: 'Was bleibt', week: 13, today: 86, after: true },
  };
  const WEEKDAYS = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

  // Live-Call einer Phase: Donnerstag der ersten Phasenwoche
  const callDay = (i) => (i * 2) * 7 + 4;

  // ---------------------------------------------------------------------------
  // Zustand (localStorage)
  // ---------------------------------------------------------------------------
  const KEY = 'gg-club-prototyp-v1';
  const fresh = () => ({
    role: 'member', time: 'w1', onboarded: false,
    habits: [], checks: {}, reviewed: [], watched: {},
    questions: [], answered: {}, calls: {}, seededFor: {},
  });
  let state;
  try { state = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { state = fresh(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* privat-Modus */ } };

  const T = () => TIMES[state.time];
  const openCount = () => (T().after ? 6 : Math.ceil(T().week / 2));
  const currentPhase = () => openCount() - 1;
  const uid = () => Math.random().toString(36).slice(2, 9);

  // Beispiel-Stand, wenn man ohne Onboarding direkt nach Woche 5 / Nach dem Club springt
  function seedIfNeeded() {
    if (state.time === 'w1' || state.seededFor[state.time]) return;
    state.seededFor[state.time] = true;
    const upto = currentPhase();
    if (!state.habits.length) {
      for (let p = 0; p < upto; p++) {
        PHASES[p].habits.slice(0, 2).forEach((text) => state.habits.push({ id: uid(), text, phase: p }));
      }
      state.onboarded = true;
    }
    for (let p = 0; p < upto; p++) {
      if (!state.reviewed.includes(p)) state.reviewed.push(p);
      if (!(p in state.watched)) state.watched[p] = true;
    }
    if (T().after && !state.reviewed.includes(5)) state.reviewed.push(5);
    if (T().after && !(5 in state.watched)) state.watched[5] = true;
    save();
  }

  // ---------------------------------------------------------------------------
  // Helfer
  // ---------------------------------------------------------------------------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const txt = (s) => esc(s)
    .replace(/\[([^\]]+)\]/g, '<mark class="ph">[$1]</mark>')
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const $ = (sel, root = document) => root.querySelector(sel);

  function relDay(day) {
    const d = day - T().today;
    if (d === 0) return 'heute';
    if (d === 1) return 'morgen';
    if (d === 2) return 'übermorgen';
    if (d > 0 && d < 7) return 'in ' + d + ' Tagen';
    if (d === -1) return 'gestern';
    return 'Woche ' + (Math.floor((day - 1) / 7) + 1);
  }

  function callStatus(i) {
    if (i >= openCount()) return 'locked';
    return callDay(i) < T().today ? 'past' : 'upcoming';
  }
  const nextCall = () => {
    for (let i = 0; i < 6; i++) if (callStatus(i) === 'upcoming') return i;
    return -1;
  };
  const callInfo = (i) => Object.assign({ zoom: 'https://zoom.us/j/[Meeting-ID]', rec: callStatus(i) === 'past' ? 'https://vimeo.com/[Aufzeichnung]' : '' }, state.calls[i] || {});

  // Habit-Haken: gespeichert true/false; vergangene Tage ohne Eintrag sind ab Woche 5 beispielhaft vorbefüllt
  function isChecked(h, day) {
    const k = h.id + '|' + day;
    if (k in state.checks) return state.checks[k];
    if (state.time === 'w1' || day >= T().today) return false;
    const n = [...(h.id + day)].reduce((a, c) => a + c.charCodeAt(0), 0);
    return n % 10 < 6;
  }

  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-on'), 2600);
  }

  // ---------------------------------------------------------------------------
  // Routing
  // ---------------------------------------------------------------------------
  const MEMBER_TABS = [
    { href: '#/heute', label: 'Heute', icon: 'home' },
    { href: '#/phasen', label: 'Phasen', icon: 'path' },
    { href: '#/calls', label: 'Live-Calls', icon: 'video' },
    { href: '#/material', label: 'Material', icon: 'box' },
  ];
  const COACH_TABS = [
    { href: '#/coach/calls', label: 'Live-Calls', icon: 'video' },
    { href: '#/coach/mitglieder', label: 'Mitglieder', icon: 'people' },
  ];
  const ICONS = {
    home: '<path d="M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/>',
    path: '<circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8 18h5a3.5 3.5 0 0 0 0-7h-2a3.5 3.5 0 0 1 0-7h4.8"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="m16 10.5 5-3v9l-5-3z"/>',
    box: '<path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5z"/><path d="M4 8.5 12 13l8-4.5M12 13v7"/>',
    people: '<circle cx="9" cy="8.5" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9.5" r="2.4"/><path d="M15.5 14.2A4.5 4.5 0 0 1 21 18.5"/>',
    play: '<path d="M8 5.5v13l11-6.5z"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    down: '<path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/>',
    back: '<path d="M15 5 8 12l7 7"/>',
  };
  const icon = (name, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;

  function route() {
    const h = location.hash || '';
    const parts = h.replace(/^#\/?/, '').split('/').filter(Boolean);
    if (state.role === 'coach') {
      if (parts[0] !== 'coach') return { name: 'coach-calls' };
      if (parts[1] === 'call' && parts[2] != null) return { name: 'coach-call', i: Number(parts[2]) };
      if (parts[1] === 'mitglieder') return { name: 'coach-members' };
      return { name: 'coach-calls' };
    }
    if (parts[0] === 'phase' && parts[1] != null) return { name: 'phase', i: Number(parts[1]) };
    if (parts[0] === 'phasen') return { name: 'phases' };
    if (parts[0] === 'calls') return { name: 'calls' };
    if (parts[0] === 'material') return { name: 'material' };
    return { name: 'today' };
  }

  // ---------------------------------------------------------------------------
  // Ansichten – Mitglied
  // ---------------------------------------------------------------------------
  function viewOnboarding(step) {
    const steps = [
      () => `
        <div class="onb">
          <img class="onb-photo" src="img/tamara.webp" alt="Tamara Dörr lächelt in die Kamera" width="200" height="200">
          <p class="script">willkommen im Club</p>
          <h1 class="display">Schön, dass du da bist, ${esc(MEMBER.name)}.</h1>
          <p class="lead">${txt('[In den nächsten 12 Wochen sortieren wir gemeinsam, was dein Körper wirklich braucht. Schritt für Schritt, ohne Druck. Ich freu mich auf dich! – Tamara]')}</p>
          <p class="note">Angemeldet über den Link aus deiner E-Mail. Kein Passwort nötig.</p>
        </div>`,
      () => `
        <div class="onb">
          <p class="script">deine runde</p>
          <h1 class="display">${esc(ROUND.name)}</h1>
          <p class="lead">Start am ${txt(ROUND.start)}. Du gehst die 12 Wochen gemeinsam mit ${ROUND.size - 1} anderen Frauen.</p>
          <ol class="mini-path">
            ${PHASES.map((p, i) => `<li><span class="num">${i + 1}</span><span><b>${esc(p.name)}</b><small>Woche ${i * 2 + 1}–${i * 2 + 2}</small></span></li>`).join('')}
          </ol>
          <p class="note">Alle 2 Wochen öffnet eine neue Phase, mit 1 Video und 1 Live-Call. Was offen ist, bleibt offen.</p>
        </div>`,
      () => `
        <div class="onb">
          <h1 class="display">Was willst du in Phase 1 üben?</h1>
          <p class="lead">Such dir aus, was zu dir passt. Ein verpasster Tag ist kein Fehler, nur ein Tag.</p>
          <form id="onb-habits" class="habit-pick">
            ${PHASES[0].habits.map((h, i) => `<label class="pick"><input type="checkbox" name="h" value="${esc(h)}" ${i < 2 ? 'checked' : ''}><span>${txt(h)}</span></label>`).join('')}
            <label class="field"><span>Eigene Gewohnheit (optional)</span><input type="text" name="own" maxlength="60" placeholder="z. B. Mittags 5 Min. Pause"></label>
          </form>
        </div>`,
    ];
    return `
      <section class="onb-wrap">
        <div class="dots" aria-label="Schritt ${step + 1} von 3">${[0, 1, 2].map((i) => `<span class="${i === step ? 'on' : ''}"></span>`).join('')}</div>
        ${steps[step]()}
        <div class="onb-actions">
          ${step > 0 ? '<button type="button" class="btn btn-ghost" data-act="onb-back">Zurück</button>' : '<span></span>'}
          <button type="button" class="btn" data-act="onb-next">${step < 2 ? 'Weiter' : 'Los geht’s'}</button>
        </div>
      </section>`;
  }
  let onbStep = 0;

  function habitRows() {
    const today = T().today;
    const weekStart = Math.floor((today - 1) / 7) * 7 + 1;
    if (!state.habits.length) {
      return `<p class="empty">Noch keine Gewohnheiten. <button type="button" class="link" data-act="review" data-phase="${currentPhase()}">Vorschläge ansehen</button></p>`;
    }
    return `<ul class="habits">${state.habits.map((h) => {
      const done = isChecked(h, today);
      const days = Array.from({ length: 7 }, (_, k) => weekStart + k);
      return `
        <li class="habit ${done ? 'is-done' : ''}">
          <button type="button" class="habit-main" data-act="check" data-id="${h.id}" data-day="${today}" aria-pressed="${done}">
            <span class="tick">${icon('check')}</span>
            <span class="habit-text">${txt(h.text)}</span>
          </button>
          <div class="week" aria-label="Diese Woche">
            ${days.map((d, k) => {
              const future = d > today;
              const on = !future && isChecked(h, d);
              return `<button type="button" class="day ${on ? 'on' : ''} ${d === today ? 'today' : ''}" ${future ? 'disabled' : ''} data-act="check" data-id="${h.id}" data-day="${d}" aria-pressed="${on}" aria-label="${WEEKDAYS[k]}${on ? ', erledigt' : ''}">${WEEKDAYS[k]}</button>`;
            }).join('')}
          </div>
        </li>`;
    }).join('')}</ul>`;
  }

  function viewToday() {
    const t = T();
    const cp = currentPhase();
    const p = PHASES[cp];
    const nc = nextCall();
    const needsReview = !t.after && !state.reviewed.includes(cp);

    const phaseCard = t.after ? `
      <section class="card card-pink">
        <p class="script on-pink">du hast es geschafft</p>
        <h2 class="title">12 Wochen. 6 Phasen. Alles deins.</h2>
        <ul class="keep">
          <li>${icon('check')}<span><b>Boost-Material</b> gehört dir für immer – lade es dir herunter.</span></li>
          <li>${icon('check')}<span><b>Videos und Aufzeichnungen</b> kannst du bis ${txt(KEEP_UNTIL)} ansehen.</span></li>
          <li>${icon('check')}<span>Dein <b>Habit-Tracker</b> bleibt. Dein Dranbleib-System läuft weiter.</span></li>
        </ul>
        <a class="btn btn-light" href="#/material">Zum Boost-Material</a>
      </section>` : `
      <a class="card phase-now" href="#/phase/${cp}">
        <img src="${p.img}" alt="" loading="lazy">
        <div class="phase-now-body">
          <span class="tag">Phase ${cp + 1} von 6 · Woche ${t.week} von 12</span>
          <h2 class="title">${esc(p.name)}</h2>
          <p>${esc(p.topics.join(' · '))}</p>
          <span class="go">${state.watched[cp] ? 'Video nochmal ansehen' : 'Video ansehen'} ${icon('play', 'ic ic-sm')}</span>
        </div>
      </a>`;

    const callCard = nc >= 0 ? `
      <section class="card call-next">
        <div class="call-when"><span class="big">${esc(relDay(callDay(nc)))}</span><span>${txt(whenOf(nc))}</span></div>
        <div>
          <h2 class="title-sm">Live-Call ${esc(PHASES[nc].name)}</h2>
          <p class="muted">Fragen bis zum Call einreichen – auch anonym.</p>
          <div class="row">
            <button type="button" class="btn btn-sm" data-act="ask" data-call="${nc}">Frage stellen</button>
            <a class="btn btn-sm btn-ghost" href="#/calls">Details</a>
          </div>
        </div>
      </section>` : '';

    const review = needsReview ? `
      <section class="card card-lila">
        <h2 class="title-sm">Neu in Phase ${cp + 1}: Vorschläge für dich</h2>
        <p>${p.habits.length} neue Gewohnheiten zu „${esc(p.name)}“. Du entscheidest, was du dazunimmst – und was von vorher bleibt.</p>
        <button type="button" class="btn btn-sm" data-act="review" data-phase="${cp}">Ansehen</button>
      </section>` : '';

    return `
      <section class="hello">
        <p class="script">${t.after ? 'schön, dass du noch da bist' : 'hallo ' + esc(MEMBER.name.toLowerCase())}</p>
        <h1 class="display">${t.after ? 'Und jetzt: dein Weg.' : 'Heute für dich'}</h1>
      </section>
      ${review}
      ${phaseCard}
      ${callCard}
      <section class="block">
        <div class="block-head">
          <h2 class="title-sm">Deine Gewohnheiten</h2>
          <button type="button" class="link" data-act="review" data-phase="${cp}">Bearbeiten</button>
        </div>
        <p class="muted small">Nur du siehst das. Kein Streak, kein Druck.</p>
        ${habitRows()}
      </section>`;
  }

  function viewPhases() {
    const oc = openCount();
    return `
      <section class="hello">
        <h1 class="display">6 Phasen</h1>
        <p class="lead">Jede baut auf der letzten auf. Alle 2 Wochen öffnet die nächste.</p>
      </section>
      <ol class="phase-list">
        ${PHASES.map((p, i) => {
          const open = i < oc;
          const inner = `
            <span class="num">${open && state.watched[i] ? icon('check', 'ic ic-sm') : i + 1}</span>
            <span class="pl-body">
              <b>${esc(p.name)}</b>
              <small>${esc(p.topics.join(' · '))}</small>
              <small class="pl-state">${open ? (i === currentPhase() && !T().after ? 'Jetzt dran · Woche ' + (i * 2 + 1) + '–' + (i * 2 + 2) : state.watched[i] ? 'Video gesehen' : 'Offen') : 'Öffnet in Woche ' + (i * 2 + 1)}</small>
            </span>
            ${open ? '' : icon('lock', 'ic ic-lock')}`;
          return `<li class="pl ${open ? '' : 'is-locked'} ${i === currentPhase() && !T().after ? 'is-now' : ''}">${open ? `<a href="#/phase/${i}">${inner}</a>` : `<div aria-disabled="true">${inner}</div>`}</li>`;
        }).join('')}
      </ol>`;
  }

  function viewPhase(i) {
    const p = PHASES[i];
    if (!p) return viewPhases();
    if (i >= openCount()) {
      return `${backLink('#/phasen', 'Phasen')}<section class="hello"><h1 class="display">${esc(p.name)}</h1><p class="lead">Öffnet in Woche ${i * 2 + 1}. Bis dahin: eins nach dem anderen.</p></section>`;
    }
    const st = callStatus(i);
    const ci = callInfo(i);
    return `
      ${backLink('#/phasen', 'Phasen')}
      <section class="phase-hero">
        <span class="tag">Phase ${i + 1} · Woche ${i * 2 + 1}–${i * 2 + 2}</span>
        <h1 class="display">${esc(p.name)}</h1>
      </section>
      <button type="button" class="video" data-act="video" data-phase="${i}" aria-label="Video ${esc(p.name)} abspielen">
        <img src="${p.img}" alt="${esc(p.alt)}">
        <span class="play">${icon('play')}</span>
        <span class="video-meta">Video · ${txt(p.video)}${state.watched[i] ? ' · gesehen' : ''}</span>
      </button>
      <section class="block">
        <h2 class="title-sm">Darum geht’s</h2>
        <ul class="topics">${p.topics.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        <p class="outcome"><span class="script-sm">danach</span> ${esc(p.outcome)}</p>
      </section>
      <section class="block">
        <h2 class="title-sm">Live-Call</h2>
        <div class="list-row">
          <span>${st === 'past' ? 'Woche ' + (i * 2 + 1) + ' · vorbei' : esc(relDay(callDay(i))) + ' · ' + txt(whenOf(i))}</span>
          ${st === 'past'
            ? `<button type="button" class="btn btn-sm btn-ghost" data-act="recording" data-call="${i}">${icon('play', 'ic ic-sm')} Aufzeichnung</button>`
            : `<button type="button" class="btn btn-sm" data-act="ask" data-call="${i}">Frage stellen</button>`}
        </div>
        ${st !== 'past' ? `<p class="muted small">Zoom-Link: ${txt(ci.zoom)}</p>` : ''}
      </section>
      <section class="block">
        <h2 class="title-sm">Boost-Material</h2>
        ${materialRows(i)}
      </section>
      <section class="block">
        <h2 class="title-sm">Gewohnheiten zu dieser Phase</h2>
        <ul class="plain">${p.habits.map((h) => `<li>${txt(h)}${state.habits.some((x) => x.text === h) ? ' <span class="pill">in deinem Tracker</span>' : ''}</li>`).join('')}</ul>
        <button type="button" class="btn btn-sm btn-ghost" data-act="review" data-phase="${i}">Gewohnheiten anpassen</button>
      </section>`;
  }

  const backLink = (href, label) => `<a class="back" href="${href}">${icon('back', 'ic ic-sm')} ${esc(label)}</a>`;

  function materialRows(i) {
    return `<ul class="files">${PHASES[i].material.map((m) => `
      <li><button type="button" class="file" data-act="download" data-name="${esc(m)}">
        <span class="file-ic">${icon('down', 'ic ic-sm')}</span><span>${txt(m)}</span><small>PDF</small>
      </button></li>`).join('')}</ul>`;
  }

  function myQuestions(i) {
    const mine = state.questions.filter((q) => q.call === i);
    if (!mine.length) return '';
    return `<ul class="qs">${mine.map((q) => `<li><p>${esc(q.text)}</p><small>${q.anon ? 'Anonym' : 'Mit deinem Namen'}${state.answered[q.id] ? ' · im Call beantwortet' : ''}</small></li>`).join('')}</ul>`;
  }

  function viewCalls() {
    const nc = nextCall();
    return `
      <section class="hello">
        <h1 class="display">Live-Calls</h1>
        <p class="lead">Einer pro Phase, via Zoom, mit Aufzeichnung.</p>
      </section>
      ${nc >= 0 ? `
        <section class="card call-next">
          <div class="call-when"><span class="big">${esc(relDay(callDay(nc)))}</span><span>${txt(whenOf(nc))}</span></div>
          <div>
            <h2 class="title-sm">Phase ${nc + 1}: ${esc(PHASES[nc].name)}</h2>
            <div class="row">
              <button type="button" class="btn btn-sm" data-act="zoom" data-call="${nc}">Zoom öffnen</button>
              <button type="button" class="btn btn-sm btn-ghost" data-act="ask" data-call="${nc}">Frage stellen</button>
            </div>
            ${myQuestions(nc)}
          </div>
        </section>` : ''}
      <section class="block">
        <h2 class="title-sm">Alle Calls</h2>
        <ul class="call-list">
          ${PHASES.map((p, i) => {
            const st = callStatus(i);
            return `<li class="cl cl-${st}">
              <span class="num">${i + 1}</span>
              <span class="cl-body"><b>${esc(p.name)}</b><small>${st === 'locked' ? 'Woche ' + (i * 2 + 1) : esc(relDay(callDay(i)))} · ${txt(whenOf(i))}</small>${myQuestions(i) && i !== nc ? myQuestions(i) : ''}</span>
              ${st === 'past' ? `<button type="button" class="btn btn-sm btn-ghost" data-act="recording" data-call="${i}">${icon('play', 'ic ic-sm')}<span class="sr">Aufzeichnung</span></button>` : st === 'locked' ? icon('lock', 'ic ic-lock') : '<span class="pill">Nächster</span>'}
            </li>`;
          }).join('')}
        </ul>
        ${T().after ? `<p class="muted small">Aufzeichnungen bleiben bis ${txt(KEEP_UNTIL)} abrufbar.</p>` : ''}
      </section>`;
  }

  function viewMaterial() {
    const oc = openCount();
    return `
      <section class="hello">
        <h1 class="display">Boost-Material</h1>
        <p class="lead">Zum Behalten. ${T().after ? 'Alles gehört dir – auch nach dem Club.' : 'Mit jeder Phase kommt neues dazu.'}</p>
      </section>
      ${PHASES.map((p, i) => i < oc ? `
        <section class="block">
          <h2 class="title-sm"><span class="num num-sm">${i + 1}</span> ${esc(p.name)}</h2>
          ${materialRows(i)}
        </section>` : `
        <section class="block is-locked">
          <h2 class="title-sm"><span class="num num-sm">${i + 1}</span> ${esc(p.name)} ${icon('lock', 'ic ic-lock')}</h2>
          <p class="muted small">Kommt in Woche ${i * 2 + 1}.</p>
        </section>`).join('')}`;
  }

  // ---------------------------------------------------------------------------
  // Ansichten – Coach
  // ---------------------------------------------------------------------------
  function allQuestions(i) {
    const seeded = (SEED_QUESTIONS[i] || []).map((q, k) => ({ id: 'seed-' + i + '-' + k, by: q.by, text: q.text, seed: true }));
    const mine = state.questions.filter((q) => q.call === i).map((q) => ({ id: q.id, by: q.anon ? null : '[' + MEMBER.name + ']', text: q.text }));
    return [...seeded, ...mine].map((q) => Object.assign(q, { answered: q.id in state.answered ? state.answered[q.id] : (q.seed && callStatus(i) === 'past') }));
  }

  function viewCoachCalls() {
    return `
      <section class="hello">
        <p class="script">hallo tamara</p>
        <h1 class="display">Live-Calls</h1>
        <p class="lead">${esc(ROUND.name)} · ${T().after ? 'abgeschlossen' : 'Woche ' + T().week + ' von 12'}</p>
      </section>
      <ul class="call-list coach">
        ${PHASES.map((p, i) => {
          const st = callStatus(i);
          const qs = st === 'locked' ? [] : allQuestions(i);
          const open = qs.filter((q) => !q.answered).length;
          return `<li class="cl cl-${st}"><a href="#/coach/call/${i}">
            <span class="num">${i + 1}</span>
            <span class="cl-body"><b>${esc(p.name)}</b><small>${st === 'locked' ? 'Woche ' + (i * 2 + 1) : esc(relDay(callDay(i)))} · ${txt(whenOf(i))}</small></span>
            ${st === 'locked' ? '<span class="pill pill-muted">geplant</span>' : open ? `<span class="pill">${open} ${open === 1 ? 'Frage' : 'Fragen'}</span>` : st === 'past' ? '<span class="pill pill-muted">erledigt</span>' : ''}
          </a></li>`;
        }).join('')}
      </ul>`;
  }

  function viewCoachCall(i) {
    const p = PHASES[i];
    if (!p) return viewCoachCalls();
    const st = callStatus(i);
    const ci = callInfo(i);
    const qs = st === 'locked' ? [] : allQuestions(i);
    return `
      ${backLink('#/coach/calls', 'Live-Calls')}
      <section class="hello">
        <span class="tag">Phase ${i + 1} · ${st === 'past' ? 'vorbei' : st === 'locked' ? 'Woche ' + (i * 2 + 1) : esc(relDay(callDay(i)))}</span>
        <h1 class="display">${esc(p.name)}</h1>
      </section>
      <form class="block form" data-form="call" data-call="${i}">
        <h2 class="title-sm">Termin</h2>
        <label class="field"><span>Wann</span><input type="text" name="when" value="${esc(whenOf(i))}"></label>
        <label class="field"><span>Zoom-Link</span><input type="url" name="zoom" value="${esc(ci.zoom)}" inputmode="url"></label>
        ${st === 'past' ? `<label class="field"><span>Aufzeichnung (Link)</span><input type="url" name="rec" value="${esc(ci.rec)}" inputmode="url" placeholder="https://…"></label>` : ''}
        <button type="submit" class="btn btn-sm">Speichern</button>
      </form>
      <section class="block">
        <h2 class="title-sm">Fragen der Mitglieder ${qs.length ? `<span class="pill">${qs.filter((q) => !q.answered).length} offen</span>` : ''}</h2>
        ${st === 'locked' ? '<p class="muted small">Fragen kommen, sobald die Phase offen ist.</p>' : qs.length ? `<ul class="qs coach-qs">${qs.map((q) => `
          <li class="${q.answered ? 'is-done' : ''}">
            <button type="button" class="q-tick" data-act="answer" data-id="${q.id}" aria-pressed="${q.answered}" aria-label="Als beantwortet markieren">${icon('check')}</button>
            <div><p>${txt(q.text)}</p><small>${q.by ? txt(q.by) : 'Anonym'}</small></div>
          </li>`).join('')}</ul>` : '<p class="muted small">Noch keine Fragen.</p>'}
      </section>`;
  }

  function viewCoachMembers() {
    return `
      <section class="hello">
        <h1 class="display">Mitglieder</h1>
        <p class="lead">${esc(ROUND.name)} · Start ${txt(ROUND.start)}</p>
      </section>
      <div class="stats">
        <div><span class="big">${MEMBERS.length}</span><small>Mitglieder</small></div>
        <div><span class="big">${MEMBERS.filter((m) => m.early).length}</span><small>Early Bird</small></div>
      </div>
      <ul class="members">${MEMBERS.map((m) => `<li><span class="avatar" aria-hidden="true">${esc(m.name.replace(/[[\]]/g, '')[0])}</span><span>${txt(m.name)}</span>${m.early ? '<span class="pill">Early Bird</span>' : ''}</li>`).join('')}</ul>
      <p class="muted small">Namen erfunden. Die Habit-Tracker der Mitglieder sind privat und hier bewusst nicht sichtbar.</p>`;
  }

  // ---------------------------------------------------------------------------
  // Sheets (Dialoge)
  // ---------------------------------------------------------------------------
  const sheet = $('#sheet');
  function openSheet(html) {
    $('#sheet-body').innerHTML = html;
    if (!sheet.open) sheet.showModal();
    const f = sheet.querySelector('input, textarea, button');
    if (f) f.focus();
  }
  const closeSheet = () => sheet.open && sheet.close();
  sheet.addEventListener('click', (e) => { if (e.target === sheet) closeSheet(); });

  function sheetHead(title) {
    return `<div class="sheet-head"><h2 class="title-sm" id="sheet-title">${title}</h2><button type="button" class="x" data-act="close" aria-label="Schließen">×</button></div>`;
  }

  function demoSheet() {
    const radio = (name, val, label, hint, cur) => `<label class="pick"><input type="radio" name="${name}" value="${val}" ${cur === val ? 'checked' : ''}><span><b>${label}</b>${hint ? `<small>${hint}</small>` : ''}</span></label>`;
    openSheet(`
      ${sheetHead('Demo-Steuerung')}
      <p class="muted small">Nur für die Vorführung – gehört nicht zur App.</p>
      <form id="demo-form">
        <fieldset><legend>Ansicht</legend>
          ${radio('role', 'member', 'Mitglied', 'So sieht ' + MEMBER.name + ' die App', state.role)}
          ${radio('role', 'coach', 'Coach', 'Tamaras Ansicht', state.role)}
        </fieldset>
        <fieldset><legend>Zeitpunkt</legend>
          ${Object.entries(TIMES).map(([k, t]) => radio('time', k, t.label, t.hint, state.time)).join('')}
        </fieldset>
        <button type="submit" class="btn">Übernehmen</button>
      </form>
      <details class="open-qs">
        <summary>Offene Fragen an Tamara (${OPEN_QUESTIONS.length})</summary>
        <ol>${OPEN_QUESTIONS.map((q) => `<li>${esc(q)}</li>`).join('')}</ol>
        <p class="muted small">Alles in <mark class="ph">[eckigen Klammern]</mark> ist erfunden und wartet auf echte Inhalte.</p>
      </details>
      <button type="button" class="btn btn-ghost btn-block" data-act="reset">Demo zurücksetzen</button>`);
  }

  function askSheet(i) {
    openSheet(`
      ${sheetHead('Frage für den Live-Call')}
      <p class="muted small">Phase ${i + 1}: ${esc(PHASES[i].name)}. Nur Tamara sieht deine Frage, die Antwort kommt im Call und in der Aufzeichnung.</p>
      <form id="ask-form" data-call="${i}">
        <label class="field"><span>Deine Frage</span><textarea name="text" rows="4" required maxlength="500" placeholder="Was beschäftigt dich?"></textarea></label>
        <fieldset class="seg"><legend>Tamara sieht</legend>
          <label><input type="radio" name="anon" value="0" checked><span>meinen Namen</span></label>
          <label><input type="radio" name="anon" value="1"><span>anonym</span></label>
        </fieldset>
        <button type="submit" class="btn btn-block">Frage senden</button>
      </form>`);
  }

  function reviewSheet(pi) {
    const p = PHASES[pi];
    const have = new Set(state.habits.map((h) => h.text));
    const others = state.habits.filter((h) => !p.habits.includes(h.text));
    openSheet(`
      ${sheetHead('Gewohnheiten · Phase ' + (pi + 1))}
      <form id="review-form" data-phase="${pi}">
        <fieldset><legend>Vorschläge zu „${esc(p.name)}“</legend>
          ${p.habits.map((h) => `<label class="pick"><input type="checkbox" name="new" value="${esc(h)}" ${have.has(h) ? 'checked' : ''}><span>${txt(h)}</span></label>`).join('')}
        </fieldset>
        ${others.length ? `<fieldset><legend>Behältst du die bisherigen?</legend>
          ${others.map((h) => `<label class="pick"><input type="checkbox" name="keep" value="${h.id}" checked><span>${txt(h.text)}${h.phase != null ? `<small>aus Phase ${h.phase + 1}</small>` : '<small>eigene</small>'}</span></label>`).join('')}
        </fieldset>` : ''}
        <label class="field"><span>Eigene Gewohnheit (optional)</span><input type="text" name="own" maxlength="60" placeholder="z. B. Mittags 5 Min. Pause"></label>
        <button type="submit" class="btn btn-block">Speichern</button>
      </form>`);
  }

  // ---------------------------------------------------------------------------
  // Rendern
  // ---------------------------------------------------------------------------
  function render() {
    seedIfNeeded();
    const app = $('#app');
    const coach = state.role === 'coach';
    app.classList.toggle('is-coach', coach);
    const r = route();
    const onboarding = !coach && state.time === 'w1' && !state.onboarded;
    app.classList.toggle('is-onboarding', onboarding);

    let html;
    if (onboarding) html = viewOnboarding(onbStep);
    else if (coach) html = r.name === 'coach-call' ? viewCoachCall(r.i) : r.name === 'coach-members' ? viewCoachMembers() : viewCoachCalls();
    else html = { today: viewToday, phases: viewPhases, calls: viewCalls, material: viewMaterial }[r.name]?.() ?? viewPhase(r.i);

    $('#screen').innerHTML = html;
    $('#bar-title').textContent = coach ? 'Coach · ' + ROUND.name : T().after ? 'Gains & Growth Club' : ROUND.name + ' · Woche ' + T().week;

    const tabs = coach ? COACH_TABS : MEMBER_TABS;
    const active = coach
      ? (r.name === 'coach-members' ? '#/coach/mitglieder' : '#/coach/calls')
      : ({ today: '#/heute', phases: '#/phasen', phase: '#/phasen', calls: '#/calls', material: '#/material' }[r.name]);
    $('#tabs').innerHTML = tabs.map((t) => `<a href="${t.href}" class="tab" ${t.href === active ? 'aria-current="page"' : ''}>${icon(t.icon)}<span>${t.label}</span></a>`).join('');
  }

  let lastHash = location.hash;
  window.addEventListener('hashchange', () => {
    render();
    if (location.hash !== lastHash) { window.scrollTo(0, 0); $('#screen').focus({ preventScroll: true }); }
    lastHash = location.hash;
  });

  // ---------------------------------------------------------------------------
  // Aktionen
  // ---------------------------------------------------------------------------
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const act = el.dataset.act;
    const call = Number(el.dataset.call);
    switch (act) {
      case 'close': closeSheet(); break;
      case 'onb-back': onbStep = Math.max(0, onbStep - 1); render(); break;
      case 'onb-next': {
        if (onbStep < 2) { onbStep++; render(); break; }
        const f = $('#onb-habits');
        const picked = [...f.querySelectorAll('input[name=h]:checked')].map((i) => i.value);
        state.habits = picked.map((text) => ({ id: uid(), text, phase: 0 }));
        const own = f.own.value.trim();
        if (own) state.habits.push({ id: uid(), text: own, phase: null });
        state.reviewed = [0];
        state.onboarded = true;
        onbStep = 0;
        save();
        location.hash = '#/heute';
        render();
        toast('Willkommen im Club!');
        break;
      }
      case 'check': {
        const h = state.habits.find((x) => x.id === el.dataset.id);
        if (!h) break;
        const day = Number(el.dataset.day);
        state.checks[h.id + '|' + day] = !isChecked(h, day);
        save();
        render();
        break;
      }
      case 'review': reviewSheet(Number(el.dataset.phase)); break;
      case 'ask': askSheet(call); break;
      case 'video': {
        const i = Number(el.dataset.phase);
        state.watched[i] = true;
        save();
        render();
        toast('Hier läuft später das Video. Im Prototyp ohne echten Clip.');
        break;
      }
      case 'recording': toast('Hier läuft später die Aufzeichnung (Phase ' + (call + 1) + ').'); break;
      case 'zoom': toast('Öffnet später Zoom: ' + callInfo(call).zoom); break;
      case 'download': toast('Download „' + el.dataset.name.replace(/[[\]]/g, '') + '“ – im Prototyp ohne Datei.'); break;
      case 'answer': {
        const id = el.dataset.id;
        const cur = el.getAttribute('aria-pressed') === 'true';
        state.answered[id] = !cur;
        save();
        render();
        break;
      }
      case 'reset': {
        if (!confirm('Alle Demo-Eingaben löschen und von vorn beginnen?')) break;
        state = fresh();
        save();
        onbStep = 0;
        closeSheet();
        location.hash = '#/heute';
        render();
        toast('Demo zurückgesetzt.');
        break;
      }
      default: break;
    }
  });

  $('#demo-open').addEventListener('click', demoSheet);

  document.addEventListener('submit', (e) => {
    const f = e.target;
    if (f.id === 'demo-form') {
      e.preventDefault();
      const role = f.role.value;
      const time = f.time.value;
      const roleChanged = role !== state.role;
      state.role = role;
      state.time = time;
      save();
      closeSheet();
      if (roleChanged) location.hash = role === 'coach' ? '#/coach/calls' : '#/heute';
      render();
      toast((role === 'coach' ? 'Coach' : 'Mitglied') + ' · ' + TIMES[time].label);
    } else if (f.id === 'ask-form') {
      e.preventDefault();
      const text = f.text.value.trim();
      if (!text) return;
      state.questions.push({ id: uid(), call: Number(f.dataset.call), text, anon: f.anon.value === '1' });
      save();
      closeSheet();
      render();
      toast('Frage ist bei Tamara.');
    } else if (f.id === 'review-form') {
      e.preventDefault();
      const pi = Number(f.dataset.phase);
      const p = PHASES[pi];
      const wanted = new Set([...f.querySelectorAll('input[name=new]:checked')].map((i) => i.value));
      const keep = new Set([...f.querySelectorAll('input[name=keep]:checked')].map((i) => i.value));
      state.habits = state.habits.filter((h) => (p.habits.includes(h.text) ? wanted.has(h.text) : keep.has(h.id)));
      wanted.forEach((text) => { if (!state.habits.some((h) => h.text === text)) state.habits.push({ id: uid(), text, phase: pi }); });
      const own = f.own.value.trim();
      if (own) state.habits.push({ id: uid(), text: own, phase: null });
      if (!state.reviewed.includes(pi)) state.reviewed.push(pi);
      save();
      closeSheet();
      render();
      toast('Gewohnheiten gespeichert.');
    } else if (f.dataset.form === 'call') {
      e.preventDefault();
      const i = Number(f.dataset.call);
      state.calls[i] = { when: f.when.value.trim(), zoom: f.zoom.value.trim(), rec: f.rec ? f.rec.value.trim() : '' };
      save();
      toast('Gespeichert. Die Mitglieder sehen den neuen Stand.');
    }
  });

  render();
})();
