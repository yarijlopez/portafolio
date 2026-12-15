/* global window, document, location, localStorage, clearTimeout, setTimeout */
'use strict';

const dishes = [
  {
    id: 'margarita',
    type: 'Pizzas',
    name: 'Margarita',
    price: 155,
    info: 'Tomate, mozzarella fresca, albahaca y aceite de oliva.',
  },
  {
    id: 'pepperoni',
    type: 'Pizzas',
    name: 'Pepperoni',
    price: 185,
    info: 'Pepperoni, mozzarella y salsa de tomate con orégano.',
  },
  {
    id: 'romana',
    type: 'Pizzas',
    name: 'Cuatro quesos',
    price: 195,
    info: 'Mozzarella, parmesano, provolone y gorgonzola.',
  },
  {
    id: 'pesto',
    type: 'Pastas',
    name: 'Farfalle al pesto',
    price: 155,
    info: 'Pesto de albahaca, tomates cherry, arúgula y parmesano.',
  },
  {
    id: 'bolonesa',
    type: 'Pastas',
    name: 'Espagueti boloñesa',
    price: 175,
    info: 'Ragú de res con tomate y hierbas, terminado con albahaca.',
  },
  {
    id: 'penne',
    type: 'Pastas',
    name: 'Penne al pomodoro',
    price: 140,
    info: 'Salsa de tomate asado, ajo, chile seco y queso curado.',
  },
  {
    id: 'tiramisu',
    type: 'Postres',
    name: 'Tiramisú',
    price: 95,
    info: 'Bizcochos al espresso, mascarpone y una capa de cacao.',
  },
  {
    id: 'panna',
    type: 'Postres',
    name: 'Panna cotta',
    price: 90,
    info: 'Crema de vainilla con salsa de fresas y fruta fresca.',
  },
  {
    id: 'limon',
    type: 'Postres',
    name: 'Tarta de limón',
    price: 85,
    info: 'Base de mantequilla, crema de limón y merengue tostado.',
  },
];
const el = (id) => document.getElementById(id);
const prefersQuiet = window.matchMedia('(prefers-reduced-motion: reduce)');
const storage = 'carta-ejemplo-v1';
const money = (n) => '$' + n.toLocaleString('es-MX');
const picture = (d) => './fotos/' + d.id + '.webp';
const extraName = (d) =>
  d.type === 'Pizzas'
    ? 'Mozzarella extra'
    : d.type === 'Pastas'
      ? 'Parmesano extra'
      : 'Helado de vainilla';
const itemFor = (id) => dishes.find((d) => d.id === id);
const animate = (node) => {
  if (!prefersQuiet.matches)
    node.animate(
      [
        { opacity: 0.62, clipPath: 'inset(0 0 6% 0)' },
        { opacity: 1, clipPath: 'inset(0 0 0 0)' },
      ],
      { duration: 410, easing: 'cubic-bezier(.22,.64,.22,1)' },
    );
};
const specials = ['margarita', 'bolonesa', 'tiramisu'].map(itemFor);
let current = 0,
  selected,
  qty = 1,
  cart = [],
  toastTimer;
