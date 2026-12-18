const dropdowns = document.querySelectorAll('.nav-dropdown');
const drawer = document.querySelector('#menu-lateral');
const drawerToggle = document.querySelector('.mobile-menu-toggle');
if (drawer && drawerToggle) {
  const header = drawerToggle.closest('.site-header');
  const closeButton = drawer.querySelector('.mobile-menu-close');
  const mobileLayout = window.matchMedia('(max-width: 880px)');
  const isOpen = () => header.classList.contains('menu-is-open');
  const closeDrawer = (restoreFocus = true) => {
    header.classList.remove('menu-is-open');
    drawer.removeAttribute('role');
    drawer.removeAttribute('aria-modal');
    drawer.removeAttribute('aria-labelledby');
    drawerToggle.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('drawer-open');
    for (const dropdown of dropdowns) dropdown.open = false;
    if (restoreFocus) drawerToggle.focus({preventScroll: true});
  };
  drawerToggle.addEventListener('click', () => {
    if (!mobileLayout.matches) return;
    header.classList.add('menu-is-open');
    drawerToggle.setAttribute('aria-expanded', 'true');
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-labelledby', 'titulo-menu-lateral');
    document.documentElement.classList.add('drawer-open');
    closeButton.focus({preventScroll: true});
  });
  closeButton.addEventListener('click', () => closeDrawer());
  header.querySelector('.mobile-menu-backdrop').addEventListener('click', () => closeDrawer());
  drawer.addEventListener('click', event => {
    if (isOpen() && event.target.closest('a')) closeDrawer();
  });
  drawer.addEventListener('keydown', event => {
    if (!isOpen()) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      closeDrawer();
    } else if (event.key === 'Tab') {
      const focusable = [...drawer.querySelectorAll('button, summary, a[href]')].filter(item => item.getClientRects().length);
      const first = focusable[0], last = focusable.at(-1);
      if (event.shiftKey ? document.activeElement === first : document.activeElement === last) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    }
  });
  const updateMenuMode = () => {
    drawerToggle.hidden = !mobileLayout.matches;
    if (!mobileLayout.matches && isOpen()) closeDrawer(false);
  };
  window.addEventListener('resize', updateMenuMode);
  updateMenuMode();
  header.classList.add('has-drawer');
}
const floatingSearch = document.querySelector('.floating-search');
const originalSearch = document.querySelector('main .search');
if (floatingSearch) {
  const header = document.querySelector('.site-header');
  const wideHeader = window.matchMedia('(min-width: 881px)');
  const overlappingContent = document.querySelector('.home .hero + .section');
  const originalInput = originalSearch?.querySelector('input');
  const fixedInput = floatingSearch.querySelector('input');
  const updateSearchVisibility = () => {
    const searchBounds = originalSearch?.getBoundingClientRect();
    const originalAboveMenu = (searchBounds?.bottom ?? Infinity) <= header.getBoundingClientRect().bottom;
    const originalCovered = searchBounds && overlappingContent && overlappingContent.getBoundingClientRect().top <= searchBounds.top;
    const needsFixedSearch = originalAboveMenu || Boolean(originalCovered);
    const fixedFocused = floatingSearch.contains(document.activeElement);
    const originalWasFocused = originalSearch?.contains(document.activeElement);
    const visible = overlappingContent
      ? window.scrollY > 0 && needsFixedSearch
      : fixedFocused || (wideHeader.matches ? window.scrollY > 0 || needsFixedSearch : !originalSearch || needsFixedSearch);
    if (originalSearch) originalSearch.inert = needsFixedSearch && visible;
    if (!visible && fixedFocused) originalInput?.focus({preventScroll: true});
    floatingSearch.classList.toggle('is-visible', visible);
    floatingSearch.inert = !visible;
    if (needsFixedSearch && visible && originalWasFocused) {
      fixedInput.focus({preventScroll: true});
    }
  };
  if (originalInput) {
    originalInput.addEventListener('input', () => { fixedInput.value = originalInput.value; });
    fixedInput.addEventListener('input', () => { originalInput.value = fixedInput.value; });
  }
  floatingSearch.addEventListener('focusout', () => requestAnimationFrame(updateSearchVisibility));
  window.addEventListener('scroll', updateSearchVisibility, {passive: true});
  window.addEventListener('resize', updateSearchVisibility);
  window.addEventListener('pageshow', updateSearchVisibility);
  updateSearchVisibility();
}

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
  for (const button of document.querySelectorAll('.search-voice')) {
    const form = button.closest('form');
    const input = form.querySelector('input');
    const status = form.querySelector('.search-status');
    let recognition;
    button.disabled = false;
    button.title = 'Ditar busca por voz';
    button.addEventListener('click', () => {
      if (recognition) {
        recognition.stop();
        return;
      }
      try {
        recognition = new SpeechRecognition();
        recognition.lang = 'pt-BR';
        recognition.onstart = () => {
          button.setAttribute('aria-pressed', 'true');
          status.textContent = 'Ouvindo. Diga o que deseja buscar.';
        };
        recognition.onresult = event => {
          input.value = event.results[0][0].transcript.trim();
          input.dispatchEvent(new Event('input', {bubbles: true}));
          input.focus();
          status.textContent = 'Texto inserido. Pressione Enter para pesquisar.';
        };
        recognition.onerror = () => {
          status.textContent = 'Não foi possível usar o microfone. Você pode digitar sua busca.';
        };
        recognition.onend = () => {
          recognition = undefined;
          button.setAttribute('aria-pressed', 'false');
        };
        recognition.start();
      } catch {
        recognition = undefined;
        status.textContent = 'Ditado indisponível. Você pode digitar sua busca.';
      }
    });
  }
}

