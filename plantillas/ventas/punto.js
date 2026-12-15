/* global document,window,location,localStorage */
'use strict';
(() => {
  const $ = (selector) => document.querySelector(selector);
  const all = (selector) => document.querySelectorAll(selector);
  const products = [
    ['lampara', 'Lámpara', 'Hogar', 850, 8],
    ['audifonos', 'Audífonos', 'Tecnología', 1290, 6],
    ['libreta', 'Libreta', 'Papelería', 140, 18],
    ['taza', 'Taza', 'Hogar', 210, 12],
    ['teclado', 'Teclado', 'Tecnología', 980, 4],
    ['reloj', 'Reloj', 'Hogar', 490, 7],
    ['pluma', 'Bolígrafo', 'Papelería', 65, 25],
    ['bocina', 'Bocina', 'Tecnología', 790, 5],
    ['jarron', 'Jarrón', 'Hogar', 360, 9],
    ['calculadora', 'Calculadora', 'Tecnología', 375, 8],
    ['bandeja', 'Organizador', 'Papelería', 260, 10],
    ['termo', 'Termo', 'Hogar', 310, 11],
  ].map(([id, name, category, pesos, initial], i) => ({
    id,
    name,
    category,
    price: pesos * 100,
    initial,
    code: 'P-' + String(i + 1).padStart(3, '0'),
  }));
  const byId = new Map(products.map((p) => [p.id, p]));
  const key = 'punto-demo-v1';
  const fresh = () => ({
    stock: Object.fromEntries(products.map((p) => [p.id, p.initial])),
    cart: {},
    discount: 0,
    sales: [],
  });
  const asNumber = (n) => String(n).padStart(4, '0');
  const money = (cents) =>
    '$' +
    (cents / 100).toLocaleString('es-MX', {
      minimumFractionDigits: cents % 100 ? 2 : 0,
      maximumFractionDigits: 2,
    });
  const icon = (name) => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
  const clean = (str) =>
    str
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  const stamp = (time) =>
    new Date(time).toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' });
  const units = (n) => (n === 1 ? '1 artículo' : n + ' artículos');
  const photo = (p) => `<img src="./productos/${p.id}.webp" alt="" width="600" height="400"/>`;
  const mobile = window.matchMedia('(max-width:840px)');
  const ticket = $('#ticket');
  let category = 'Todos';
  let state = restore();
  function restore() {
    try {
      const stored = JSON.parse(localStorage.getItem(key));
      const validQty = (q) => Number.isInteger(q) && q >= 0 && q <= 999;
      const value = (n) => Number.isSafeInteger(n) && n >= 0;
      if (
        stored &&
        products.every((p) => validQty(stored.stock[p.id])) &&
        Object.entries(stored.cart).every(
          ([id, q]) => byId.has(id) && validQty(q) && q > 0 && q <= stored.stock[id],
        ) &&
        [0, 5, 10, 15, 20].includes(stored.discount) &&
        Array.isArray(stored.sales) &&
        stored.sales.every(
          (s, i) =>
            s.number === i + 1 &&
            value(s.time) &&
            s.time < 8.64e15 &&
            ['Tarjeta', 'Efectivo'].includes(s.method) &&
            [s.count, s.received, s.total, s.subtotal, s.saving].every(value) &&
            Array.isArray(s.lines) &&
            s.lines.every(({ id, qty, price }) => byId.has(id) && validQty(qty) && value(price)),
        )
      )
        return stored;
    } catch {
      $('#storage-note').hidden = false;
    }
    return fresh();
  }
  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(state));
      $('#storage-note').hidden = true;
    } catch {
      $('#storage-note').hidden = false;
    }
  }
  function calculate() {
    const lines = Object.entries(state.cart).map(([id, qty]) => ({
      id,
      qty,
      price: byId.get(id).price,
    }));
    const count = lines.reduce((sum, line) => sum + line.qty, 0);
    const subtotal = lines.reduce((sum, line) => sum + line.qty * line.price, 0);
    const saving = Math.round((subtotal * state.discount) / 100);
    return { lines, count, subtotal, saving, total: subtotal - saving };
  }
  function catalog() {
    const search = clean($('#search').value);
    const list = products.filter(
      (p) =>
        (category === 'Todos' || p.category === category) &&
        clean([p.name, p.id, p.code].join(' ')).includes(search),
    );
    $('#grid').innerHTML = list
      .map(
        (p) => `
 <button class="product" data-product="${p.id}">
  <span class="thumb">${photo(p)}</span><span class="quantity" hidden></span>
  <span class="caption"><strong>${p.name}</strong><b>${money(p.price)}</b><span class="icon">${icon('add')}</span></span>
 </button>`,
      )
      .join('');
    $('#no-result').hidden = !!list.length;
    updateProducts();
  }
  function updateProducts() {
    for (const button of all('[data-product]')) {
      const id = button.dataset.product;
      const qty = state.cart[id] || 0;
      const p = byId.get(id),
        stock = state.stock[id];
      button.disabled = qty >= stock;
      const badge = button.querySelector('.quantity');
      badge.hidden = stock > 0 && !qty;
      badge.textContent = stock === 0 ? 'Agotado' : qty === stock ? 'Máx. ' + qty : String(qty);
      button.setAttribute(
        'aria-label',
        `${p.name}, ${money(p.price)}, ${stock - qty} disponibles, ${qty} en venta${button.disabled ? '' : ', agregar'}`,
      );
    }
  }
  function drawTicket() {
    const { lines, count, subtotal, saving, total } = calculate();
    $('#empty-cart').hidden = count > 0;
    $('#number').textContent = 'N.º ' + asNumber(state.sales.length + 1);
    $('#lines').innerHTML = lines
      .map(({ id, qty, price }) => {
        const p = byId.get(id),
          remove = qty === 1;
        return `<div class="line">${photo(p)}<div>
 <div class="line-head"><strong>${p.name}</strong><b>${money(price * qty)}</b></div>
 <div class="line-controls"><span>${money(price)} c/u</span><div class="stepper">
 <button data-remove="${id}" aria-label="${remove ? 'Quitar' : 'Restar'} ${p.name}">${icon(remove ? 'bin' : 'less')}</button><span>${qty}</span>
 <button data-add="${id}" aria-label="Sumar ${p.name}" ${qty >= state.stock[id] ? 'disabled' : ''}>${icon('add')}</button>
 </div></div></div></div>`;
      })
      .join('');
    $('#units').textContent = count ? 'Subtotal · ' + units(count) : 'Subtotal';
    $('#subtotal').textContent = money(subtotal);
    $('#discount').value = state.discount ? state.discount + '%' : '0';
    $('#deduction').hidden = !saving;
    $('#deduction').innerHTML = `<span>Ahorro</span><span>−${money(saving)}</span>`;
    $('#amount').textContent = money(total);
    $('#checkout').disabled =
      $('#discount').disabled =
      $('#clear').disabled =
      $('#show-ticket').disabled =
        !count;
    $('#show-ticket span').textContent = 'Ver venta · ' + units(count);
    $('#show-ticket b').textContent = money(total);
    $('#status').textContent = units(count) + ' en venta. Total ' + money(total);
    updateProducts();
  }
  function change(id, step) {
    const old = state.cart[id] || 0;
    const qty = old + step;
    if (qty < 0 || qty > state.stock[id]) return;
    if (qty) state.cart[id] = qty;
    else delete state.cart[id];
    if (!Object.keys(state.cart).length) state.discount = 0;
    save();
    drawTicket();
    if (!old) $('#lines').scrollTop = $('#lines').scrollHeight;
  }
  $('#grid').onclick = (event) => {
    const button = event.target.closest('[data-product]');
    if (button) change(button.dataset.product, 1);
  };
  $('#lines').onclick = (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    const id = button.dataset.add || button.dataset.remove;
    change(id, button.dataset.add ? 1 : -1);
    const next = $('#lines [data-add="' + id + '"]:enabled');
    (
      (button.dataset.add && next) ||
      $('#lines [data-remove="' + id + '"]') ||
      $('#lines button') ||
      $('#drawer[open] [data-close]') ||
      $('#search')
    ).focus({ preventScroll: true });
  };
  $('#discount').onchange = () => {
    state.discount = Number.parseInt($('#discount').value, 10);
    save();
    drawTicket();
  };
  $('#search').oninput = catalog;
  $('#categories').innerHTML = ['Todos', 'Hogar', 'Tecnología', 'Papelería']
    .map((c) => `<button aria-pressed="${c === category}">${c}</button>`)
    .join('');
  function selectCategory(next) {
    category = next;
    for (const b of all('#categories button'))
      b.setAttribute('aria-pressed', String(b.textContent === next));
    catalog();
  }
  $('#categories').onclick = (e) => {
    if (e.target.matches('button')) selectCategory(e.target.textContent);
  };
  function clearSearch() {
    $('#search').value = '';
    selectCategory('Todos');
  }
  $('#clear-search').onclick = () => {
    clearSearch();
    $('#search').focus();
  };
  function placeTicket() {
    if (!mobile.matches && $('#drawer').open) $('#drawer').close();
    (mobile.matches ? $('#drawer') : $('#dock')).append(ticket);
  }
  $('#show-ticket').onclick = () => $('#drawer').showModal();
  mobile.addEventListener('change', placeTicket);
  for (const b of all('[data-close]')) b.onclick = () => b.closest('dialog').close();
  const payment = $('#payment');
  const cash = $('#cash');
  const method = () => $('#charge input:checked').value;
  function balance() {
    const { total } = calculate();
    const effective = method() === 'Efectivo';
    cash.disabled = !effective;
    $('#tender').hidden = !effective;
    $('#card-note').hidden = effective;
    const difference = Math.round(cash.valueAsNumber * 100) - total;
    const short = Number.isFinite(difference) && difference < 0;
    $('#pay').disabled =
      effective && (!cash.validity.valid || !Number.isFinite(difference) || short);
    $('#balance').textContent = short ? 'Faltan' : 'Cambio';
    $('#change').textContent = money(Math.abs(difference) || 0);
  }
  $('#checkout').onclick = () => {
    const { total } = calculate();
    if (!total) return;
    $('#charge').reset();
    $('#due').textContent = money(total);
    const options = [total, ...[10000, 50000, 100000].map((n) => Math.ceil((total + 1) / n) * n)];
    $('#quick').innerHTML = Array.from(new Set(options))
      .map(
        (n) =>
          `<button type="button" data-cash="${n}">${n === total ? 'Exacto' : money(n)}</button>`,
      )
      .join('');
    balance();
    payment.showModal();
    cash.focus();
  };
  $('#quick').onclick = (e) => {
    if (e.target.dataset.cash) {
      cash.value = Number(e.target.dataset.cash) / 100;
      balance();
    }
  };
  $('#charge').oninput = balance;
  $('#charge').onsubmit = (e) => {
    e.preventDefault();
    balance();
    const order = calculate();
    if (!payment.open || !order.count || $('#pay').disabled) return;
    const sale = {
      ...order,
      number: state.sales.length + 1,
      time: Date.now(),
      method: method(),
      received: cash.disabled ? order.total : Math.round(cash.valueAsNumber * 100),
    };
    for (const { id, qty } of order.lines) state.stock[id] -= qty;
    state.sales.push(sale);
    state.cart = {};
    state.discount = 0;
    save();
    payment.close();
    if ($('#drawer').open) $('#drawer').close();
    drawTicket();
    showReceipt(sale, true);
  };
  function showReceipt(sale, justPaid = false) {
    $('#receipt-title').textContent = justPaid ? 'Venta registrada' : 'Detalle de venta';
    $('#paper').innerHTML = `<h3>Punto · Ticket ${asNumber(sale.number)}</h3>
 <p>${stamp(sale.time)} · Venta de prueba</p>
 ${sale.lines.map(({ id, qty, price }) => `<div class="print-line"><span>${qty} × ${byId.get(id).name}</span><strong>${money(price * qty)}</strong></div>`).join('')}
 ${sale.saving ? `<div class="print-line">Descuento <span>−${money(sale.saving)}</span></div>` : ''}
 <div class="print-line total"><strong>Total MXN</strong><strong>${money(sale.total)}</strong></div>
 <div class="print-line">${sale.method}<span>${money(sale.received)}</span></div>
 ${sale.method === 'Efectivo' ? `<div class="print-line">Cambio <span>${money(sale.received - sale.total)}</span></div>` : ''}`;
    $('#receipt').showModal();
  }
  $('#print').onclick = () => window.print();
  $('#new-sale').onclick = () => {
    $('#receipt').close();
    clearSearch();
    switchView('caja');
  };

  function history() {
    const total = state.sales.reduce((sum, s) => sum + s.total, 0);
    const count = state.sales.reduce((sum, s) => sum + s.count, 0);
    $('#overview').innerHTML =
      `<div>Ventas<b>${state.sales.length}</b></div><div>Artículos<b>${count}</b></div><div>Total en MXN<b>${money(total)}</b></div>`;
    $('#sales').innerHTML = state.sales.length
      ? [...state.sales]
          .reverse()
          .map(
            (s) => `
 <button class="row" data-sale="${s.number}"><strong>N.º ${asNumber(s.number)}</strong><time>${stamp(s.time)}</time><span>${s.method}</span><b>${money(s.total)}</b>${icon('arrow')}</button>`,
          )
          .join('')
      : '<div class="empty"><h2>Aún no hay ventas</h2><p>Aquí podrás consultar e imprimir cada ticket después del cobro.</p></div>';
  }
  $('#sales').onclick = (e) => {
    const b = e.target.closest('[data-sale]');
    if (b) showReceipt(state.sales[Number(b.dataset.sale) - 1]);
  };
  function stock() {
    $('#stock').innerHTML = products
      .map(
        (p) => `
 <button class="row" data-stock="${p.id}">
 ${photo(p)}<strong>${p.name}</strong><span>${p.code} · ${p.category}</span><span>${money(p.price)}</span><b>${state.stock[p.id] === 0 ? 'Agotado' : state.stock[p.id] + ' ud.'}</b>${icon('arrow')}
 </button>`,
      )
      .join('');
  }
  function ask(title, description, action, run, id) {
    $('#question').textContent = title;
    $('#details').textContent = description;
    $('#accept').textContent = action;
    const input = $('#quantity');
    input.disabled = $('#adjust').hidden = !id;
    if (id) {
      input.value = state.stock[id];
      input.min = state.cart[id] || 0;
    }
    $('#confirm-form').onsubmit = (e) => {
      e.preventDefault();
      $('#confirm').close();
      run();
      save();
      drawTicket();
    };
    $('#confirm').showModal();
    if (id) {
      input.focus();
      input.select();
    }
  }
  $('#stock').onclick = (e) => {
    const b = e.target.closest('[data-stock]');
    if (!b) return;
    const id = b.dataset.stock;
    ask(
      byId.get(id).name,
      `${state.cart[id] || 0} unidades reservadas en la venta actual. Puedes ajustar el inventario desde esa cantidad hasta 999 unidades.`,
      'Guardar',
      () => {
        state.stock[id] = $('#quantity').valueAsNumber;
        stock();
        $('#stock [data-stock="' + id + '"]').focus({ preventScroll: true });
      },
      id,
    );
  };
  $('#clear').onclick = () =>
    ask(
      '¿Vaciar la venta?',
      'Se quitarán los artículos y el descuento de esta venta.',
      'Vaciar',
      () => {
        state.cart = {};
        state.discount = 0;
        if ($('#drawer').open) $('#drawer').close();
      },
    );
  $('#reset').onclick = () =>
    ask(
      '¿Reiniciar la demo?',
      'Se borrarán los tickets y la venta actual de este navegador. El inventario volverá a sus valores iniciales.',
      'Reiniciar',
      () => {
        state = fresh();
        stock();
        history();
        clearSearch();
      },
    );
  const panels = { caja: $('#register'), ventas: $('#history'), inventario: $('#inventory') };
  function switchView(view) {
    for (const [name, section] of Object.entries(panels)) section.hidden = name !== view;
    for (const button of all('[data-view]')) {
      if (button.dataset.view === view) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    }
    if (view === 'ventas') history();
    if (view === 'inventario') stock();
    if (location.hash === '#recorrido' && location.protocol !== 'file:')
      window.history.replaceState(null, '', location.pathname + location.search);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  for (const b of all('[data-view]')) b.onclick = () => switchView(b.dataset.view);
  for (const b of all('[data-register]'))
    b.onclick = () => {
      switchView('caja');
      $('#search').focus({ preventScroll: true });
    };
  $('.brand').onclick = (e) => {
    e.preventDefault();
    switchView('caja');
  };
  if (location.protocol === 'file:') $('#back').hidden = true;
  placeTicket();
  catalog();
  drawTicket();
})();
