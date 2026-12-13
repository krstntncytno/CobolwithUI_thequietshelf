const previewProducts = window.bookCatalog;
const MAX_ORDER_QUANTITY = 3;
const genreIcons = {
  'Dystopian & Survival': '⛰️',
  'Dark Supernatural & Gothic': '🌙',
  'Fantasy & Romantasy': '🐉',
  'Psychological Thrillers & Mystery': '🔎',
  'Personal Development & Mindset': '🌱',
  'Responsible Financing & Money Mindset': '🪙',
  'Trivia & General Knowledge': '💡',
};
const readerProfiles = {
  'Dystopian & Survival': {
    title: 'The Rebellion Recruit',
    description: 'You trust no regime, root for the underdog, and pack snacks like the arena is real.',
  },
  'Dark Supernatural & Gothic': {
    title: 'Certified Night Owl',
    description: 'You like your plots moody, your vampires complicated, and your bedtime theoretical.',
  },
  'Fantasy & Romantasy': {
    title: 'Dragon-Adjacent Dreamer',
    description: 'You came for the magic and stayed because the dragon probably has the best character arc.',
  },
  'Psychological Thrillers & Mystery': {
    title: 'Plot-Twist Prosecutor',
    description: 'You suspect everyone, including the narrator—and you have notes to prove it.',
  },
  'Personal Development & Mindset': {
    title: 'Main Character in Progress',
    description: 'Your next chapter has goals, highlighters, and a suspiciously organized morning routine.',
  },
  'Responsible Financing & Money Mindset': {
    title: 'Coin-Counting Sorcerer',
    description: 'You enjoy smart money moves and watching fictional people ignore excellent advice.',
  },
  'Trivia & General Knowledge': {
    title: 'Fact Goblin (Affectionate)',
    description: 'You collect facts like bookmarks and are always one sentence away from “actually…”',
  },
  mixed: {
    title: 'Shelf-Hopping Specialist',
    description: 'Your taste refuses to fit one genre. The algorithm is sweating; your TBR is thriving.',
  },
  empty: {
    title: 'Curious Page-Turner',
    description: 'Pick a book and your reader vibe appears. No quiz—your taste does the talking.',
  },
};

let products = previewProducts.map((product) => ({ ...product }));
const startingStock = new Map(previewProducts.map((product) => [product.id, product.stock]));
const basket = new Map();
let backendReady = false;
let ordering = false;

const productList = document.querySelector('#product-list');
const shelfView = document.querySelector('#shelf-view');
const bookDetail = document.querySelector('#book-detail');
const detailCover = document.querySelector('#detail-cover');
const detailCoverPlaceholder = document.querySelector('#detail-cover-placeholder');
const detailTitle = document.querySelector('#detail-title');
const detailAuthor = document.querySelector('#detail-author');
const detailCategory = document.querySelector('#detail-category');
const detailDescription = document.querySelector('#detail-description');
const detailReleaseDate = document.querySelector('#detail-release-date');
const detailGenre = document.querySelector('#detail-genre');
const detailPrice = document.querySelector('#detail-price');
const detailStock = document.querySelector('#detail-stock');
const detailPublisher = document.querySelector('#detail-publisher');
const detailPages = document.querySelector('#detail-pages');
const detailEditions = document.querySelector('#detail-editions');
const detailIsbn = document.querySelector('#detail-isbn');
const detailSubjects = document.querySelector('#detail-subjects');
const detailAddButton = document.querySelector('#detail-add');
const basketItems = document.querySelector('#basket-items');
const basketToggle = document.querySelector('#basket-toggle');
const basketPanel = document.querySelector('#basket');
const shopLayout = document.querySelector('.shop-layout');
const readerType = document.querySelector('#reader-type');
const readerDescription = document.querySelector('#reader-description');
const placeOrderButton = document.querySelector('#place-order');
const resetStockButton = document.querySelector('#reset-stock');
const resetStatus = document.querySelector('#reset-status');
const checkoutMessage = document.querySelector('#checkout-message');
const connectionStatus = document.querySelector('#connection-status');
const previewNotice = document.querySelector('#preview-notice');
const receipt = document.querySelector('#receipt');
let activeDetailProductId = null;
let detailLookupId = 0;