for (const dropdown of dropdowns) {
  let closeTimer;
  dropdown.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse' || drawer?.hasAttribute('aria-modal')) return;
    window.clearTimeout(closeTimer);
    dropdown.open = true;
  });
  dropdown.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse' || drawer?.hasAttribute('aria-modal')) return;
    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      if (!dropdown.contains(document.activeElement)) dropdown.open = false;
    }, 150);
  });
  dropdown.addEventListener('toggle', () => {
    if (!dropdown.open) return;
    for (const other of dropdowns) if (other !== dropdown) other.open = false;
  });
  dropdown.addEventListener('click', event => {
    if (event.target.closest('a')) dropdown.open = false;
  });
}
document.addEventListener('click', event => {
  for (const dropdown of dropdowns) {
    if (dropdown.open && !dropdown.contains(event.target)) dropdown.open = false;
  }
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const openMenu = [...dropdowns].find(dropdown => dropdown.open);
  if (openMenu) {
    openMenu.open = false;
    openMenu.querySelector('summary').focus();
  }
});

for (const carousel of document.querySelectorAll('.carousel')) {
  const viewport = carousel.querySelector('.slides');
  const controls = carousel.querySelector('.carousel-controls');
  const progress = carousel.querySelector('.carousel-progress');
  const [previous, next] = controls.querySelectorAll('[data-direction]');
  const [first, second] = viewport.children;
  const centeredLayout = viewport.id === 'esepa-servicos-carrossel';
  const originalCards = centeredLayout ? Array.from(viewport.children) : [];
  const loopCopies = new Map();
  if (centeredLayout) {
    const copyCard = card => {
      const copy = card.cloneNode(true);
      copy.removeAttribute('id');
      for (const element of copy.querySelectorAll('[id]')) element.removeAttribute('id');
      copy.inert = true;
      copy.setAttribute('aria-hidden', 'true');
      loopCopies.set(copy, card);
      return copy;
    };
    viewport.prepend(...originalCards.slice(-2).map(copyCard));
    viewport.append(...originalCards.slice(0, 2).map(copyCard));
  }
  const nearestCard = () => {
    const center = viewport.scrollLeft + viewport.clientWidth / 2;
    const distance = card => Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
    return Array.from(viewport.children).reduce((nearest, card) => distance(card) < distance(nearest) ? card : nearest);
  };
  const centerCard = card => viewport.scrollTo({
    left: card.offsetLeft + (card.offsetWidth - viewport.clientWidth) / 2,
    behavior: 'instant'
  });
  const updateControls = () => {
    const maxScroll = viewport.scrollWidth - viewport.clientWidth;
    controls.hidden = maxScroll <= 1;
    progress.hidden = controls.hidden;
    if (!progress.hidden) {
      const ratio = viewport.clientWidth / viewport.scrollWidth;
      const position = Math.min(1, Math.max(0, viewport.scrollLeft / maxScroll));
      progress.style.setProperty('--progress-width', `${ratio * 100}%`);
      progress.style.setProperty('--progress-offset', `${position * (1 / ratio - 1) * 100}%`);
    }
    previous.disabled = !centeredLayout && viewport.scrollLeft <= 1;
    next.disabled = !centeredLayout && viewport.scrollLeft >= maxScroll - 1;
    if (centeredLayout) {
      const active = nearestCard();
      const center = viewport.scrollLeft + viewport.clientWidth / 2;
      const step = second.offsetLeft - first.offsetLeft;
      const positions = Array.from(viewport.children, card => ({ card, distance: (card.offsetLeft + card.offsetWidth / 2 - center) / step, width: card.offsetWidth }));
      for (const {card, distance, width} of positions) {
        const side = Math.min(1, Math.abs(distance));
        const easing = side * side * (3 - 2 * side);
        const overlap = width * .14 + (step - width);
        card.style.setProperty('--card-scale', 1 - .18 * easing);
        card.style.setProperty('--card-opacity', 1 - .3 * easing);
        card.style.setProperty('--card-shift', `${-Math.sign(distance) * overlap * easing}px`);
        card.classList.toggle('is-centered', card === active);
      }
    }
  };
  const move = direction => {
    const step = centeredLayout ? second.offsetLeft - first.offsetLeft : second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    viewport.scrollBy({left: step * direction});
  };
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  if (centeredLayout) {
    const linkedCard = document.getElementById(location.hash.slice(1))?.closest('.esepa-carousel-item');
    const middleCard = originalCards[Math.floor(originalCards.length / 2)];
    centerCard(originalCards.includes(linkedCard) ? linkedCard : middleCard);
    viewport.addEventListener('scrollend', () => {
      const original = loopCopies.get(nearestCard());
      if (!original) return;
      centerCard(original);
      updateControls();
    });
  }
  viewport.addEventListener('scroll', updateControls, {passive: true});
  window.addEventListener('resize', updateControls);
  updateControls();

  if (carousel.hasAttribute('data-autoplay')) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let hovered = false;
    carousel.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') hovered = true;
    });
    carousel.addEventListener('pointerleave', event => {
      if (event.pointerType === 'mouse') hovered = false;
    });
    window.setInterval(() => {
      if (reducedMotion.matches || hovered || document.hidden || controls.hidden || carousel.contains(document.activeElement)) return;
      const atEnd = viewport.scrollLeft >= viewport.scrollWidth - viewport.clientWidth - 1;
      if (atEnd) viewport.scrollTo({left: 0, behavior: 'instant'});
      else move(1);
    }, 4000);
  }
}

