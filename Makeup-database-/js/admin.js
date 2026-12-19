const adminMessage = document.getElementById('admin-message');
const modal = document.getElementById('item-modal');
const form = document.getElementById('makeup-form');
const table = document.getElementById('inventory-table');
let makeupEntries = {};
let activeCategory = 'Foundation';

const sampleProducts = [
  { title: 'Dewy Finish Liquid Foundation', price: '$42.00 CAD', category: 'Foundation', image: '' },
  { title: 'Soft Matte Longwear Foundation', price: '$38.00 CAD', category: 'Foundation', image: '' },
  { title: 'Hydrating Skin Tint', price: '$34.00 CAD', category: 'Foundation', image: '' },
  { title: 'Full-Coverage Cream Concealer', price: '$26.00 CAD', category: 'Concealer', image: '' },
  { title: 'Brightening Under-Eye Concealer', price: '$24.00 CAD', category: 'Concealer', image: '' },
  { title: 'Everyday Neutral Eyeshadow Palette', price: '$48.00 CAD', category: 'Eyeshadow', image: '' },
  { title: 'Rose Gold Shimmer Eyeshadow Palette', price: '$39.00 CAD', category: 'Eyeshadow', image: '' },
  { title: 'Velvet Matte Lipstick — Rose', price: '$29.00 CAD', category: 'Lipstick', image: '' },
  { title: 'Satin Cream Lipstick — Nude', price: '$29.00 CAD', category: 'Lipstick', image: '' },
  { title: 'High-Shine Lip Gloss — Pink', price: '$22.00 CAD', category: 'Lipstick', image: '' }
];

function escapeHTML(value = '') {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function safeURL(value = '') {
  try { const url = new URL(value); return ['http:','https:'].includes(url.protocol) ? url.href : ''; }
  catch { return ''; }
}
function showMessage(text, error = false) {
  adminMessage.textContent = text;
  adminMessage.style.color = error ? 'var(--danger)' : 'var(--accent-dark)';
}
function setCategory(category) {
  activeCategory = category;
  document.querySelectorAll('.category-link').forEach(button => {
    const selected = button.dataset.category === category;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-current', selected ? 'page' : 'false');
  });
  document.getElementById('category-title').textContent = category;
  document.getElementById('add-item-button').textContent = `Add ${category}`;
  renderInventory();
}
function renderInventory() {
  const items = Object.entries(makeupEntries).filter(([, item]) => (item.category || 'Foundation') === activeCategory);
  if (!items.length) {
    table.innerHTML = '<div class="empty-state">No items have been added to this category yet.</div>';
    return;
  }
  table.innerHTML = `<table><thead><tr><th>Image</th><th>${escapeHTML(activeCategory)} name</th><th>Price</th><th class="actions-heading">Actions</th></tr></thead><tbody>${items.map(([id,item]) => {
    const image = safeURL(item.image);
    return `<tr><td>${image ? `<img src="${escapeHTML(image)}" alt="${escapeHTML(item.title || '')}">` : '<span class="no-image">—</span>'}</td><td>${escapeHTML(item.title || '')}</td><td>${escapeHTML(item.price || '')}</td><td><div class="actions"><button class="text-action" data-action="edit" data-id="${escapeHTML(id)}">Edit</button><button class="text-action delete-action" data-action="delete" data-id="${escapeHTML(id)}">Delete</button></div></td></tr>`;
  }).join('')}</tbody></table>`;
}
function openModal(item = null, id = '') {
  form.reset();
  document.getElementById('makeup-id').value = id;
  document.getElementById('makeup-category').value = activeCategory;
  document.getElementById('makeup-title').value = item?.title || '';
  document.getElementById('makeup-price').value = item?.price || '';
  document.getElementById('makeup-image').value = item?.image || '';
  document.getElementById('modal-title').textContent = `${id ? 'Edit' : 'Add'} ${activeCategory}`;
  document.getElementById('name-label').textContent = activeCategory;
  document.getElementById('makeup-title').placeholder = `${activeCategory} name`;
  document.getElementById('makeup-submit').textContent = id ? 'Save changes' : `Add ${activeCategory}`;
  modal.classList.remove('hidden');
  document.getElementById('makeup-title').focus();
}
function closeModal() { modal.classList.add('hidden'); form.reset(); }

auth.onAuthStateChanged(user => {
  if (!user) { window.location.href = 'login.html'; return; }
  document.getElementById('welcome-name').textContent = user.displayName || user.email?.split('@')[0] || '[Your Name Here]';
  const emailLink = document.getElementById('account-email');
  if (user.email) { emailLink.textContent = user.email; emailLink.href = `mailto:${user.email}`; }
  database.ref('makeup').on('value', snapshot => { makeupEntries = snapshot.val() || {}; renderInventory(); }, error => showMessage(error.message, true));
});
document.querySelectorAll('.category-link').forEach(button => button.addEventListener('click', () => setCategory(button.dataset.category)));
document.getElementById('add-item-button').addEventListener('click', () => openModal());

document.getElementById('seed-products-button').addEventListener('click', async () => {
  const button = document.getElementById('seed-products-button');
  button.disabled = true;
  button.textContent = 'Adding products…';
  try {
    const existing = Object.values(makeupEntries).map(item => `${item.category || 'Foundation'}|${(item.title || '').trim().toLowerCase()}`);
    const missing = sampleProducts.filter(item => !existing.includes(`${item.category}|${item.title.toLowerCase()}`));
    if (!missing.length) {
      showMessage('The sample makeup products are already in your inventory.');
      return;
    }
    const updates = {};
    missing.forEach(item => { updates[database.ref('makeup').push().key] = item; });
    await database.ref('makeup').update(updates);
    showMessage(`${missing.length} sample makeup products added. You can edit each item to add its product image.`);
  } catch (error) {
    showMessage(`Could not add sample products: ${error.message}`, true);
  } finally {
    button.disabled = false;
    button.textContent = 'Add sample products';
  }
});

document.getElementById('close-modal').addEventListener('click', closeModal);
document.getElementById('cancel-modal').addEventListener('click', closeModal);
modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
document.getElementById('logout-button').addEventListener('click', async () => { await auth.signOut(); window.location.href = 'login.html'; });
form.addEventListener('submit', async event => {
  event.preventDefault();
  const id = document.getElementById('makeup-id').value;
  const data = {
    title: document.getElementById('makeup-title').value.trim(),
    price: document.getElementById('makeup-price').value.trim(),
    image: document.getElementById('makeup-image').value.trim(),
    category: document.getElementById('makeup-category').value
  };
  try {
    if (id) await database.ref(`makeup/${id}`).update(data);
    else await database.ref('makeup').push(data);
    closeModal();
    showMessage(id ? `${activeCategory} updated.` : `${activeCategory} added.`);
  } catch (error) { showMessage(error.message, true); }
});
table.addEventListener('click', async event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const { action, id } = button.dataset;
  if (action === 'edit') openModal(makeupEntries[id], id);
  if (action === 'delete' && confirm(`Delete this ${activeCategory.toLowerCase()} item?`)) {
    try { await database.ref(`makeup/${id}`).remove(); showMessage(`${activeCategory} deleted.`); }
    catch (error) { showMessage(error.message, true); }
  }
});
setCategory('Foundation');