function formatMoney(cents) {
  return new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(cents / 100);
}

function renderProducts() {
  const categories = [...new Set(products.map((product) => product.category))];
  document.querySelector('#catalog-count').textContent = `${products.length} BOOKS · ${categories.length} GENRES`;
  const genreNav = document.querySelector('#genre-nav');
  genreNav.replaceChildren(...categories.map((category) => {
    const link = document.createElement('a');
    link.className = 'genre-link';
    link.href = `#genre-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    const icon = document.createElement('span');
    icon.className = 'genre-icon';
    icon.textContent = genreIcons[category] || '📚';
    icon.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.textContent = category;
    link.append(icon, label);
    return link;
  }));
  productList.replaceChildren(...categories.map((category) => {
    const section = document.createElement('section');
    section.className = 'catalog-group';
    section.id = `genre-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    const heading = document.createElement('h3');
    heading.className = 'catalog-category';
    const icon = document.createElement('span');
    icon.className = 'genre-icon';
    icon.textContent = genreIcons[category] || '📚';
    icon.setAttribute('aria-hidden', 'true');
    heading.append(icon);
    heading.append(document.createTextNode(category));
    const list = document.createElement('div');
    list.className = 'product-list';
    list.id = `${section.id}-books`;
    list.replaceChildren(...products.filter((product) => product.category === category).map(renderProduct));
    const scrollControl = document.createElement('input');
    scrollControl.className = 'genre-scroll-control';
    scrollControl.type = 'range';
    scrollControl.min = '0';
    scrollControl.max = '0';
    scrollControl.step = '1';
    scrollControl.value = '0';
    scrollControl.setAttribute('aria-label', `Scroll ${category} books`);
    scrollControl.setAttribute('aria-controls', list.id);
    let scrollFrame = 0;
    scrollControl.addEventListener('input', () => {
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(() => {
        list.scrollLeft = Number(scrollControl.value);
        scrollFrame = 0;
      });
    });
    list.addEventListener('scroll', () => {
      scrollControl.value = String(Math.round(list.scrollLeft));
    }, { passive: true });
    section.append(heading, list, scrollControl);
    return section;
  }));
  syncGenreScrollControls();
}

function syncGenreScrollControls() {
  document.querySelectorAll('.catalog-group').forEach((section) => {
    const list = section.querySelector('.product-list');
    const scrollControl = section.querySelector('.genre-scroll-control');
    const maxScroll = Math.max(0, list.scrollWidth - list.clientWidth);
    scrollControl.max = String(maxScroll);
    scrollControl.value = String(Math.min(maxScroll, Math.round(list.scrollLeft)));
    scrollControl.disabled = maxScroll === 0;
  });
}