for (const switcher of document.querySelectorAll('[data-panel-switcher]')) {
  const choices = [...switcher.querySelectorAll('[data-panel-choice]')];
  const panels = [...switcher.querySelectorAll('[data-switch-panel]')];
  const status = switcher.querySelector('[data-panel-status]');
  const selectPanel = (id, announce = false) => {
    for (const panel of panels) panel.hidden = panel.id !== id;
    for (const choice of choices) {
      if (choice.dataset.panelChoice === id) {
        choice.setAttribute('aria-current', 'true');
        for (let group = choice.closest('details'); group && switcher.contains(group); group = group.parentElement.closest('details')) {
          group.open = true;
        }
        if (announce) status.textContent = `Exibindo: ${choice.textContent}.`;
      } else {
        choice.removeAttribute('aria-current');
      }
    }
  };
  for (const choice of choices) {
    choice.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      selectPanel(choice.dataset.panelChoice, true);
    });
  }
  const selectFromHash = () => {
    const choice = choices.find(item => item.hash === location.hash);
    if (choice) {
      selectPanel(choice.dataset.panelChoice);
      panels.find(panel => panel.id === choice.dataset.panelChoice)?.scrollIntoView();
    }
  };
  selectPanel(choices[0].dataset.panelChoice);
  selectFromHash();
  window.addEventListener('hashchange', selectFromHash);
}

