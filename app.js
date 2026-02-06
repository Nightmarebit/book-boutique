/**
 * High-End Book Boutique — Vanilla JS
 * Book grid, search, filter, Quick View modal, welcome-back, toast.
 */

const VISITED_KEY = 'bookBoutiqueVisited';
const FOCUSABLE_SELECTOR = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

// ——— Book data (8–12 sample books) ———
const BOOKS = [
  { 
    id: 1, 
    title: 'Deep Work', 
    author: 'Cal Newport', 
    price: 24, 
    category: 'Mindset', 
    tags: ['discipline', 'focus', 'quiet strength'], 
    description: 'Rules for focused success in a distracted world. A guide to cultivating deep work and reclaiming your attention.', 
    cover: 'https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg' 
  },
  { 
    id: 2, 
    title: 'Atomic Habits', 
    author: 'James Clear', 
    price: 22, 
    category: 'Mindset', 
    tags: ['discipline', 'habits', 'new perspective'], 
    description: 'Tiny changes, remarkable results. Build good habits and break bad ones with evidence-based strategies.', 
    cover: 'https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg' 
  },
  { 
    id: 3, 
    title: 'The Psychology of Money', 
    author: 'Morgan Housel', 
    price: 20, 
    category: 'Business', 
    tags: ['wisdom', 'mindset', 'strategy'], 
    description: 'Timeless lessons on wealth, greed, and happiness. Understanding the strange ways people think about money.', 
    cover: 'https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg' 
  },
  { 
    id: 4, 
    title: 'Meditations', 
    author: 'Marcus Aurelius', 
    price: 18, 
    category: 'Classics', 
    tags: ['wisdom', 'stoicism', 'timeless'], 
    description: 'Private reflections of a Roman emperor on virtue, reason, and the nature of life. A cornerstone of Stoic philosophy.', 
    cover: 'https://covers.openlibrary.org/b/isbn/9780812968255-L.jpg' 
  },
  { 
    id: 5, 
    title: 'Thinking, Fast and Slow', 
    author: 'Daniel Kahneman', 
    price: 28, 
    category: 'Psychology', 
    tags: ['introspection', 'decision-making', 'new perspective'], 
    description: 'How we think: two systems that drive the way we make decisions. Nobel Prize–winning insights.', 
    cover: 'https://covers.openlibrary.org/b/isbn/9780374533557-L.jpg' 
  },
  { 
    id: 6, 
    title: 'The Almanack of Naval Ravikant', 
    author: 'Eric Jorgenson', 
    price: 26, 
    category: 'Business', 
    tags: ['wisdom', 'strategy', 'mindset'], 
    description: 'A guide to wealth and happiness. Curated wisdom from Naval Ravikant on building and living.', 
    cover: 'https://covers.openlibrary.org/b/isbn/9781544514222-L.jpg' 
  },
  { 
    id: 7, 
    title: 'Man\'s Search for Meaning', 
    author: 'Viktor Frankl', 
    price: 16, 
    category: 'Psychology', 
    tags: ['meaning', 'resilience', 'quiet strength'], 
    description: 'A psychiatrist\'s memoir of life in Nazi death camps and the discovery of meaning through suffering.', 
    cover: 'https://covers.openlibrary.org/b/isbn/9780807014295-L.jpg' 
  },
  { 
    id: 8, 
    title: 'The War of Art', 
    author: 'Steven Pressfield', 
    price: 19, 
    category: 'Mindset', 
    tags: ['discipline', 'creativity', 'quiet strength'], 
    description: 'Break through the blocks and win your inner creative battles. A short, fierce guide to doing the work.', 
    cover: 'https://covers.openlibrary.org/b/isbn/9781936891023-L.jpg' 
  },
  { 
    id: 9, 
    title: 'Letters from a Stoic', 
    author: 'Seneca', 
    price: 17, 
    category: 'Classics', 
    tags: ['wisdom', 'stoicism', 'timeless'], 
    description: 'Selected letters from Seneca on how to live with clarity, virtue, and calm in an uncertain world.', 
    cover: 'https://covers.openlibrary.org/b/isbn/9780140442106-L.jpg' 
  },
  { 
    id: 10, 
    title: 'Influence', 
    author: 'Robert Cialdini', 
    price: 25, 
    category: 'Psychology', 
    tags: ['strategy', 'persuasion', 'new perspective'], 
    description: 'The psychology of persuasion. Six universal principles that drive human behavior and how to use them ethically.', 
    cover: 'https://covers.openlibrary.org/b/isbn/9780061241895-L.jpg' 
  },
];

