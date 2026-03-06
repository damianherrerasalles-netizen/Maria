const state = {
  requests: [],
  nextId: 1,
  totalRecoveredValue: 0,
  totalDiscountApplied: 0,
  homesServed: 0,
};

const rates = {
  Cartón: 300,
  Latas: 900,
  Vidrio: 250,
  Plástico: 450,
  Mixto: 400,
};

const pickupForm = document.querySelector('#pickup-form');
const pendingList = document.querySelector('#pending-list');
const acceptedList = document.querySelector('#accepted-list');
const dashboard = document.querySelector('#dashboard');

function pesos(value) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value);
}

function createRequest(data) {
  const estimatedValue = Math.round((rates[data.materialType] || 0) * data.weightKg);

  state.requests.push({
    id: state.nextId++,
    ...data,
    estimatedValue,
    status: 'pending',
    discountApplied: 0,
  });
}

function renderPending() {
  pendingList.innerHTML = '';
  const template = document.querySelector('#pending-item-template');

  const pending = state.requests.filter((request) => request.status === 'pending');
  if (!pending.length) {
    pendingList.innerHTML = '<li>No hay solicitudes pendientes.</li>';
    return;
  }

  pending.forEach((request) => {
    const clone = template.content.cloneNode(true);
    clone.querySelector('.material').textContent = `${request.materialType} (${request.weightKg} kg)`;
    clone.querySelector('.details').textContent = `${request.userName} · ${request.address} · Empresa: ${request.utilityCompany} · Valor estimado: ${pesos(request.estimatedValue)}`;
    clone.querySelector('.accept-btn').addEventListener('click', () => {
      request.status = 'accepted';
      render();
    });
    pendingList.appendChild(clone);
  });
}

function renderAccepted() {
  acceptedList.innerHTML = '';
  const template = document.querySelector('#accepted-item-template');

  const accepted = state.requests.filter((request) => request.status === 'accepted');
  if (!accepted.length) {
    acceptedList.innerHTML = '<li>No hay rutas aceptadas todavía.</li>';
    return;
  }

  accepted.forEach((request) => {
    const clone = template.content.cloneNode(true);
    clone.querySelector('.material').textContent = `${request.materialType} (${request.weightKg} kg)`;
    clone.querySelector('.details').textContent = `Ruta aprobada para ${request.userName}. Empresa destino: ${request.utilityCompany}.`;

    const form = clone.querySelector('.utility-form');
    const recoveredInput = clone.querySelector('.recovered-value');
    const debtInput = clone.querySelector('.solar-debt');

    recoveredInput.value = request.estimatedValue;
    debtInput.value = 800000;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const recovered = Number(recoveredInput.value);
      const debt = Number(debtInput.value);
      const discount = Math.min(recovered, debt);

      request.status = 'settled';
      request.recoveredValue = recovered;
      request.solarDebt = debt;
      request.discountApplied = discount;

      state.totalRecoveredValue += recovered;
      state.totalDiscountApplied += discount;
      state.homesServed += 1;

      render();
    });

    acceptedList.appendChild(clone);
  });
}

function renderDashboard() {
  const pending = state.requests.filter((request) => request.status === 'pending').length;
  const accepted = state.requests.filter((request) => request.status === 'accepted').length;
  const settled = state.requests.filter((request) => request.status === 'settled').length;

  dashboard.innerHTML = `
    <div class="metrics-grid">
      <article class="metric">Solicitudes creadas<strong>${state.requests.length}</strong></article>
      <article class="metric">Pendientes<strong>${pending}</strong></article>
      <article class="metric">En ruta<strong>${accepted}</strong></article>
      <article class="metric">Procesadas por empresa<strong>${settled}</strong></article>
      <article class="metric">Valor recuperado<strong>${pesos(state.totalRecoveredValue)}</strong></article>
      <article class="metric">Descuento aplicado a factura<strong>${pesos(state.totalDiscountApplied)}</strong></article>
      <article class="metric">Hogares apoyando kit solar<strong>${state.homesServed}</strong></article>
    </div>
  `;
}

function render() {
  renderPending();
  renderAccepted();
  renderDashboard();
}

pickupForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const userName = document.querySelector('#userName').value.trim();
  const address = document.querySelector('#address').value.trim();
  const utilityCompany = document.querySelector('#utilityCompany').value;
  const materialType = document.querySelector('#materialType').value;
  const weightKg = Number(document.querySelector('#weightKg').value);

  createRequest({ userName, address, utilityCompany, materialType, weightKg });
  pickupForm.reset();
  render();
});

render();