const protocolLookup = document.querySelector('[data-protocol-lookup]');
if (protocolLookup) {
  const number = protocolLookup.querySelector('input');
  const status = protocolLookup.querySelector('[data-protocol-status]');
  protocolLookup.addEventListener('submit', async () => {
    const value = number.value.trim();
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      status.textContent = 'Número copiado. Informe-o no portal do PAE.';
    } catch {
      status.textContent = 'O navegador não copiou o número. Você pode copiá-lo manualmente deste campo.';
    }
  });
}

const requestPanel = document.querySelector('[data-request-panel]');
if (requestPanel) {
  const filters = requestPanel.querySelectorAll('[data-request-filter]');
  const cards = requestPanel.querySelectorAll('[data-request-type]');
  const status = requestPanel.querySelector('[data-request-status]');
  requestPanel.querySelector('.request-filters').hidden = false;
  for (const filter of filters) {
    filter.addEventListener('click', () => {
      const selected = filter.dataset.requestFilter;
      let count = 0;
      for (const card of cards) {
        card.hidden = selected !== 'todos' && card.dataset.requestType !== selected;
        if (!card.hidden) count++;
      }
      for (const option of filters) option.setAttribute('aria-pressed', String(option === filter));
      status.textContent = count === 1 ? '1 requerimento exibido.' : `${count} requerimentos exibidos.`;
    });
  }
}

const glossary = document.querySelector('[data-glossary]');
if (glossary) {
  const input = glossary.querySelector('#glossary-query');
  const letters = glossary.querySelectorAll('[data-glossary-letter]');
  const groups = glossary.querySelectorAll('[data-glossary-group]');
  const status = glossary.querySelector('[data-glossary-status]');
  const normalize = value => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
  let selectedLetter = '';
  const filterGlossary = () => {
    const terms = normalize(input.value.trim()).split(/\s+/).filter(Boolean);
    let count = 0;
    for (const group of groups) {
      let groupCount = 0;
      for (const entry of group.querySelectorAll('[data-glossary-entry]')) {
        const acronym = entry.querySelector('dt').textContent;
        const searchable = normalize(entry.textContent);
        entry.hidden = (selectedLetter && !acronym.startsWith(selectedLetter)) || !terms.every(term => searchable.includes(term));
        if (!entry.hidden) groupCount++;
      }
      group.hidden = groupCount === 0;
      count += groupCount;
    }
    status.textContent = count === 0 ? 'Nenhuma sigla encontrada.' : `${count} ${count === 1 ? 'sigla encontrada' : 'siglas encontradas'}.`;
  };
  input.addEventListener('input', filterGlossary);
  for (const button of letters) {
    button.addEventListener('click', () => {
      selectedLetter = button.dataset.glossaryLetter;
      for (const letter of letters) letter.setAttribute('aria-pressed', String(letter === button));
      filterGlossary();
    });
  }
}

const results = document.querySelector('#search-results');
if (results) {
  const input = document.querySelector('#consulta');
  const status = document.querySelector('#search-status');
  const query = new URLSearchParams(location.search).get('q')?.trim() ?? '';
  input.value = query;
  const fixedInput = document.querySelector('#consulta-fixa');
  if (fixedInput) fixedInput.value = query;
  const normalize = text => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  const matched = terms.length ? window.portalPages.filter(entry => {
    const text = normalize(entry.title + ' ' + entry.content);
    return terms.every(term => text.includes(term));
  }).sort((left, right) => Number(normalize(right.title).includes(normalize(query))) - Number(normalize(left.title).includes(normalize(query)))) : [];
  status.textContent = !terms.length ? 'Digite um termo no campo de pesquisa.' : matched.length
    ? `${matched.length} ${matched.length === 1 ? 'página encontrada' : 'páginas encontradas'} para “${query}”.`
    : `Nenhuma página encontrada para “${query}”.`;
  for (const entry of matched) {
    const item = document.createElement('li');
    const result = document.createElement('a');
    result.href = entry.url;
    result.textContent = entry.title;
    item.append(result);
    results.append(item);
  }
}
