
  // 1. Menú inicial
  const menuItems = [
    { name: 'Empanadas de queso', img: 'e1.jpg' },
    { name: 'Empanas de Pollo', img: 'e2.jpg' },
    { name: 'Empanas de Charque', img: 'e4.jpg' }
  ]

  // 2. Mostrar tarjetas
  function showMenu() {
    const container = document.querySelector('.cards');
    container.innerHTML = '';
    menuItems.forEach((item, index) => {
      const card = document.createElement('div');
      card.dataset.index = index;
      card.innerHTML = `<img src="${item.img}" alt="${item.name}">
                        <div class="title">${item.name}</div>`;
      container.appendChild(card);
    });
    updateOrderSelect();
  }

  // 3. Actualizar select de pedido
  function updateOrderSelect() {
    const sel = document.getElementById('select-menu');
    sel.innerHTML = '';
    menuItems.forEach(item => {
      const o = document.createElement('option');
      o.value = item.name;
      o.textContent = item.name;
      sel.appendChild(o);
    });
  }

  // 4. Agregar nuevo plato
  function addEmpanada() {
    const name = document.getElementById('new-item').value.trim();
    const img = document.getElementById('img-url').value.trim();
    if (!name || !img) return alert('Escribe nombre e imagen (URL)');
    menuItems.push({ name, img });
    document.getElementById('new-item').value = '';
    document.getElementById('img-url').value = '';
    showMenu();
  }

  // 5. Reservar mesa
  function reservar(e) {
    e.preventDefault();
    const d = document.getElementById('res-date').value;
    const t = document.getElementById('res-time').value;
    const p = document.getElementById('res-people').value;
    document.getElementById('res-msg').textContent = `Reserva para ${p} personas el ${d} a las ${t}.`;
  }

  // 6. Hacer pedido
  function pedir() {
    const Empanada = document.getElementById('select-menu').value;
    const qty = document.getElementById('order-qty').value;
    document.getElementById('order-msg').textContent = `Has pedido ${qty} x ${Empanada}. ¡Gracias!`;
  }

  // 7. Contacto
  function contactar(e) {
    e.preventDefault();
    const nombre = document.getElementById('contact-name').value;
    document.getElementById('contact-msg').textContent = `Gracias, ${nombre}. Recibimos tu mensaje.`;
    e.target.reset();
  }

  // 8. Inicializar eventos
  function init() {
    showMenu();
    document.getElementById('btn-add').onclick = addEmpanada;
    document.getElementById('btn-order').onclick = pedir;
    document.getElementById('form-reserva').onsubmit = reservar;
    document.getElementById('form-contact').onsubmit = contactar;
  }

  window.onload = init;