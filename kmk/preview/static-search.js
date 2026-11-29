/* Static GitHub Pages search: filters the exported 86-card catalog page. */
(() => {
  const base = (document.body.dataset.previewPrefix || '').replace(/\/$/, '');
  let path = location.pathname.replace(/\/$/, '');
  if (base && path.startsWith(base + '/')) path = path.slice(base.length);
  if (path !== '/arama') return;
  const params = new URLSearchParams(location.search);
  const query = (params.get('w') || '').trim();
  const input = document.querySelector('#search-form input[name="w"]');
  if (input) input.value = query;
  document.title = query ? query + ' - Olta Pazarı' : 'Arama - Olta Pazarı';
  const breadcrumb = document.querySelector('.breadcrumb');
  if (breadcrumb) {
    const last = breadcrumb.lastElementChild;
    if (last) last.textContent = 'Arama';
  }
  const fold = value => value.toLocaleLowerCase('tr-TR').replace(/ı/g, 'i').normalize('NFKD').replace(/\p{Diacritic}/gu, '');
  const term = fold(query);
  const products = [...document.querySelectorAll('#main .content .products > .product')];
  let visible = 0;
  products.forEach(card => {
    const show = !term || fold(card.textContent).includes(term);
    card.hidden = !show;
    card.style.display = show ? '' : 'none';
    if (show) visible++;
  });
  const count = document.querySelector('.op-catalog-count');
  if (count) count.textContent = visible + ' ürün · Önizleme kataloğu';
  const heading = document.querySelector('#main .op-catalog-heading, #main h1');
  if (heading && query) heading.textContent = '“' + query + '” için ürünler';
  const productsBox = document.querySelector('#main .content .products');
  if (productsBox && !visible) {
    const empty = document.createElement('p');
    empty.className = 'op-empty-results';
    empty.textContent = 'Bu seçimle ürün bulunamadı. Farklı bir kelime deneyebilirsin.';
    productsBox.append(empty);
  }
  document.querySelectorAll('#main .pagination, #main .pagination-box').forEach(el => el.remove());
})();
