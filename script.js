const weapons = [
  // --- ПИСТОЛЕТЫ ---
  { name: 'Glock-18', category: 'pistol', tagText: 'PISTOL', damage: '28 / 112', ammo: '20 / 120', mags: '6 магазинов', rpm: '400 RPM', image: 'https://static.wikia.nocookie.net/cswikia/images/0/06/CS2_Glock-18_Inventory.png/revision/latest?cb=20230928174842' },
  { name: 'USP-S', category: 'pistol', tagText: 'PISTOL', damage: '35 / 140', ammo: '12 / 24', mags: '2 магазина', rpm: '352 RPM', image: 'https://static.wikia.nocookie.net/cswikia/images/b/bb/CS2_USP-S_Inventory.png/revision/latest/thumbnail/width/360/height/360?cb=20230928174826' },
  { name: 'P250', category: 'pistol', tagText: 'PISTOL', damage: '38 / 151', ammo: '13 / 26', mags: '2 магазина', rpm: '400 RPM', image: 'https://static.wikia.nocookie.net/cswikia/images/3/3b/CS2_P250_Inventory.png/revision/latest?cb=20230928174907' },
  { name: 'Desert Eagle', category: 'pistol', tagText: 'PISTOL', damage: '53 / 210', ammo: '7 / 35', mags: '5 магазинов', rpm: '267 RPM', image: 'https://static.wikia.nocookie.net/cswikia/images/1/1e/CS2_Desert_Eagle_Inventory.png/revision/latest?cb=20230928175016' },
  { name: 'Five-SeveN', category: 'pistol', tagText: 'PISTOL', damage: '32 / 127', ammo: '20 / 100', mags: '5 магазинов', rpm: '400 RPM', image: 'https://static.wikia.nocookie.net/counterstrike/images/d/d9/Fiveseven.png/revision/latest?cb=20150321065945&path-prefix=ru' },
  { name: 'CZ75-Auto', category: 'pistol', tagText: 'PISTOL', damage: '31 / 123', ammo: '12 / 12', mags: '1 магазин', rpm: '600 RPM', image: 'https://static.wikia.nocookie.net/cswikia/images/9/90/CS2_CZ75-Auto_Inventory.png/revision/latest?cb=20230928174946' },
  { name: 'Tec-9', category: 'pistol', tagText: 'PISTOL', damage: '33 / 130', ammo: '18 / 90', mags: '5 магазинов', rpm: '500 RPM', image: 'https://static.wikia.nocookie.net/counterstrike/images/9/93/Tec-9.png/revision/latest?cb=20210221113943&path-prefix=ru' },
  { name: 'Dual Berettas', category: 'pistol', tagText: 'PISTOL', damage: '38 / 151', ammo: '30 / 120', mags: '4 магазина', rpm: '500 RPM', image: 'https://static.wikia.nocookie.net/counterstrike/images/3/3c/2beretts.png/revision/latest?cb=20150626125302&path-prefix=ru' },
  { name: 'R8 Revolver', category: 'pistol', tagText: 'PISTOL', damage: '86 / 344', ammo: '8 / 8', mags: '1 магазин', rpm: '120 RPM', image: 'https://static.wikia.nocookie.net/cswikia/images/9/94/CS2_R8_Revolver_Inventory.png/revision/latest?cb=20230928175031' },

  // --- ВИНТОВКИ И СНАЙПЕРКИ ---
  { name: 'AK-47', category: 'rifle', tagText: 'RIFLE', damage: '36 / 143', ammo: '30 / 90', mags: '3 магазина', rpm: '600 RPM', image: 'https://static.wikia.nocookie.net/cswikia/images/0/0c/CS2_AK-47_Inventory.png/revision/latest/thumbnail/width/360/height/360?cb=20230928175330' },
  { name: 'M4A1-S', category: 'rifle', tagText: 'RIFLE', damage: '38 / 132', ammo: '20 / 80', mags: '4 магазина', rpm: '500 RPM', image: 'https://static.wikia.nocookie.net/counterstrike/images/4/4d/CS2_M4A1-S_Inventory.png/revision/latest?cb=20260108001842&path-prefix=ru' },
  { name: 'M4A4', category: 'rifle', tagText: 'RIFLE', damage: '33 / 131', ammo: '30 / 90', mags: '3 магазина', rpm: '666 RPM', image: 'https://static.wikia.nocookie.net/counterstrike/images/7/77/CS2_M4A4_Inventory.png/revision/latest?cb=20260111185159&path-prefix=ru' },
  { name: 'Galil AR', category: 'rifle', tagText: 'RIFLE', damage: '30 / 120', ammo: '35 / 90', mags: '2.5 магазина', rpm: '666 RPM', image: 'https://static.wikia.nocookie.net/counterstrike/images/0/0a/CS2_Galil_AR_Inventory.png/revision/latest?cb=20260102022539&path-prefix=ru' },
  { name: 'FAMAS', category: 'rifle', tagText: 'RIFLE', damage: '30 / 120', ammo: '25 / 90', mags: '3.6 магазина', rpm: '666 RPM', image: 'https://wp.cskejsaren.se/wp-content/uploads/2026/01/FAMAS.webp' },
  { name: 'SG 553', category: 'rifle', tagText: 'RIFLE', damage: '30 / 120', ammo: '30 / 90', mags: '3 магазина', rpm: '545 RPM', image: 'https://static.wikia.nocookie.net/cswikia/images/c/c1/CS2_SG_553_Inventory.png/revision/latest?cb=20230928175346' },
  { name: 'AUG', category: 'rifle', tagText: 'RIFLE', damage: '28 / 111', ammo: '30 / 90', mags: '3 магазина', rpm: '600 RPM', image: 'https://static.wikia.nocookie.net/cswikia/images/0/0a/CS2_AUG_Inventory.png/revision/latest?cb=20230928175337' },
  { name: 'AWP', category: 'rifle', tagText: 'SNIPER', damage: '115 / 459', ammo: '5 / 30', mags: '6 магазинов', rpm: '41 RPM', image: 'https://static.wikia.nocookie.net/cswikia/images/5/50/CS2_AWP_Inventory.png/revision/latest?cb=20230928175407' },
  { name: 'SSG 08', category: 'rifle', tagText: 'SNIPER', damage: '88 / 352', ammo: '10 / 40', mags: '4 магазина', rpm: '48 RPM', image: 'https://static.wikia.nocookie.net/cswikia/images/4/44/CS2_SSG_08_Inventory.png/revision/latest?cb=20230928175401' },
  { name: 'G3SG1', category: 'rifle', tagText: 'SNIPER', damage: '80 / 319', ammo: '20 / 90', mags: '4.5 магазина', rpm: '240 RPM', image: 'https://static.wikia.nocookie.net/cswikia/images/e/ec/CS2_G3SG1_Inventory.png/revision/latest?cb=20230928175423' },
  { name: 'SCAR-20', category: 'rifle', tagText: 'SNIPER', damage: '80 / 319', ammo: '20 / 90', mags: '4.5 магазина', rpm: '240 RPM', image: 'https://static.wikia.nocookie.net/cswikia/images/2/27/CS2_SCAR-20_Inventory.png/revision/latest?cb=20230928175415' },

  // --- ПИСТОЛЕТЫ-ПУЛЕМЕТЫ ---
  { name: 'MP9', category: 'smg', tagText: 'SMG', damage: '26 / 104', ammo: '30 / 120', mags: '4 магазина', rpm: '857 RPM', image: 'https://static.wikia.nocookie.net/cswikia/images/5/5e/CS2_MP9_Inventory.png/revision/latest?cb=20230928175101' },
  { name: 'MAC-10', category: 'smg', tagText: 'SMG', damage: '29 / 114', ammo: '30 / 100', mags: '3.3 магазина', rpm: '800 RPM', image: 'https://static.wikia.nocookie.net/cswikia/images/f/f0/CS2_MAC-10_Inventory.png/revision/latest?cb=20230928175109' },
  { name: 'MP7', category: 'smg', tagText: 'SMG', damage: '29 / 116', ammo: '30 / 120', mags: '4 магазина', rpm: '750 RPM', image: 'https://s-stats-platform-cdn.op.gg/cs2/images/econ/weapons/base_weapons/weapon_mp7_png.png?image=q_auto:good,f_webp,w_2160&v=1786367717' },
  { name: 'MP5-SD', category: 'smg', tagText: 'SMG', damage: '27 / 108', ammo: '30 / 120', mags: '4 магазина', rpm: '750 RPM', image: 'https://static.wikia.nocookie.net/cswikia/images/f/f8/CS2_MP5-SD_Inventory.png/revision/latest/thumbnail/width/360/height/360?cb=20230928175218' },
  { name: 'UMP-45', category: 'smg', tagText: 'SMG', damage: '35 / 140', ammo: '25 / 100', mags: '4 магазина', rpm: '571 RPM', image: 'https://static.wikia.nocookie.net/cswikia/images/d/db/CS2_UMP-45_Inventory.png/revision/latest?cb=20230928175159' },
  { name: 'P90', category: 'smg', tagText: 'SMG', damage: '26 / 104', ammo: '50 / 100', mags: '2 магазина', rpm: '857 RPM', image: 'https://static.wikia.nocookie.net/cswikia/images/c/ce/CS2_P90_Inventory.png/revision/latest?cb=20230928175210' },
  { name: 'PP-Bizon', category: 'smg', tagText: 'SMG', damage: '27 / 108', ammo: '64 / 128', mags: '2 магазина', rpm: '750 RPM', image: 'https://static.wikia.nocookie.net/cswikia/images/2/2e/CS2_PP-Bizon_Inventory.png/revision/latest?cb=20230928175144' },

  // --- ТЯЖЕЛОЕ ---
  { name: 'Nova', category: 'heavy', tagText: 'HEAVY', damage: '216 (дробь)', ammo: '8 / 32', mags: '4 перезарядки', rpm: '68 RPM', image: 'https://static.wikia.nocookie.net/cswikia/images/b/b0/CS2_Nova_Inventory.png/revision/latest?cb=20230928175457' },
  { name: 'XM1014', category: 'heavy', tagText: 'HEAVY', damage: '120 (дробь)', ammo: '7 / 32', mags: '4.5 перезарядки', rpm: '171 RPM', image: 'https://static.wikia.nocookie.net/cswikia/images/c/ce/CS2_XM1014_Inventory.png/revision/latest?cb=20230928175503' },
  { name: 'MAG-7', category: 'heavy', tagText: 'HEAVY', damage: '240 (дробь)', ammo: '5 / 32', mags: '6.4 магазина', rpm: '71 RPM', image: 'https://static.wikia.nocookie.net/cswikia/images/a/ac/CS2_MAG-7_Inventory.png/revision/latest?cb=20230928175511' },
  { name: 'Sawed-Off', category: 'heavy', tagText: 'HEAVY', damage: '256 (дробь)', ammo: '7 / 32', mags: '4.5 перезарядки', rpm: '71 RPM', image: 'https://static.wikia.nocookie.net/counterstrike/images/2/23/Sawed-off.png/revision/latest/thumbnail/width/360/height/450?cb=20150629104057&path-prefix=ru' },
  { name: 'M249', category: 'heavy', tagText: 'HEAVY', damage: '32 / 127', ammo: '100 / 200', mags: '2 магазина', rpm: '750 RPM', image: 'https://static.wikia.nocookie.net/cswikia/images/7/79/CS2_M249_Inventory.png/revision/latest?cb=20230928175525' },
  { name: 'Negev', category: 'heavy', tagText: 'HEAVY', damage: '35 / 140', ammo: '150 / 300', mags: '2 магазина', rpm: '800 RPM', image: 'https://static.wikia.nocookie.net/cswikia/images/6/61/CS2_Negev_Inventory.png/revision/latest?cb=20230928175535' }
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