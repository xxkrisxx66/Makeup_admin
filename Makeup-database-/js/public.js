const list = document.getElementById('makeup-list');
const count = document.getElementById('item-count');
const message = document.getElementById('public-message');
let allItems = [];
function escapeHTML(value = '') { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function safeURL(value = '') { try { const u = new URL(value); return ['http:','https:'].includes(u.protocol) ? u.href : ''; } catch { return ''; } }
function renderItems(query = '') {
  const filtered = allItems.filter(([, item]) => `${item.title || ''} ${item.category || 'Foundation'}`.toLowerCase().includes(query.toLowerCase()));
  count.textContent = `${filtered.length} ${filtered.length === 1 ? 'item' : 'items'}`;
  if (!filtered.length) { list.innerHTML = '<p class="empty-state">No makeup items found.</p>'; return; }
  list.innerHTML = filtered.map(([, item]) => {
    const image = safeURL(item.image);
    return `<article class="makeup-card">${image ? `<img class="makeup-image" src="${escapeHTML(image)}" alt="${escapeHTML(item.title || 'Makeup image')}" loading="lazy">` : '<div class="image-placeholder">Image not added</div>'}<div class="card-content"><span class="product-category">${escapeHTML(item.category || 'Foundation')}</span><h3>${escapeHTML(item.title || 'Untitled')}</h3>${item.price ? `<p class="product-price">${escapeHTML(item.price)}</p>` : ''}</div></article>`;
  }).join('');
}
database.ref('makeup').on('value', snapshot => { allItems = Object.entries(snapshot.val() || {}); renderItems(document.getElementById('search-input').value); }, error => { message.textContent = `Could not load makeup items: ${error.message}`; });
document.getElementById('public-search').addEventListener('submit', event => { event.preventDefault(); renderItems(document.getElementById('search-input').value); document.getElementById('directory').scrollIntoView({behavior:'smooth'}); });
document.getElementById('search-input').addEventListener('input', event => renderItems(event.target.value));
