import { lab, lecture, labCoursework, lectureCoursework } from './laboratory-cards.js';

import { specimens, specimenCredit } from './specimen-cards.js';

const decks = {
  lab: { cards: [...specimens, ...labCoursework, ...lab], coursework: labCoursework, title: 'Lab', exam: '41 questions · 13 fill in the blank, 18 short answer, 6 true or false, 3 multiple choice, and 1 matching.' },
  lecture: { cards: [...lectureCoursework, ...lecture], coursework: lectureCoursework, title: 'Lecture', exam: '101 questions · 80 multiple choice, 2 true or false, 4 matching, and 15 short answer. Cumulative across both midterms and the remaining lectures.' }
};

let selected = 'lab';
const bloodSmears = specimens.filter(card => card.topic === 'Blood cells');
const filters = { lab: 'all', lecture: 'all' };
const sessions = {};
function newSession(source, shuffle = false) {
  const cards = [...source];
  if (shuffle) {
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
  }
  return { cards, index: 0, drafts: new Map(), picks: new Map(), revealed: new Set() };
}

const tube = `<figure class="pcv-figure" role="img" aria-label="Spun tube with the packed red layer ending exactly at the second minor tick after zero. Each minor tick is 20 percentage points. A thin pale buffy coat lies above the red layer.">
  <div class="pcv-tube"></div><div class="pcv-scale"><span>0</span><span>20</span><span>40</span><span>60</span><span>80</span><span>100%</span></div><figcaption>Spun microhematocrit tube</figcaption></figure>`;

function markedField(card) {
  return `<div class="marked-field"><img src="specimens/${card.id}.jpg" alt="${card.alt}">
    ${card.targets.map((target, i) => `<button type="button" data-target="${i}"
      style="left:${target.x}%;top:${target.y}%" aria-label="Location ${i + 1}: ${target.clue}">
      <span>${i + 1}</span></button>`).join('')}</div>`;
}

export function renderLaboratory(main) {
  const deck = decks[selected];
  const groups = {
    all: { title: `All ${selected} cards`, cards: deck.cards },
    coursework: { title: 'Quiz and coursework practice', cards: deck.coursework }
  };
  if (selected === 'lab') {
    groups.images = { title: 'Image questions only', cards: specimens };
    groups.blood = { title: 'Blood smears only', cards: bloodSmears };
  }
  const key = `${selected}-${filters[selected]}`;
  const source = groups[filters[selected]].cards;
  const session = sessions[key] ??= newSession(source);
  const { cards, index } = session;
  const card = cards[index];
  const revealed = session.revealed.has(index);
  main.innerHTML = `<div class="eyebrow">VTEC-1102</div><h1>Vet Laboratory Procedures 1</h1>
    <div class="lab-decks" role="group" aria-label="Choose a flashcard deck">${Object.entries(decks).map(([key, item]) =>
      `<button class="secondary" data-deck="${key}" aria-pressed="${key === selected}">${item.title} flashcards</button>`).join('')}</div>
    <details class="lab-format"><summary>${deck.title} final exam format</summary><p>${deck.exam} A formula sheet is provided and a basic calculator is permitted.</p></details>
    <label class="lab-image-filter">Practise <select id="lab-filter">
      ${Object.entries(groups).map(([value, group]) =>
        `<option value="${value}">${group.title} (${group.cards.length})</option>`).join('')}</select></label>
    <section class="panel lab-card" aria-label="${deck.title} flashcard">
    ${card ? `<div class="lab-meta"><span>Card ${index + 1} of ${cards.length}</span><span>${card.format}</span></div>
      <h2 id="card-question" tabindex="-1">${card.question}</h2>${card.figure === 'pcv' ? tube : ''}
      ${card.targets ? markedField(card) : card.id ? `<img class="lab-specimen" src="specimens/${card.id}.jpg" alt="${card.alt}">` : ''}
      ${card.options ? `<ol type="A">${card.options.map(option => `<li>${option}</li>`).join('')}</ol>` : ''}
      <label for="card-draft">Your answer (optional)</label><textarea id="card-draft" rows="2"></textarea>
      <div id="card-feedback" aria-live="polite"></div>
      <div class="lab-actions"><button class="secondary" id="previous" ${index === 0 ? 'disabled' : ''}>Previous</button>
      <button class="primary" id="advance"></button></div>`
    : `<h2 id="card-question" tabindex="-1">Deck complete</h2><p>You reviewed ${cards.length} ${deck.title.toLowerCase()} flashcards.</p>
      <button class="primary" id="restart">Shuffle and study again</button>`}</section>`;

  const redraw = () => {
    renderLaboratory(main);
    main.querySelector('#card-question').focus();
  };
  main.querySelectorAll('[data-deck]').forEach(button => {
    button.onclick = () => { selected = button.dataset.deck; redraw(); };
  });
  const filter = main.querySelector('#lab-filter');
  if (filter) {
    filter.value = filters[selected];
    filter.onchange = () => { filters[selected] = filter.value; redraw(); };
  }
  if (!card) {
    main.querySelector('#restart').onclick = () => { sessions[key] = newSession(source, true); redraw(); };
    return;
  }
  const draft = main.querySelector('#card-draft');
  draft.value = session.drafts.get(index) ?? '';
  draft.oninput = () => session.drafts.set(index, draft.value);
  const advance = main.querySelector('#advance');
  const picks = session.picks.get(index) ?? new Set();
  const markers = [...main.querySelectorAll('[data-target]')];
  markers.forEach((button, i) => {
    button.setAttribute('aria-pressed', String(picks.has(i)));
    button.onclick = () => {
      if (picks.has(i)) picks.delete(i);
      else picks.add(i);
      session.picks.set(index, picks);
      button.setAttribute('aria-pressed', String(picks.has(i)));
    };
  });
  const showAnswer = () => {
    session.revealed.add(index);
    main.querySelector('#card-feedback').innerHTML = `<div class="lab-answer"><strong>Model answer</strong><p>${card.answer}</p>${card.id ? specimenCredit(card) : ''}</div>`;
    if (markers.length) {
      markers.forEach((button, i) => {
        button.disabled = true;
        if (card.targets[i].correct) button.classList.add('target-answer');
      });
      const selectedNumbers = [...picks].sort().map(i => i + 1).join(', ') || 'none';
      const exact = card.targets.every((target, i) => Boolean(target.correct) === picks.has(i));
      const summary = document.createElement('p');
      summary.textContent = `Your selection: ${selectedNumbers}. ${exact ? 'Correct.' : 'Compare with the circled answer locations.'}`;
      main.querySelector('.lab-answer').prepend(summary);
    }
    advance.textContent = index === cards.length - 1 ? 'Finish deck' : 'Next card →';
  };
  if (revealed) showAnswer();
  else advance.textContent = 'Reveal answer';
  advance.onclick = () => {
    if (!session.revealed.has(index)) { showAnswer(); return; }
    session.index++;
    redraw();
  };
  main.querySelector('#previous').onclick = () => { session.index--; redraw(); };
}