function renderProduct(product) {
  const article = document.createElement('article');
  article.className = 'product';

  const image = product.image ? document.createElement('img') : document.createElement('div');
  image.className = `product-image${product.image ? '' : ' cover-placeholder'}`;
  if (product.image) {
    image.src = product.image;
    image.alt = `${product.name} cover`;
    image.loading = 'lazy';
    image.addEventListener('error', () => {
      const placeholder = document.createElement('div');
      placeholder.className = 'product-image cover-placeholder';
      placeholder.textContent = product.name;
      placeholder.setAttribute('aria-hidden', 'true');
      image.replaceWith(placeholder);
    }, { once: true });
  } else {
    image.textContent = product.name;
    image.setAttribute('aria-hidden', 'true');
  }

  const detailHref = `#book/${encodeURIComponent(product.id)}`;
  const coverLink = document.createElement('a');
  coverLink.className = 'product-cover-link';
  coverLink.href = detailHref;
  coverLink.setAttribute('aria-label', `View details for ${product.name}`);
  coverLink.append(image);

  const copy = document.createElement('div');
  copy.className = 'product-copy';
  const name = document.createElement('h3');
  const nameLink = document.createElement('a');
  nameLink.className = 'book-detail-link';
  nameLink.href = detailHref;
  nameLink.textContent = product.name;
  name.append(nameLink);
  const author = document.createElement('p');
  author.className = 'book-author';
  author.textContent = `by ${product.author}`;
  const description = document.createElement('p');
  description.className = 'book-description';
  description.textContent = product.description;
  const meta = document.createElement('div');
  meta.className = 'product-meta';
  const price = document.createElement('span');
  price.textContent = formatMoney(product.priceCents);
  const stock = document.createElement('span');
  stock.textContent = product.stock === 1 ? '1 copy in stock' : `${product.stock} copies in stock`;
  if (product.stock < 5) stock.className = 'stock-low';
  meta.append(price, stock);
  copy.append(name, author, description, meta);

  const quantityInBasket = basket.get(product.id) || 0;
  const availableToAdd = Math.min(product.stock - quantityInBasket, MAX_ORDER_QUANTITY - quantityInBasket);
  const actions = document.createElement('div');
  actions.className = 'product-actions';
  const quantityLabel = document.createElement('label');
  quantityLabel.className = 'quantity-label';
  quantityLabel.textContent = 'Qty · max 3';
  const quantityInput = document.createElement('input');
  quantityInput.className = 'product-quantity';
  quantityInput.type = 'number';
  quantityInput.min = '1';
  quantityInput.max = String(Math.max(1, availableToAdd));
  quantityInput.step = '1';
  quantityInput.value = '1';
  quantityInput.required = true;
  quantityInput.disabled = availableToAdd <= 0;
  quantityInput.setAttribute('aria-label', `Quantity of ${product.name}`);
  quantityLabel.append(quantityInput);

  const addButton = document.createElement('button');
  addButton.className = 'add-button';
  addButton.type = 'button';
  addButton.textContent = 'Add to basket';
  addButton.disabled = availableToAdd <= 0;
  addButton.addEventListener('click', () => {
    if (!quantityInput.reportValidity()) return;
    basket.set(product.id, (basket.get(product.id) || 0) + Number(quantityInput.value));
    checkoutMessage.textContent = '';
    receipt.hidden = true;
    render();
  });
  actions.append(quantityLabel, addButton);

  article.append(coverLink, copy, actions);
  return article;
}

