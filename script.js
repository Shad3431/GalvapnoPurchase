function switchTab(id) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('section.view').forEach(s => s.style.display = 'none');
  document.getElementById('tab-' + id).classList.add('active');
  document.getElementById('view-' + id).style.display = 'block';
  window.scrollTo({top:0, behavior:'smooth'});
}
window.addEventListener('load', () => {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js').catch(()=>{});
  }
  switchTab('request');
  preloadSampleQuotes();
});

function addFile(el, listId) {
  const list = document.getElementById(listId);
  const name = el.files?.[0]?.name || 'файл';
  const div = document.createElement('div');
  div.className = 'file-item';
  div.textContent = name;
  list.appendChild(div);
  el.value = '';
}
function demoSubmit(msg) { alert(msg); }

function preloadSampleQuotes() {
  const c = document.getElementById('quotes-container');
  if (!c) return;
  c.innerHTML = '';
  const samples = [
    {
      supplier: 'ТОВ «АвтоПартс Плюс»', edrpou: '40112233', location: 'Київ, Україна',
      price: '1450', currency: 'UAH', eta: '3', origin: 'Польща',
      original: 'Так', warranty: '12 міс.', pay: 'Післяплата 50%, 50% по факту',
      valid: '', contacts: '+380501234567, sales@autoparts.ua'
    },
    {
      supplier: 'ТОВ «МехСервіс»', edrpou: '38900177', location: 'Львів, Україна',
      price: '38', currency: 'USD', eta: '5', origin: 'Туреччина',
      original: 'Аналог', warranty: '6 міс.', pay: '100% передплата',
      valid: '', contacts: '+380671112233, offer@mechservis.ua'
    }
  ];
  for (const s of samples) {
    const el = document.createElement('div');
    el.className = 'col-12 card';
    el.style.borderColor = '#e5e7eb';
    el.innerHTML = `
      <div class="grid">
        <div class="col-6">
          <label>Постачальник — назва</label>
          <input type="text" value="${s.supplier}">
        </div>
        <div class="col-3">
          <label>ЄДРПОУ</label>
          <input type="text" value="${s.edrpou}">
        </div>
        <div class="col-3">
          <label>Місто / Країна</label>
          <input type="text" value="${s.location}">
        </div>
        <div class="col-3">
          <label>Ціна</label>
          <input type="number" value="${s.price}">
        </div>
        <div class="col-3">
          <label>Валюта</label>
          <select>
            <option ${s.currency==='UAH'?'selected':''}>UAH</option>
            <option ${s.currency==='USD'?'selected':''}>USD</option>
            <option ${s.currency==='EUR'?'selected':''}>EUR</option>
          </select>
        </div>
        <div class="col-3">
          <label>Строк поставки (днів)</label>
          <input type="number" value="${s.eta}">
        </div>
        <div class="col-3">
          <label>Країна виробництва</label>
          <input type="text" value="${s.origin}">
        </div>
        <div class="col-3">
          <label>Оригінал?</label>
          <select>
            <option ${s.original==='Так'?'selected':''}>Так</option>
            <option ${s.original!=='Так'?'selected':''}>Аналог</option>
          </select>
        </div>
        <div class="col-3">
          <label>Гарантія</label>
          <input type="text" value="${s.warranty}">
        </div>
        <div class="col-3">
          <label>Оплата</label>
          <input type="text" value="${s.pay}">
        </div>
        <div class="col-3">
          <label>Діє до</label>
          <input type="date" value="${s.valid}">
        </div>
        <div class="col-6">
          <label>Контакти</label>
          <input type="text" value="${s.contacts}">
        </div>
        <div class="col-6">
          <label>Вкладення</label>
          <input type="file" onchange="addFile(this, 'files-'+Math.random().toString(36).slice(2))" />
          <div class="file-list" id="files-dynamic"></div>
        </div>
      </div>
    `;
    c.appendChild(el);
  }
}