let activeCategory = 'all';
let lastFocusedBeforeModal = null;

// ——— DOM refs ———
const searchInput = document.getElementById('search-input');
const bookGrid = document.getElementById('book-grid');
const noResults = document.getElementById('no-results');
const welcomeBackEl = document.getElementById('welcome-back');
const modalOverlay = document.getElementById('modal-overlay');
const modalContent = document.getElementById('modal-content');
const toastEl = document.getElementById('toast');
const chips = document.querySelectorAll('.chip[data-category]');

// ——— Welcome-back (localStorage) ———
function checkWelcomeBack() {
  try {
    const visited = localStorage.getItem(VISITED_KEY);
    if (visited) {
      welcomeBackEl.hidden = false;
      welcomeBackEl.textContent = 'Welcome back. Your shelf remembers.';
    } else {
      localStorage.setItem(VISITED_KEY, '1');
    }
  } catch (_) {
    // localStorage unavailable
  }
}

// ——— Filter & search ———
function getFilteredBooks() {
  const query = (searchInput?.value || '').trim().toLowerCase();
  const byCategory = (book) => activeCategory === 'all' || book.category === activeCategory;
  const bySearch = (book) => {
    if (!query) return true;
    const searchable = [book.title, book.author, book.description, ...(book.tags || [])].join(' ').toLowerCase();
    return searchable.includes(query);
  };
  return BOOKS.filter((b) => byCategory(b) && bySearch(b));
}

// ——— Render book grid ———
function renderBookGrid(books) {
  if (!bookGrid) return;
  bookGrid.innerHTML = '';
  bookGrid.setAttribute('role', 'list');

  if (books.length === 0) {
    if (noResults) {
      noResults.hidden = false;
      noResults.textContent = 'No books match your search. Try another mood or theme.';
    }
    return;
  }
  if (noResults) noResults.hidden = true;

  books.forEach((book) => {
    const li = document.createElement('li');
    li.className = 'book-card';
    li.setAttribute('role', 'listitem');
    li.innerHTML = `
      <div class="book-card-cover-wrap">
        <img class="book-card-cover" src="${escapeHtml(book.cover)}" alt="" width="400" height="600" loading="lazy">
      </div>
      <div class="book-card-body">
        <h3 class="book-card-title">${escapeHtml(book.title)}</h3>
        <p class="book-card-author">${escapeHtml(book.author)}</p>
        <div class="book-card-tags" aria-hidden="true">
          ${(book.tags || []).slice(0, 3).map((t) => `<span class="book-card-tag">${escapeHtml(t)}</span>`).join('')}
        </div>
        <div class="book-card-footer">
          <span class="book-card-price">$${book.price}</span>
          <button type="button" class="book-card-quick-view" data-book-id="${book.id}" aria-label="Quick view ${escapeHtml(book.title)}">Quick View</button>
        </div>
      </div>
    `;
    const btn = li.querySelector('.book-card-quick-view');
    if (btn) btn.addEventListener('click', () => openModal(book.id));
    bookGrid.appendChild(li);
  });
}