function showBookDetail(product) {
  activeDetailProductId = product.id;
  const lookupId = ++detailLookupId;
  shelfView.hidden = true;
  bookDetail.hidden = false;
  detailAddButton.hidden = false;
  document.title = `${product.name} | The Quiet Shelf`;
  detailCategory.textContent = product.category;
  detailTitle.textContent = product.name;
  detailAuthor.textContent = `by ${product.author}`;
  detailDescription.textContent = product.description;
  detailGenre.textContent = product.category;
  detailPrice.textContent = formatMoney(product.priceCents);
  detailPublisher.textContent = 'Looking up…';
  detailPages.textContent = 'Looking up…';
  detailEditions.textContent = 'Looking up…';
  detailIsbn.textContent = 'Looking up…';
  detailSubjects.textContent = 'Looking up…';

  detailCover.onload = null;
  detailCover.onerror = null;
  detailCover.removeAttribute('src');
  detailCover.hidden = true;
  detailCoverPlaceholder.textContent = product.image ? 'Loading cover…' : 'Cover art unavailable';
  detailCoverPlaceholder.hidden = false;
  if (product.image) {
    const mediumCover = product.image;
    const largeCover = mediumCover.replace(/-M\.jpg/, '-L.jpg');
    let usingMediumCover = false;
    detailCover.alt = `${product.name} cover`;
    detailCover.onload = () => {
      if (lookupId !== detailLookupId) return;
      detailCover.hidden = false;
      detailCoverPlaceholder.hidden = true;
    };
    detailCover.onerror = () => {
      if (lookupId !== detailLookupId) return;
      if (!usingMediumCover && largeCover !== mediumCover) {
        usingMediumCover = true;
        detailCover.src = mediumCover;
        return;
      }
      detailCover.hidden = true;
      detailCoverPlaceholder.textContent = 'Cover image unavailable';
      detailCoverPlaceholder.hidden = false;
    };
    detailCover.src = largeCover;
  }

  detailReleaseDate.textContent = 'Looking up publication details…';
  const query = new URLSearchParams({
    title: product.name,
    author: product.author,
    fields: 'first_publish_year,publisher,number_of_pages_median,edition_count,isbn,subject',
    limit: '1',
  });
  fetch(`https://openlibrary.org/search.json?${query}`)
    .then((response) => {
      if (!response.ok) throw new Error('Publication lookup failed.');
      return response.json();
    })
    .then((result) => {
      if (lookupId !== detailLookupId) return;
      const entry = result.docs?.[0];
      const year = entry?.first_publish_year;
      detailReleaseDate.textContent = year ? `${year} (first published)` : 'Publication year not listed';
      detailPublisher.textContent = Array.isArray(entry?.publisher) ? entry.publisher[0] || 'Not listed' : 'Not listed';
      detailPages.textContent = Number.isInteger(entry?.number_of_pages_median)
        ? `${entry.number_of_pages_median} pages`
        : 'Not listed';
      detailEditions.textContent = Number.isInteger(entry?.edition_count)
        ? String(entry.edition_count)
        : 'Not listed';
      detailIsbn.textContent = Array.isArray(entry?.isbn)
        ? entry.isbn.find((isbn) => typeof isbn === 'string' && isbn.length === 13) || entry.isbn[0] || 'Not listed'
        : 'Not listed';
      detailSubjects.textContent = Array.isArray(entry?.subject) && entry.subject.length > 0
        ? entry.subject.slice(0, 4).join(' · ')
        : 'Not listed';
    })
    .catch(() => {
      if (lookupId !== detailLookupId) return;
      detailReleaseDate.textContent = 'Publication date unavailable right now.';
      detailPublisher.textContent = 'Unavailable';
      detailPages.textContent = 'Unavailable';
      detailEditions.textContent = 'Unavailable';
      detailIsbn.textContent = 'Unavailable';
      detailSubjects.textContent = 'Unavailable';
    });

  updateDetailAddButton();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateDetailAddButton() {
  if (!activeDetailProductId) return;
  const product = products.find((item) => item.id === activeDetailProductId);
  if (!product) {
    detailAddButton.disabled = true;
    detailStock.textContent = 'Unavailable';
    return;
  }
  const quantityInBasket = basket.get(product.id) || 0;
  const maxQuantity = Math.min(product.stock, MAX_ORDER_QUANTITY);
  detailStock.textContent = product.stock === 1 ? '1 copy' : `${product.stock} copies`;
  detailAddButton.disabled = quantityInBasket >= maxQuantity;
  detailAddButton.textContent = detailAddButton.disabled
    ? 'Copy limit reached'
    : quantityInBasket > 0 ? `Add another · ${quantityInBasket}/${maxQuantity} in vault` : 'Add to Book Vault';
}

function handleRouteChange() {
  const match = window.location.hash.match(/^#book\/(.+)$/);
  if (!match) {
    activeDetailProductId = null;
    detailLookupId += 1;
    bookDetail.hidden = true;
    shelfView.hidden = false;
    document.title = 'The Quiet Shelf';
    syncGenreScrollControls();
    return;
  }

  let id;
  try {
    id = decodeURIComponent(match[1]);
  } catch {
    id = '';
  }
  const product = products.find((item) => item.id === id);
  if (!product) {
    activeDetailProductId = null;
    detailLookupId += 1;
    shelfView.hidden = true;
    bookDetail.hidden = false;
    detailAddButton.hidden = true;
    detailCategory.textContent = '';
    detailTitle.textContent = 'Book not found';
    detailAuthor.textContent = '';
    detailDescription.textContent = 'That title seems to have wandered off this shelf.';
    detailReleaseDate.textContent = '';
    detailGenre.textContent = '';
    detailPrice.textContent = '';
    detailStock.textContent = '';
    detailPublisher.textContent = '';
    detailPages.textContent = '';
    detailEditions.textContent = '';
    detailIsbn.textContent = '';
    detailSubjects.textContent = '';
    detailCover.hidden = true;
    detailCoverPlaceholder.hidden = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  showBookDetail(product);
}

function renderBasket() {
  const entries = [...basket.entries()].filter(([, quantity]) => quantity > 0);
  renderReaderPreview();
  document.querySelector('#basket-count').textContent = String(entries.reduce((sum, [, quantity]) => sum + quantity, 0));
  const total = entries.reduce((sum, [id, quantity]) => {
    const product = products.find((item) => item.id === id);
    return sum + product.priceCents * quantity;
  }, 0);
  document.querySelector('#basket-total').textContent = formatMoney(total);

  if (entries.length === 0) {
    basketItems.innerHTML = '<p class="empty-state">Your basket is empty.</p>';
  } else {
    basketItems.replaceChildren(...entries.map(([id, quantity]) => {
      const product = products.find((item) => item.id === id);
      const row = document.createElement('div');
      row.className = 'basket-line';
      const label = document.createElement('div');
      const name = document.createElement('div');
      name.className = 'basket-line-name';
      name.textContent = product.name;
      const subtotal = document.createElement('div');
      subtotal.className = 'basket-line-sub';
      subtotal.textContent = formatMoney(product.priceCents * quantity);
      label.append(name, subtotal);

      const controls = document.createElement('div');
      controls.className = 'quantity-controls';
      const decrement = document.createElement('button');
      decrement.type = 'button';
      decrement.textContent = '−';
      decrement.setAttribute('aria-label', `Remove one ${product.name}`);
      decrement.addEventListener('click', () => changeQuantity(id, -1));
      const count = document.createElement('input');
      count.className = 'basket-quantity';
      count.type = 'number';
      count.min = '1';
      count.max = String(Math.min(product.stock, MAX_ORDER_QUANTITY));
      count.step = '1';
      count.value = String(quantity);
      count.setAttribute('aria-label', `Quantity of ${product.name} in your order`);
      count.addEventListener('change', () => {
        if (!count.reportValidity()) {
          count.value = String(quantity);
          return;
        }
        changeQuantityTo(id, Number(count.value));
      });
      const increment = document.createElement('button');
      increment.type = 'button';
      increment.textContent = '+';
      increment.setAttribute('aria-label', `Add one ${product.name}`);
      increment.disabled = quantity >= Math.min(product.stock, MAX_ORDER_QUANTITY);
      increment.addEventListener('click', () => changeQuantity(id, 1));
      controls.append(decrement, count, increment);
      row.append(label, controls);
      return row;
    }));
  }
  placeOrderButton.disabled = !backendReady || ordering || entries.length === 0;
  resetStockButton.disabled = !backendReady || ordering;
}

function renderReaderPreview() {
  const categoryQuantities = new Map();
  for (const [id, quantity] of basket) {
    const product = products.find((item) => item.id === id);
    if (product) {
      categoryQuantities.set(product.category, (categoryQuantities.get(product.category) || 0) + quantity);
    }
  }

  let profile = readerProfiles.empty;
  if (categoryQuantities.size > 0) {
    const maxQuantity = Math.max(...categoryQuantities.values());
    const leadingCategories = [...categoryQuantities]
      .filter(([, quantity]) => quantity === maxQuantity)
      .map(([category]) => category);
    profile = leadingCategories.length === 1 && readerProfiles[leadingCategories[0]]
      ? readerProfiles[leadingCategories[0]]
      : readerProfiles.mixed;
  }

  readerType.textContent = profile.title;
  readerDescription.textContent = profile.description;
}

function changeQuantity(id, change) {
  const next = (basket.get(id) || 0) + change;
  if (next <= 0) basket.delete(id);
  else basket.set(id, next);
  checkoutMessage.textContent = '';
  receipt.hidden = true;
  render();
}

function changeQuantityTo(id, quantity) {
  if (quantity <= 0) basket.delete(id);
  else basket.set(id, quantity);
  checkoutMessage.textContent = '';
  receipt.hidden = true;
  render();
}

function render() {
  renderProducts();
  renderBasket();
  const sold = products.reduce((sum, product) => sum + startingStock.get(product.id) - product.stock, 0);
  document.querySelector('#items-sold').textContent = String(sold);
  updateDetailAddButton();
}

async function connectToApi() {
  if (window.location.protocol === 'file:') {
    previewNotice.hidden = false;
    previewNotice.textContent = 'Browser-only preview. Checkout is disabled here; open the Codespace app to use the API and GnuCOBOL backend.';
    render();
    return;
  }

  try {
    const [statusResponse, productsResponse] = await Promise.all([
      fetch('/api/status'),
      fetch('/api/products'),
    ]);
    const status = await statusResponse.json();
    const catalog = await productsResponse.json();
    if (Array.isArray(catalog.products)) {
      products = catalog.products.map((product) => ({ ...product }));
    }
    backendReady = statusResponse.ok && status.cobolConnected === true;
    resetStockButton.disabled = !backendReady;
    if (!backendReady) {
      connectionStatus.textContent = `${status.error || 'COBOL checkout is unavailable.'} ${status.fix || 'Run npm run build:cobol.'}`;
      connectionStatus.hidden = false;
    }
  } catch {
    backendReady = false;
    connectionStatus.textContent = 'Bookstore API unavailable. Start the server with npm start.';
    connectionStatus.hidden = false;
  }
  render();
}

resetStockButton.addEventListener('click', async () => {
  if (!backendReady || ordering) return;
  ordering = true;
  resetStatus.textContent = '';
  checkoutMessage.textContent = '';
  receipt.hidden = true;
  try {
    const response = await fetch('/api/reset', { method: 'POST' });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Could not reset stock.');
    products = result.products;
    basket.clear();
    resetStatus.textContent = 'Stock restored to starting levels.';
  } catch (error) {
    resetStatus.textContent = `Stock was not reset. ${error.message}`;
  } finally {
    ordering = false;
    render();
  }
});

placeOrderButton.addEventListener('click', async () => {
  if (!backendReady || ordering || basket.size === 0) return;
  ordering = true;
  checkoutMessage.textContent = '';
  receipt.hidden = true;
  renderBasket();
  try {
    const response = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ items: [...basket].map(([id, quantity]) => ({ id, quantity })) }),
    });
    const result = await response.json();
    if (!response.ok) {
      throw new Error([result.error, result.detail, result.fix].filter(Boolean).join(' '));
    }

    products = result.products.map((product) => ({ ...product }));
    basket.clear();
    document.querySelector('#receipt-items').replaceChildren(...result.items.map((item) => {
      const row = document.createElement('div');
      row.className = 'receipt-row';
      const label = document.createElement('span');
      label.textContent = `${item.name} × ${item.quantity}`;
      const lineTotal = document.createElement('span');
      lineTotal.textContent = formatMoney(item.lineTotalCents);
      row.append(label, lineTotal);
      return row;
    }));
    document.querySelector('#receipt-total').textContent = formatMoney(result.totalCents);
    receipt.hidden = false;
  } catch (error) {
    checkoutMessage.textContent = `Order not placed. ${error.message} Stock has not been changed.`;
  } finally {
    ordering = false;
    render();
  }
});

basketToggle.addEventListener('click', () => {
  const isExpanded = basketToggle.getAttribute('aria-expanded') === 'true';
  basketPanel.hidden = isExpanded;
  shopLayout.classList.toggle('basket-hidden', isExpanded);
  basketToggle.setAttribute('aria-expanded', String(!isExpanded));
  if (!isExpanded) basketPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

detailAddButton.addEventListener('click', () => {
  const product = products.find((item) => item.id === activeDetailProductId);
  if (!product) return;
  const quantityInBasket = basket.get(product.id) || 0;
  if (quantityInBasket >= Math.min(product.stock, MAX_ORDER_QUANTITY)) return;
  basket.set(product.id, quantityInBasket + 1);
  checkoutMessage.textContent = '';
  receipt.hidden = true;
  render();
});

window.addEventListener('hashchange', handleRouteChange);
window.addEventListener('resize', syncGenreScrollControls);
render();
handleRouteChange();
connectToApi();