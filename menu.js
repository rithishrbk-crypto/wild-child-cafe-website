const menu = [
  {
    cat: "Bakery & Breakfast",
    note: "Menu highlights only — full pricing and item list coming soon",
    groups: [{ items: [
      {n:"Homemade Sourdough Bread", d:"Baked in-house daily — the item most mentioned in reviews. Often served with hummus.", p:"—"},
      {n:"Sourdough Banana & Chocolate Chip Muffins", d:"A visitor-noted favourite from the bakery case.", p:"—"},
      {n:"Hummus", d:"House-made, served alongside the sourdough.", p:"—"},
    ]}]
  },
  {
    cat: "Mains",
    note: "Menu highlights only — full pricing and item list coming soon",
    groups: [{ items: [
      {n:"Pumpkin Soup", d:"A recurring mention among regulars.", p:"—"},
      {n:"Pizza", d:"Called out specifically in reviews as a favourite.", p:"—", t:"POPULAR"},
      {n:"Gluten-Free Options", d:"Available across the menu — guests specifically note good GF choices.", p:"—", t:"GF"},
    ]}]
  },
  {
    cat: "Desserts",
    note: "Menu highlights only — full pricing and item list coming soon",
    groups: [{ items: [
      {n:"Cheesecake with Peanut Butter Layer", d:"Topped with a white chocolate lime sauce.", p:"—"},
      {n:"Coconut Cheesecake", d:"Also available as a half piece.", p:"—"},
    ]}]
  },
  {
    cat: "Drinks",
    note: "Menu highlights only — full pricing and item list coming soon",
    groups: [{ items: [
      {n:"Espresso", d:"Guests call it some of the best coffee in Tiruvannamalai.", p:"—"},
      {n:"Dragon Fruit Smoothie", d:"A frequently mentioned favourite.", p:"—"},
    ]}]
  },
];

document.addEventListener('DOMContentLoaded', () => {
  const tabsEl = document.getElementById('tabs');
  const panelsEl = document.getElementById('panels');
  if (!tabsEl || !panelsEl) return;

  menu.forEach((section, i) => {
    const btn = document.createElement('button');
    btn.className = 'tab-btn' + (i===0 ? ' active' : '');
    btn.textContent = section.cat;
    btn.dataset.idx = i;
    btn.addEventListener('click', () => showTab(i));
    tabsEl.appendChild(btn);

    const panel = document.createElement('div');
    panel.className = 'menu-panel' + (i===0 ? ' active' : '');
    panel.id = 'panel-' + i;

    section.groups.forEach(group => {
      const catDiv = document.createElement('div');
      catDiv.className = 'menu-category';
      let html = '';
      if(group.title) html += `<h3>${group.title}</h3>`;
      if(section.note && !group.title) html += `<div class="cat-note">${section.note}</div>`;
      html += '<div class="menu-items">';
      group.items.forEach(item => {
        html += `<div class="menu-item">
          <div class="item-name">${item.n}${item.t ? `<span class="tag${item.t.includes('VGN')?' vgn':''}">${item.t}</span>` : ''}</div>
          <div class="item-price">${item.p}</div>
          ${item.d ? `<div class="item-desc">${item.d}</div>` : ''}
        </div>`;
      });
      html += '</div>';
      catDiv.innerHTML = html;
      panel.appendChild(catDiv);
    });

    panelsEl.appendChild(panel);
  });

  function showTab(idx){
    document.querySelectorAll('.tab-btn').forEach((b,i) => b.classList.toggle('active', i===idx));
    document.querySelectorAll('.menu-panel').forEach((p,i) => p.classList.toggle('active', i===idx));
  }
});