if (!location.pathname.startsWith('/plantillas/comidas')) el('return').hidden = true;
try {
  const saved = JSON.parse(localStorage.getItem(storage));
  if (Array.isArray(saved))
    cart = saved.filter(
      (row) =>
        row &&
        itemFor(row.id) &&
        Number.isInteger(row.n) &&
        row.n >= 1 &&
        row.n <= 99 &&
        typeof row.big === 'boolean' &&
        typeof row.extra === 'boolean',
    );
} catch {
  /* El pedido también funciona sin almacenamiento. */
}
function update() {
  el('count').textContent = cart.reduce((sum, r) => sum + r.n, 0);
  try {
    localStorage.setItem(storage, JSON.stringify(cart));
  } catch {
    /* Solo en memoria. */
  }
}
function slide(delta) {
  current = (current + delta + specials.length) % specials.length;
  const d = specials[current];
  const img = el('cover');
  img.dataset.item = d.id;
  img.src = picture(d);
  img.alt = d.name;
  el('label').textContent = d.name;
  el('number').textContent = `0${current + 1} / 03`;
  document.querySelector('.seal').hidden = current !== 0;
  animate(img);
}
el('next').onclick = () => slide(1);
el('prev').onclick = () => slide(-1);
el('special').onclick = () => detail(specials[current]);
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.onclick = (e) => {
    const b = dialog.getBoundingClientRect();
    if (
      e.target === dialog &&
      (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
    )
      dialog.close();
  };
}
function menu(category) {
  const list = dishes.filter((d) => category === 'Todo' || category === d.type);
  el('dishes').replaceChildren(
    ...list.map((d) => {
      const button = document.createElement('button');
      button.className = 'product';
      button.setAttribute('aria-haspopup', 'dialog');
      button.innerHTML = `<span class="photo"><img loading="lazy" src="${picture(d)}" alt=""><span class="plus" aria-hidden="true">+</span></span>
   <span class="dish-line"><strong>${d.name}</strong><b>${money(d.price)}</b></span><span class="ingredients">${d.info}</span>`;
      button.onclick = () => detail(d);
      return button;
    }),
  );
}
const filters = document.querySelectorAll('.filters button');
filters.forEach(
  (btn) =>
    (btn.onclick = () => {
      for (const b of filters) b.setAttribute('aria-pressed', String(b === btn));
      menu(btn.textContent);
      animate(el('dishes'));
    }),
);
function rowForSelection() {
  return {
    id: selected.id,
    big: selected.type === 'Pizzas' && el('configure').elements.size.value === '60',
    extra: el('configure').elements.extra.checked,
    n: qty,
  };
}
function lineTotal(row) {
  return (itemFor(row.id).price + (row.big ? 60 : 0) + (row.extra ? 25 : 0)) * row.n;
}
const same = (a, b) => a.id === b.id && a.big === b.big && a.extra === b.extra;
function quote() {
  const entry = rowForSelection();
  const remaining = 99 - (cart.find((r) => same(entry, r))?.n ?? 0);
  qty = Math.min(remaining, Math.max(qty, 1));
  entry.n = qty;
  el('quantity').textContent = qty;
  el('minus').disabled = qty <= 1;
  el('plus').disabled = qty >= remaining;
  el('add').disabled = !remaining;
  el('add').textContent = remaining
    ? 'Agregar · ' + money(lineTotal(entry))
    : 'Máximo en el pedido';
}
function detail(d) {
  selected = d;
  qty = 1;
  el('configure').reset();
  el('dish-title').textContent = d.name;
  el('info').textContent = d.info;
  el('dish-image').src = picture(d);
  el('dish-image').style.objectPosition = d.id === 'tiramisu' ? '50% 77%' : '50% 50%';
  el('sizes').hidden = d.type !== 'Pizzas';
  el('extra-name').textContent = extraName(d);
  quote();
  el('dish').showModal();
  el('dish').scrollTop = 0;
}
el('minus').onclick = () => {
  qty--;
  quote();
};
el('plus').onclick = () => {
  qty++;
  quote();
};
el('configure').onchange = quote;
el('configure').onsubmit = (e) => {
  e.preventDefault();
  const row = rowForSelection();
  const existing = cart.find((r) => same(row, r));
  if (existing) existing.n += row.n;
  else cart.push(row);
  update();
  el('dish').close();
  const toast = document.querySelector('.toast');
  clearTimeout(toastTimer);
  toast.textContent = selected.name + ' · Añadido a tu pedido';
  toastTimer = setTimeout(() => (toast.textContent = ''), 2100);
};
function renderCart() {
  const items = el('items');
  el('finish').hidden = cart.length === 0;
  items.replaceChildren();
  if (!cart.length) {
    items.innerHTML =
      '<div class="message"><h3>Tu pedido está vacío</h3><p>Elige una pizza, pasta o postre de la carta.</p></div>';
    return;
  }
  for (const row of cart) {
    const d = itemFor(row.id);
    const choices = [
      d.type === 'Pizzas' ? (row.big ? 'Grande' : 'Individual') : '',
      row.extra ? extraName(d) : '',
    ]
      .filter(Boolean)
      .join(' · ');
    const part = document.createElement('div');
    part.className = 'cart-row';
    part.innerHTML = `<img src="${picture(d)}" alt=""><div><strong>${d.name}</strong><small>${choices}</small>
     <div class="step"><button type="button" aria-label="Quitar una unidad de ${d.name}">−</button><output>${row.n}</output>
     <button type="button" aria-label="Añadir una unidad de ${d.name}">+</button></div></div><b>${money(lineTotal(row))}</b>`;
    const [minus, plus] = part.querySelectorAll('button');
    plus.disabled = row.n >= 99;
    const adjust = (delta) => {
      const index = cart.indexOf(row);
      row.n += delta;
      if (!row.n) cart.splice(index, 1);
      update();
      renderCart();
      const controls = items.children[Math.min(index, cart.length - 1)]?.querySelectorAll('button');
      (controls?.[delta > 0 && row.n < 99 ? 1 : 0] ?? el('more')).focus({ preventScroll: true });
    };
    minus.onclick = () => adjust(-1);
    plus.onclick = () => adjust(1);
    items.append(part);
  }
  el('total').textContent = money(cart.reduce((sum, r) => sum + lineTotal(r), 0));
}
el('basket').onclick = () => {
  renderCart();
  el('drawer').showModal();
  el('drawer').scrollTop = 0;
};
el('more').onclick = () => {
  el('drawer').close();
  location.hash = 'carta';
  document.querySelector('.filters [aria-pressed=true]').focus({ preventScroll: true });
};
el('finish').onsubmit = (e) => {
  e.preventDefault();
  if (!cart.length) return;
  const time = el('time').value;
  const total = el('total').textContent;
  cart = [];
  update();
  el('finish').hidden = true;
  el('items').innerHTML =
    `<div class="message" role="status"><h3>Simulación completa</h3><p>Recogida en ${time} · ${total}</p><p>No se ha enviado ningún pedido ni realizado ningún cobro.</p></div>`;
  el('more').focus();
};
menu('Todo');
update();

el('customize').onclick = () => detail(itemFor('margarita'));
