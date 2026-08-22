const weapons = [
  // --- ПИСТОЛЕТЫ ---
  { name: 'Glock-18', category: 'pistol', tagText: 'PISTOL', damage: '28 / 112', ammo: '20 / 120', mags: '6 магазинов', rpm: '400 RPM', image: 'img/glock-18.png' },
  { name: 'USP-S', category: 'pistol', tagText: 'PISTOL', damage: '35 / 140', ammo: '12 / 24', mags: '2 магазина', rpm: '352 RPM', image: 'img/usp-s.png' },
  { name: 'P250', category: 'pistol', tagText: 'PISTOL', damage: '38 / 151', ammo: '13 / 26', mags: '2 магазина', rpm: '400 RPM', image: 'img/p250.png' },
  { name: 'Desert Eagle', category: 'pistol', tagText: 'PISTOL', damage: '53 / 210', ammo: '7 / 35', mags: '5 магазинов', rpm: '267 RPM', image: 'img/deagle.png' },
  { name: 'Five-SeveN', category: 'pistol', tagText: 'PISTOL', damage: '32 / 127', ammo: '20 / 100', mags: '5 магазинов', rpm: '400 RPM', image: 'img/fiveseven.png' },
  { name: 'CZ75-Auto', category: 'pistol', tagText: 'PISTOL', damage: '31 / 123', ammo: '12 / 12', mags: '1 магазин', rpm: '600 RPM', image: 'img/cz75auto.png' },
  { name: 'Tec-9', category: 'pistol', tagText: 'PISTOL', damage: '33 / 130', ammo: '18 / 90', mags: '5 магазинов', rpm: '500 RPM', image: 'img/tec-9.png' },
  { name: 'Dual Berettas', category: 'pistol', tagText: 'PISTOL', damage: '38 / 151', ammo: '30 / 120', mags: '4 магазина', rpm: '500 RPM', image: 'img/dualbrettas.png' },
  { name: 'R8 Revolver', category: 'pistol', tagText: 'PISTOL', damage: '86 / 344', ammo: '8 / 8', mags: '1 магазин', rpm: '120 RPM', image: 'img/revolver.png' },

  // --- ВИНТОВКИ И СНАЙПЕРКИ ---
  { name: 'AK-47', category: 'rifle', tagText: 'RIFLE', damage: '36 / 143', ammo: '30 / 90', mags: '3 магазина', rpm: '600 RPM', image: 'img/ak-47.png' },
  { name: 'M4A1-S', category: 'rifle', tagText: 'RIFLE', damage: '38 / 132', ammo: '20 / 80', mags: '4 магазина', rpm: '500 RPM', image: 'img/m4a1-s.png' },
  { name: 'M4A4', category: 'rifle', tagText: 'RIFLE', damage: '33 / 131', ammo: '30 / 90', mags: '3 магазина', rpm: '666 RPM', image: 'img/m4a4.png' },
  { name: 'Galil AR', category: 'rifle', tagText: 'RIFLE', damage: '30 / 120', ammo: '35 / 90', mags: '2.5 магазина', rpm: '666 RPM', image: 'img/galil.png' },
  { name: 'FAMAS', category: 'rifle', tagText: 'RIFLE', damage: '30 / 120', ammo: '25 / 90', mags: '3.6 магазина', rpm: '666 RPM', image: 'img/famas.png' },
  { name: 'SG 553', category: 'rifle', tagText: 'RIFLE', damage: '30 / 120', ammo: '30 / 90', mags: '3 магазина', rpm: '545 RPM', image: 'img/sg-553.png' },
  { name: 'AUG', category: 'rifle', tagText: 'RIFLE', damage: '28 / 111', ammo: '30 / 90', mags: '3 магазина', rpm: '600 RPM', image: 'img/aug.png' },
  { name: 'AWP', category: 'rifle', tagText: 'SNIPER', damage: '115 / 459', ammo: '5 / 30', mags: '6 магазинов', rpm: '41 RPM', image: 'img/awp.png' },
  { name: 'SSG 08', category: 'rifle', tagText: 'SNIPER', damage: '88 / 352', ammo: '10 / 40', mags: '4 магазина', rpm: '48 RPM', image: 'img/ssg-08.png' },
  { name: 'G3SG1', category: 'rifle', tagText: 'SNIPER', damage: '80 / 319', ammo: '20 / 90', mags: '4.5 магазина', rpm: '240 RPM', image: 'img/g3sg1.png' },
  { name: 'SCAR-20', category: 'rifle', tagText: 'SNIPER', damage: '80 / 319', ammo: '20 / 90', mags: '4.5 магазина', rpm: '240 RPM', image: 'img/scar-20.png' },

  // --- ПИСТОЛЕТЫ-ПУЛЕМЕТЫ ---
  { name: 'MP9', category: 'smg', tagText: 'SMG', damage: '26 / 104', ammo: '30 / 120', mags: '4 магазина', rpm: '857 RPM', image: 'img/mp9.png' },
  { name: 'MAC-10', category: 'smg', tagText: 'SMG', damage: '29 / 114', ammo: '30 / 100', mags: '3.3 магазина', rpm: '800 RPM', image: 'img/mac-10.png' },
  { name: 'MP7', category: 'smg', tagText: 'SMG', damage: '29 / 116', ammo: '30 / 120', mags: '4 магазина', rpm: '750 RPM', image: 'img/mp7.png' },
  { name: 'MP5-SD', category: 'smg', tagText: 'SMG', damage: '27 / 108', ammo: '30 / 120', mags: '4 магазина', rpm: '750 RPM', image: 'img/mp5-sd.png' },
  { name: 'UMP-45', category: 'smg', tagText: 'SMG', damage: '35 / 140', ammo: '25 / 100', mags: '4 магазина', rpm: '571 RPM', image: 'img/ump-45.png' },
  { name: 'P90', category: 'smg', tagText: 'SMG', damage: '26 / 104', ammo: '50 / 100', mags: '2 магазина', rpm: '857 RPM', image: 'img/p-90.png' },
  { name: 'PP-Bizon', category: 'smg', tagText: 'SMG', damage: '27 / 108', ammo: '64 / 128', mags: '2 магазина', rpm: '750 RPM', image: 'img/pp-bizon.png' },

  // --- ТЯЖЕЛОЕ ---
  { name: 'Nova', category: 'heavy', tagText: 'HEAVY', damage: '216 (дробь)', ammo: '8 / 32', mags: '4 перезарядки', rpm: '68 RPM', image: 'img/nova.png' },
  { name: 'XM1014', category: 'heavy', tagText: 'HEAVY', damage: '120 (дробь)', ammo: '7 / 32', mags: '4.5 перезарядки', rpm: '171 RPM', image: 'img/xm-104.png' },
  { name: 'MAG-7', category: 'heavy', tagText: 'HEAVY', damage: '240 (дробь)', ammo: '5 / 32', mags: '6.4 магазина', rpm: '71 RPM', image: 'img/mag-7.png' },
  { name: 'Sawed-Off', category: 'heavy', tagText: 'HEAVY', damage: '256 (дробь)', ammo: '7 / 32', mags: '4.5 перезарядки', rpm: '71 RPM', image: 'img/sawed-off.png' },
  { name: 'M249', category: 'heavy', tagText: 'HEAVY', damage: '32 / 127', ammo: '100 / 200', mags: '2 магазина', rpm: '750 RPM', image: 'img/m249.png' },
  { name: 'Negev', category: 'heavy', tagText: 'HEAVY', damage: '35 / 140', ammo: '150 / 300', mags: '2 магазина', rpm: '800 RPM', image: 'img/negev.png' }
];