function escapeHtml(str) {
  if (str == null) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ——— Modal: open / close / focus trap ———
function openModal(bookId) {
  const book = BOOKS.find((b) => b.id === Number(bookId));
  if (!book || !modalOverlay || !modalContent) return;

  lastFocusedBeforeModal = document.activeElement;

  modalContent.innerHTML = `
    <div class="modal-cover-wrap">
      <img id="modal-cover" class="modal-cover" src="${escapeHtml(book.cover)}" alt="" width="400" height="600">
    </div>
    <h2 id="modal-title" class="modal-title">${escapeHtml(book.title)}</h2>
    <p class="modal-author">${escapeHtml(book.author)}</p>
    <p id="modal-desc" class="modal-desc">${escapeHtml(book.description)}</p>
    <p class="modal-tags">${(book.tags || []).join(' · ')}</p>
    <div class="modal-actions">
      <button type="button" class="btn btn-gold modal-add" data-book-id="${book.id}">Add to Basket</button>
      <button type="button" class="btn btn-secondary modal-buy">Buy Now</button>
    </div>
  `;

  modalOverlay.hidden = false;
  modalOverlay.setAttribute('aria-hidden', 'false');

  const addBtn = modalContent.querySelector('.modal-add');
  if (addBtn) addBtn.addEventListener('click', () => { showToast('Added to basket'); });

  document.addEventListener('keydown', handleModalKeydown);
  modalOverlay.addEventListener('keydown', focusTrap);

  requestAnimationFrame(() => {
    const firstFocusable = modalOverlay.querySelector(FOCUSABLE_SELECTOR);
    if (firstFocusable) firstFocusable.focus();
  });
}

function closeModal() {
  if (!modalOverlay) return;
  modalOverlay.hidden = true;
  modalOverlay.setAttribute('aria-hidden', 'true');
  document.removeEventListener('keydown', handleModalKeydown);
  modalOverlay.removeEventListener('keydown', focusTrap);
  if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
    lastFocusedBeforeModal.focus();
  }
}

function handleModalKeydown(e) {
  if (e.key === 'Escape') {
    e.preventDefault();
    closeModal();
  }
}

function focusTrap(e) {
  if (e.key !== 'Tab') return;
  const focusable = Array.from(modalOverlay.querySelectorAll(FOCUSABLE_SELECTOR));
  if (focusable.length === 0) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey) {
    if (document.activeElement === first) {
      e.preventDefault();
      last.focus();
    }
  } else {
    if (document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
}

// ——— Overlay click to close ———
document.querySelectorAll('[data-close-modal]').forEach((el) => {
  el.addEventListener('click', closeModal);
});

// ——— Toast ———
function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;
  toastEl.setAttribute('data-visible', 'true');
  clearTimeout(toastEl._timer);
  toastEl._timer = setTimeout(() => {
    toastEl.setAttribute('data-visible', 'false');
    toastEl.hidden = true;
  }, 2500);
}

// ——— Search: "/" to focus, Esc to clear ———
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement !== searchInput && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const target = e.target;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
    e.preventDefault();
    searchInput?.focus();
  }
  if (e.key === 'Escape') {
    if (modalOverlay?.getAttribute('aria-hidden') === 'false') closeModal();
    else if (document.activeElement === searchInput) {
      searchInput.value = '';
      searchInput.blur();
      applyFilters();
    }
  }
});

searchInput?.addEventListener('input', () => {
  applyFilters();
});

// ——— Category chips ———
function applyFilters() {
  renderBookGrid(getFilteredBooks());
}

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((c) => c.classList.remove('chip-active'));
    chip.classList.add('chip-active');
    activeCategory = chip.getAttribute('data-category') || 'all';
    applyFilters();
  });
});

// ——— Delegate Quick View from grid (for dynamically rendered cards) ———
bookGrid?.addEventListener('click', (e) => {
  const btn = e.target.closest('.book-card-quick-view');
  if (btn) openModal(btn.getAttribute('data-book-id'));
});

// ——— Init ———
function init() {
  checkWelcomeBack();
  renderBookGrid(BOOKS);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