// Отрисовка карточек
function renderWeapons(listToRender = weapons) {
  const pistolsCol = document.getElementById('pistolsColumn');
  const riflesCol = document.getElementById('riflesColumn');
  const smgsCol = document.getElementById('smgsColumn');
  const heavyCol = document.getElementById('heavyColumn');

  if (pistolsCol) pistolsCol.innerHTML = '';
  if (riflesCol) riflesCol.innerHTML = '';
  if (smgsCol) smgsCol.innerHTML = '';
  if (heavyCol) heavyCol.innerHTML = '';

  listToRender.forEach(weapon => {
    const cardHTML = `
      <div class="card" onclick="openModal('${weapon.name}', '${weapon.damage}', '${weapon.ammo}', '${weapon.mags}', '${weapon.rpm}', '${weapon.image}')">
        <span class="tag ${weapon.category}">${weapon.tagText}</span>
        <div class="card-img">
          <img src="${weapon.image}" alt="${weapon.name}">
        </div>
        <div class="card-info">
          <h3>${weapon.name}</h3>
          <button class="details-btn">Подробнее</button>
        </div>
      </div>
    `;

    if (weapon.category === 'pistol' && pistolsCol) pistolsCol.innerHTML += cardHTML;
    else if (weapon.category === 'rifle' && riflesCol) riflesCol.innerHTML += cardHTML;
    else if (weapon.category === 'smg' && smgsCol) smgsCol.innerHTML += cardHTML;
    else if (weapon.category === 'heavy' && heavyCol) heavyCol.innerHTML += cardHTML;
  });
}

// Фильтрация
function filterWeapons() {
  const searchInput = document.getElementById('searchInput');
  if (!searchInput) return;

  const query = searchInput.value.toLowerCase().trim();

  const filtered = weapons.filter(weapon => 
    weapon.name.toLowerCase().includes(query)
  );

  renderWeapons(filtered);
}

// Открытие модального окна
function openModal(title, damage, ammo, mags, rpm, imageSrc) {
  document.getElementById('modalTitle').innerText = title;
  document.getElementById('modalDamage').innerText = damage;
  document.getElementById('modalAmmo').innerText = ammo;
  document.getElementById('modalMags').innerText = mags;
  document.getElementById('modalRpm').innerText = rpm;
  
  const modalImg = document.getElementById('modalImg');
  if (modalImg) modalImg.src = imageSrc;

  document.getElementById('weaponModal').style.display = 'flex';
}

function closeModal() {
  document.getElementById('weaponModal').style.display = 'none';
}

window.onclick = function(event) {
  const modal = document.getElementById('weaponModal');
  if (event.target === modal) closeModal();
}

renderWeapons();