const skinsDB = [
    { id: 1, name: "P2000 | Grassland", price: 5 },
    { id: 2, name: "USP-S | Forest Leaves", price: 8 },
    { id: 3, name: "Glock-18 | Groundwater", price: 6 },
    { id: 4, name: "P250 | Boreal Forest", price: 7 },
    { id: 5, name: "Tec-9 | Groundwater", price: 4 },
    { id: 6, name: "Five-SeveN | Orange Peel", price: 9 },
    { id: 7, name: "Dual Berettas | Black Limba", price: 10 },
    { id: 8, name: "Desert Eagle | Night", price: 12 },
    { id: 9, name: "R8 Revolver | Grip", price: 11 },
    { id: 10, name: "CZ75-Auto | Hexane", price: 8 },
    { id: 11, name: "AK-47 | Elite Build", price: 50 },
    { id: 12, name: "M4A4 | Dragon King", price: 65 },
    { id: 13, name: "M4A1-S | Hyper Beast", price: 90 },
    { id: 14, name: "AWP | Phobos", price: 80 },
    { id: 15, name: "Desert Eagle | Oxide Blaze", price: 70 },
    { id: 16, name: "AK-47 | Redline", price: 150 },
    { id: 17, name: "AWP | Asiimov", price: 200 },
    { id: 18, name: "M4A4 | Howl", price: 300000 },
    { id: 19, name: "Desert Eagle | Blaze", price: 25000 },
    { id: 20, name: "Karambit | Fade", price: 50000 },
    { id: 21, name: "Glock-18 | Water Elemental", price: 55 },
    { id: 22, name: "USP-S | Cyrex", price: 60 },
    { id: 23, name: "P250 | Asiimov", price: 45 },
    { id: 24, name: "Glock-18 | Fade", price: 18000 },
    { id: 25, name: "AWP | Dragon Lore", price: 800000 },
    { id: 26, name: "MAC-10 | Carnivore", price: 15 },
    { id: 27, name: "MP9 | Bioleak", price: 18 },
    { id: 28, name: "UMP-45 | Bone Pile", price: 22 },
    { id: 29, name: "PP-Bizon | High Roller", price: 25 },
    { id: 30, name: "MP7 | Mischief", price: 28 },
    { id: 31, name: "P90 | Scorched", price: 30 },
    { id: 32, name: "Nova | Antique", price: 35 },
    { id: 33, name: "XM1014 | Seasons", price: 40 },
    { id: 34, name: "MAG-7 | Counter Terrace", price: 42 },
    { id: 35, name: "Sawed-Off | Yorick", price: 38 },
    { id: 36, name: "M249 | Nebula Crusader", price: 85 },
    { id: 37, name: "Negev | Dazzle", price: 75 },
    { id: 38, name: "SSG 08 | Dragonfire", price: 95 },
    { id: 39, name: "SCAR-20 | Green Marine", price: 45 },
    { id: 40, name: "G3SG1 | Demeter", price: 65 },
    { id: 41, name: "FAMAS | Roll Cage", price: 55 },
    { id: 42, name: "Galil AR | Cerberus", price: 120 },
    { id: 43, name: "SG 553 | Cyrex", price: 110 },
    { id: 44, name: "AUG | Chameleon", price: 130 },
    { id: 45, name: "Bayonet | Crimson Web", price: 24000 },
    { id: 46, name: "M9 Bayonet | Doppler", price: 250000 },
    { id: 47, name: "Butterfly Knife | Fade", price: 350000 },
    { id: 48, name: "Shadow Daggers | Slaughter", price: 1200 },
    { id: 49, name: "Huntsman Knife | Case Hardened", price: 1700 },
    { id: 50, name: "Falchion Knife | Night", price: 1600 },
    { id: 51, name: "Bowie Knife | Safari Mesh", price: 1400 },
    { id: 52, name: "Stiletto Knife | Ultraviolet", price: 1900 },
    { id: 53, name: "Ursus Knife | Blue Gem", price: 12800 },
    { id: 54, name: "Navaja Knife | Forest DDPAT", price: 850 },
    { id: 55, name: "Nomad Knife | Scorched", price: 920 },
    { id: 56, name: "Skeleton Knife | Fade", price: 42000 },
    { id: 57, name: "Survival Knife | Blue Steel", price: 5500 },
    { id: 58, name: "Paracord Knife | Crimson Web", price: 7500 },
    { id: 59, name: "Classic Knife | Slaughter", price: 18000 },
    { id: 60, name: "Gloves | Bloodhound", price: 12000 },
    { id: 61, name: "Gloves | Driver", price: 8000 },
    { id: 62, name: "Gloves | Hand Wraps", price: 9500 },
    { id: 63, name: "Gloves | Moto", price: 7000 },
    { id: 64, name: "Gloves | Specialist", price: 11000 },
    { id: 65, name: "Gloves | Sport", price: 9000 },
    { id: 66, name: "AK-47 | Fire Serpent", price: 48000 },
    { id: 67, name: "M4A4 | Poseidon", price: 22000 },
    { id: 68, name: "AWP | Medusa", price: 65000 },
    { id: 69, name: "Desert Eagle | Hand Cannon", price: 1500 },
    { id: 70, name: "Karambit | Lore", price: 52000 },
    { id: 71, name: "P2000 | Imperial", price: 20 },
    { id: 72, name: "USP-S | Kill Confirmed", price: 300 },
    { id: 73, name: "Glock-18 | Moonrise", price: 25 },
    { id: 74, name: "P250 | Mehndi", price: 35 },
    { id: 75, name: "Tec-9 | Avalanche", price: 28 },
    { id: 76, name: "Five-SeveN | Fairy Tale", price: 40 },
    { id: 77, name: "Dual Berettas | Duelist", price: 45 },
    { id: 78, name: "R8 Revolver | Llama Cannon", price: 50 },
    { id: 79, name: "CZ75-Auto | The Fuschia", price: 38 },
    { id: 80, name: "MAC-10 | Stalker", price: 22 },
    { id: 81, name: "MP9 | Food Chain", price: 65 },
    { id: 82, name: "UMP-45 | Primal Saber", price: 85 },
    { id: 83, name: "PP-Bizon | Judgement", price: 42 },
    { id: 84, name: "MP7 | Bloodsport", price: 180 },
    { id: 85, name: "P90 | Shapewood", price: 55 },
    { id: 86, name: "Nova | Hyper Beast", price: 90 },
    { id: 87, name: "XM1014 | Zombie Offensive", price: 48 },
    { id: 88, name: "MAG-7 | Monster Call", price: 52 },
    { id: 89, name: "Sawed-Off | Wasteland Princess", price: 44 },
    { id: 90, name: "M249 | System Lock", price: 95 },
    { id: 91, name: "Negev | Man-o-war", price: 110 },
    { id: 92, name: "SSG 08 | Big Iron", price: 68 },
    { id: 93, name: "SCAR-20 | Powercore", price: 78 },
    { id: 94, name: "G3SG1 | Flux", price: 82 },
    { id: 95, name: "FAMAS | Mecha Industries", price: 120 },
    { id: 96, name: "Galil AR | Sugar Rush", price: 88 },
    { id: 97, name: "SG 553 | Heavy Metal", price: 92 },
    { id: 98, name: "AUG | Stymphalian", price: 105 },
    { id: 99, name: "Bayonet | Marble Fade", price: 32000 },
    { id: 100, name: "M9 Bayonet | Tiger Tooth", price: 28000 },
    { id: 101, name: "Butterfly Knife | Doppler", price: 92000 },
    { id: 102, name: "Shadow Daggers | Fade", price: 3500 },
    { id: 103, name: "Huntsman Knife | Slaughter", price: 3800 },
    { id: 104, name: "Falchion Knife | Crimson Web", price: 3950 },
    { id: 105, name: "Bowie Knife | Case Hardened", price: 2200 },
    { id: 106, name: "Stiletto Knife | Doppler", price: 20000 },
    { id: 107, name: "Ursus Knife | Ultraviolet", price: 8500 },
    { id: 108, name: "Navaja Knife | Fade", price: 1800 },
    { id: 109, name: "Nomad Knife | Crimson Web", price: 6700 },
    { id: 110, name: "Skeleton Knife | Case Hardened", price: 13800 },
    { id: 111, name: "Survival Knife | Fade", price: 12200 },
    { id: 112, name: "Paracord Knife | Doppler", price: 19000 },
    { id: 113, name: "Classic Knife | Fade", price: 25000 },
    { id: 114, name: "Gloves | Lunar Weave", price: 15000 },
    { id: 115, name: "Gloves | Diamondback", price: 13000 },
    { id: 116, name: "Gloves | Crimson Kimono", price: 22000 },
    { id: 117, name: "Gloves | Emerald Web", price: 18000 },
    { id: 118, name: "Gloves | Foundation", price: 9500 },
    { id: 119, name: "Gloves | Panda", price: 11000 },
    { id: 120, name: "AK-47 | Neon Revolution", price: 850 },
    { id: 121, name: "M4A4 | Neo-Noir", price: 950 },
    { id: 122, name: "AWP | Neo-Noir", price: 1200 },
    { id: 123, name: "Desert Eagle | Printstream", price: 1800 },
    { id: 124, name: "Karambit | Gamma Doppler", price: 5800 },
    { id: 125, name: "P2000 | Ocean Foam", price: 35 },
    { id: 126, name: "USP-S | Cortex", price: 85 },
    { id: 127, name: "Glock-18 | Synth Leaf", price: 42 },
    { id: 128, name: "P250 | Vino Primo", price: 55 },
    { id: 129, name: "Tec-9 | Blast From", price: 48 },
    { id: 130, name: "Five-SeveN | Hyper Beast", price: 120 },
    { id: 131, name: "Dual Berettas | Cobra Strike", price: 95 },
    { id: 132, name: "R8 Revolver | Crazy 8", price: 65 },
    { id: 133, name: "CZ75-Auto | Xiangliu", price: 150 },
    { id: 134, name: "MAC-10 | Copper Borre", price: 28 },
    { id: 135, name: "MP9 | Mount Fuji", price: 75 },
    { id: 136, name: "UMP-45 | Moonrise", price: 68 },
    { id: 137, name: "PP-Bizon | Embargo", price: 52 },
    { id: 138, name: "MP7 | Nemesis", price: 140 },
    { id: 139, name: "P90 | Vent Rush", price: 45 },
    { id: 140, name: "Nova | Gila", price: 58 },
    { id: 141, name: "XM1014 | Red Python", price: 62 },
    { id: 142, name: "MAG-7 | BI83 Spectrum", price: 72 },
    { id: 143, name: "Sawed-Off | Kiss♥Love", price: 48 },
    { id: 144, name: "M249 | O.S.I.P.R.", price: 110 },
    { id: 145, name: "Negev | Ultralight", price: 88 },
    { id: 146, name: "SSG 08 | Mainframe", price: 95 },
    { id: 147, name: "SCAR-20 | Bloodsport", price: 130 },
    { id: 148, name: "G3SG1 | High Seas", price: 78 },
    { id: 149, name: "FAMAS | ZX Spectron", price: 65 },
    { id: 150, name: "Galil AR | Connexion", price: 82 },
    { id: 151, name: "SG 553 | Integrale", price: 105 },
    { id: 152, name: "AUG | Midnight Lily", price: 92 },
    { id: 153, name: "Bayonet | Autotronic", price: 28000 },
    { id: 154, name: "M9 Bayonet | Lore", price: 35000 },
    { id: 155, name: "Butterfly Knife | Marble Fade", price: 148000 },
    { id: 156, name: "Shadow Daggers | Doppler", price: 3200 },
    { id: 157, name: "Huntsman Knife | Fade", price: 4200 },
    { id: 158, name: "Falchion Knife | Slaughter", price: 8500 },
    { id: 159, name: "Bowie Knife | Doppler", price: 15000 },
    { id: 160, name: "Stiletto Knife | Marble Fade", price: 25000 },
    { id: 161, name: "Ursus Knife | Doppler", price: 12000 },
    { id: 162, name: "Navaja Knife | Case Hardened", price: 950 },
    { id: 163, name: "Nomad Knife | Fade", price: 18000 },
    { id: 164, name: "Skeleton Knife | Slaughter", price: 32000 },
    { id: 165, name: "Survival Knife | Case Hardened", price: 15000 },
    { id: 166, name: "Paracord Knife | Fade", price: 20000 },
    { id: 167, name: "Classic Knife | Crimson Web", price: 12000 },
    { id: 168, name: "Gloves | Overprint", price: 16000 },
    { id: 169, name: "Gloves | Duct Tape", price: 7500 },
    { id: 170, name: "Gloves | Arboreal", price: 11000 },
    { id: 171, name: "Gloves | Desert Shamagh", price: 9500 },
    { id: 172, name: "Gloves | King Snake", price: 28000 },
    { id: 173, name: "Gloves | Imperial Plaid", price: 13000 },
    { id: 174, name: "AK-47 | Legion of Anubis", price: 3200 },
    { id: 175, name: "M4A4 | Temukau", price: 2800 },
    { id: 176, name: "AWP | Desert Hydra", price: 72000 },
    { id: 177, name: "Desert Eagle | Ocean Drive", price: 2200 },
    { id: 178, name: "Karambit | Black Laminate", price: 38000 },
    { id: 179, name: "P2000 | Lifted Spirits", price: 42 },
    { id: 180, name: "USP-S | Whiteout", price: 4500 },
    { id: 181, name: "Glock-18 | Royal Legion", price: 35 },
    { id: 182, name: "P250 | Iron Clad", price: 48 },
    { id: 183, name: "Tec-9 | Rebel", price: 32 },
    { id: 184, name: "Five-SeveN | Angry Mob", price: 68 },
    { id: 185, name: "Dual Berettas | Twin Turbo", price: 55 },
    { id: 186, name: "R8 Revolver | Phoenix Marker", price: 72 },
    { id: 187, name: "CZ75-Auto | Polymer", price: 28 },
    { id: 188, name: "MAC-10 | Allure", price: 38 },
    { id: 189, name: "MP9 | Hydra", price: 95 },
    { id: 190, name: "UMP-45 | Momentum", price: 62 },
    { id: 191, name: "PP-Bizon | Rust Coat", price: 25 },
    { id: 192, name: "MP7 | Abyssal Apparition", price: 180 },
    { id: 193, name: "P90 | Run and Hide", price: 52 },
    { id: 194, name: "Nova | Exo", price: 45 },
    { id: 195, name: "XM1014 | Zombie", price: 38 },
    { id: 196, name: "MAG-7 | Core Breach", price: 68 },
    { id: 197, name: "Sawed-Off | Spirit Board", price: 42 },
    { id: 198, name: "M249 | Deep Relief", price: 88 },
    { id: 199, name: "Negev | Drop Me", price: 72 },
    { id: 200, name: "SSG 08 | Turbo Peek", price: 58 },
    { id: 201, name: "SCAR-20 | Enforcer", price: 82 },
    { id: 202, name: "G3SG1 | Keeping Tabs", price: 65 },
    { id: 203, name: "FAMAS | Decommissioned", price: 48 },
    { id: 204, name: "Galil AR | Destroyer", price: 95 },
    { id: 205, name: "SG 553 | Darkwing", price: 110 },
    { id: 206, name: "AUG | Carved Jade", price: 125 },
    { id: 207, name: "Bayonet | Freehand", price: 18500 },
    { id: 208, name: "M9 Bayonet | Bright Water", price: 18000 },
    { id: 209, name: "Butterfly Knife | Night", price: 122000 },
    { id: 210, name: "Shadow Daggers | Marble Fade", price: 3500 },
    { id: 211, name: "Huntsman Knife | Blue Steel", price: 3200 },
    { id: 212, name: "Falchion Knife | Night", price: 5500 },
    { id: 213, name: "Bowie Knife | Forest DDPAT", price: 3800 },
    { id: 214, name: "Stiletto Knife | Rust Coat", price: 6500 },
    { id: 215, name: "Ursus Knife | Damascus Steel", price: 9500 },
    { id: 216, name: "Navaja Knife | Stained", price: 680 },
    { id: 217, name: "Nomad Knife | Night Stripe", price: 4200 },
    { id: 218, name: "Skeleton Knife | Night", price: 18000 },
    { id: 219, name: "Survival Knife | Blue Steel", price: 8500 },
    { id: 220, name: "Paracord Knife | Forest DDPAT", price: 4800 },
    { id: 221, name: "Classic Knife | Stained", price: 6500 },
    { id: 222, name: "Gloves | Cobalt Skulls", price: 22000 },
    { id: 223, name: "Gloves | Snow Leopard", price: 18000 },
    { id: 224, name: "Gloves | Nocts", price: 9500 },
    { id: 225, name: "Gloves | Scarlet Shamagh", price: 12000 },
    { id: 226, name: "Gloves | Rezan the Red", price: 28000 },
    { id: 227, name: "Gloves | Queen Jaguar", price: 32000 },
    { id: 228, name: "AK-47 | Gold Arabesque", price: 150000 },
    { id: 229, name: "M4A4 | The Emperor", price: 8500 },
    { id: 230, name: "AWP | Gungnir", price: 1200000 },
    { id: 231, name: "Desert Eagle | The Bronze", price: 3500 },
    { id: 232, name: "Karambit | Emerald", price: 298000 },
    { id: 233, name: "P2000 | Silver", price: 15 },
    { id: 234, name: "USP-S | Orion", price: 60 },
    { id: 235, name: "Glock-18 | Bunsen Burner", price: 85 },
    { id: 236, name: "P250 | Sand Dune", price: 3 },
    { id: 237, name: "Tec-9 | Sandstorm", price: 8 },
    { id: 238, name: "Five-SeveN | Contractor", price: 12 },
    { id: 239, name: "Dual Berettas | Panther", price: 18 },
    { id: 240, name: "R8 Revolver | Bone Forged", price: 22 },
    { id: 241, name: "CZ75-Auto | Silver", price: 10 },
    { id: 242, name: "MAC-10 | Silver", price: 8 },
    { id: 243, name: "MP9 | Sand Dashed", price: 6 },
    { id: 244, name: "UMP-45 | Urban DDPAT", price: 15 },
    { id: 245, name: "PP-Bizon | Sand Dashed", price: 5 },
    { id: 246, name: "MP7 | Army Recon", price: 25 },
    { id: 247, name: "P90 | Desert Warfare", price: 20 },
    { id: 248, name: "Nova | Sand Dune", price: 4 },
    { id: 249, name: "XM1014 | Urban Perforated", price: 8 },
    { id: 250, name: "MAG-7 | Storm", price: 12 },
    { id: 232, name: "Karambit | Butterfly Knife", price: 4980000 },
    { id: 232, name: "Karambit | M9 Bayonet", price: 182000 },
];

// State management
const state = {
    balance: 1000,
    withdrawalBalance: 0,
    totalSpent: 0,
    inventory: [],
    withdrawalSkins: [],
    selectedUpgradeSkins: [],
    selectedContractSkins: [],
    currentChance: 75,
    selectedUpgradeSkin: null,
    nextSkinId: 1,
    playerName: 'Игрок',
    totalCasesOpened: 0,
    achievements: {
        // Прогресс достижений
        casesOpened: 0,
        upgradesMade: 0,
        contractsMade: 0,
        skinsWithdrawn: 0,
        // Полученные достижения
        completed: {},
        claimed: {}
    },
    withdrawalHistory: [], // Массив выведенных скинов {skinId, count}
    totalWithdrawn: 0
};

// Система достижений
const achievements = [
    {
        id: 'beginner',
        name: 'Начало',
        description: 'Открыть 1 кейс',
        icon: '🎯',
        target: 1,
        reward: 50,
        type: 'casesOpened'
    },
    {
        id: 'russian_roulette',
        name: 'Русская рулетка',
        description: 'Сделать 5 апгрейдов',
        icon: '🎰',
        target: 5,
        reward: 150,
        type: 'upgradesMade'
    },
    {
        id: 'back_in_action',
        name: 'Вновь в строю',
        description: 'Сделать 1 контракт',
        icon: '📄',
        target: 1,
        reward: 100,
        type: 'contractsMade'
    },
    {
        id: 'pandora_box',
        name: 'Ящик Пандоры',
        description: 'Открыть 25 кейсов',
        icon: '📦',
        target: 25,
        reward: 500,
        type: 'casesOpened'
    },
    {
        id: 'time_to_stop',
        name: 'Время остановиться?',
        description: 'Вывести 1 скин',
        icon: '💸',
        target: 1,
        reward: 50,
        type: 'skinsWithdrawn'
    },
    {
        id: 'spin_addict',
        name: 'Байт на прокрутку',
        description: 'Сделать 30 апгрейдов',
        icon: '⚡',
        target: 30,
        reward: 250,
        type: 'upgradesMade'
    },
    {
        id: 'seasoned_warrior',
        name: 'Бывалый вояка',
        description: 'Сделать 10 контрактов',
        icon: '🛡️',
        target: 10,
        reward: 500,
        type: 'contractsMade'
    },
    {
        id: 'black_box',
        name: 'Чёрный ящик',
        description: 'Открыть 100 кейсов',
        icon: '🎁',
        target: 100,
        reward: 1000,
        type: 'casesOpened'
    },
    {
        id: 'jackpot',
        name: 'Джекпот',
        description: 'Сделать 100 апгрейдов',
        icon: '💰',
        target: 100,
        reward: 2500,
        type: 'upgradesMade'
    },
    {
        id: 'veteran',
        name: 'Ветеран',
        description: 'Сделать 100 контрактов',
        icon: '🎖️',
        target: 100,
        reward: 5000,
        type: 'contractsMade'
    },
    {
        id: 'magnate',
        name: 'Магнат',
        description: 'Вывести 100 скинов',
        icon: '👑',
        target: 100,
        reward: 10000,
        type: 'skinsWithdrawn'
    },
    {
        id: 'true_gambler',
        name: 'Настоящий лудоман',
        description: 'Открыть 500 кейсов',
        icon: '🎲',
        target: 500,
        reward: 50000,
        type: 'casesOpened'
    }
];

// Функции для работы с достижениями
function updateAchievementProgress(type, amount = 1) {
    if (state.achievements[type] !== undefined) {
        state.achievements[type] += amount;
        checkAchievements();
        saveToStorage();
        render();
    }
}

function checkAchievements() {
    achievements.forEach(achievement => {
        const progress = state.achievements[achievement.type];
        const isCompleted = progress >= achievement.target;
        const wasCompleted = state.achievements.completed[achievement.id];
        
        if (isCompleted && !wasCompleted) {
            state.achievements.completed[achievement.id] = true;
            showNotification(`🎉 Достижение получено: ${achievement.name}!`, 'success');
        }
    });
}

function claimAchievementReward(achievementId) {
    const achievement = achievements.find(a => a.id === achievementId);
    if (achievement && state.achievements.completed[achievementId] && !state.achievements.claimed[achievementId]) {
        state.balance += achievement.reward;
        state.achievements.claimed[achievementId] = true;
        saveToStorage();
        render();
        showNotification(`🎁 Награда получена: ${achievement.reward}$ за "${achievement.name}"`, 'success');
    }
}

function renderAchievements() {
    const container = document.getElementById('achievementsList');
    if (!container) {
        console.log('❌ achievementsList container not found!');
        return;
    }
    
    console.log('✅ Container found, achievements count:', achievements.length);
    console.log('📊 Current state:', state.achievements);
    
    let completedCount = 0;
    let totalRewards = 0;
    let availableRewards = 0;
    
    const achievementsHTML = achievements.map(achievement => {
        const progress = state.achievements[achievement.type] || 0;
        const isCompleted = state.achievements.completed && state.achievements.completed[achievement.id];
        const isClaimed = state.achievements.claimed && state.achievements.claimed[achievement.id];
        const progressPercent = Math.min((progress / achievement.target) * 100, 100);
        
        if (isCompleted) completedCount++;
        if (isCompleted && !isClaimed) availableRewards += achievement.reward;
        if (isClaimed) totalRewards += achievement.reward;
        
        return `
            <div class="achievement-card ${isCompleted ? 'completed' : ''}">
                <div class="achievement-icon">
                    ${achievement.icon}
                </div>
                <div class="achievement-info">
                    <div class="achievement-name">${achievement.name}</div>
                    <div class="achievement-description">${achievement.description}</div>
                    <div class="achievement-progress">
                        <span>${progress}/${achievement.target}</span>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${progressPercent}%"></div>
                        </div>
                        <div class="achievement-reward">${achievement.reward}$</div>
                    </div>
                </div>
                <div>
                    ${isCompleted ? (
                        isClaimed ? 
                            '<div class="achievement-completed">✅ Получено</div>' :
                            `<button class="claim-btn" onclick="claimAchievementReward('${achievement.id}')">
                                Забрать
                            </button>`
                    ) : (
                        '<div style="color: #94a3b8; font-size: 0.8rem;">В процессе</div>'
                    )}
                </div>
            </div>
        `;
    }).join('');
    
    container.innerHTML = achievementsHTML;
    
    // Обновляем статистику
    const completedEl = document.getElementById('completedAchievements');
    const totalRewardsEl = document.getElementById('totalRewards');
    const availableRewardsEl = document.getElementById('availableRewards');
    
    if (completedEl) completedEl.textContent = completedCount;
    if (totalRewardsEl) totalRewardsEl.textContent = totalRewards + '$';
    if (availableRewardsEl) availableRewardsEl.textContent = availableRewards + '$';
}

// Case system
const caseContents = {
    basic: {
        name: "Базовый Кейс",
        price: 100,
        getSkins: function() {
            const cheapSkins = skinsDB.filter(skin => skin.price <= 110);
            const expensiveSkins = skinsDB.filter(skin => skin.price > 110 && skin.price <= 230);
            
            if (Math.random() < 0.9) {
                return {...cheapSkins[Math.floor(Math.random() * cheapSkins.length)]};
            } else {
                return {...expensiveSkins[Math.floor(Math.random() * expensiveSkins.length)]};
            }
        },
        color: "#10b981",
        dropElement: "basic-drop"
    },
    premium: {
        name: "Премиум Кейс",
        price: 500,
        getSkins: function() {
            const mediumSkins = skinsDB.filter(skin => skin.price > 75 && skin.price <= 1000);
            const expensiveSkins = skinsDB.filter(skin => skin.price > 1000 && skin.price <= 1300);
            
            if (Math.random() < 0.85) {
                return {...mediumSkins[Math.floor(Math.random() * mediumSkins.length)]};
            } else {
                return {...expensiveSkins[Math.floor(Math.random() * expensiveSkins.length)]};
            }
        },
        color: "#6366f1",
        dropElement: "premium-drop"
    },
    elite: {
        name: "Элитный Кейс",
        price: 4500,
        getSkins: function() {
            const expensiveSkins = skinsDB.filter(skin => skin.price > 700 && skin.price <= 5000);
            const ultraSkins = skinsDB.filter(skin => skin.price > 5000 && skin.price < 10000);
            
            if (Math.random() < 0.7) {
                return {...expensiveSkins[Math.floor(Math.random() * expensiveSkins.length)]};
            } else {
                return {...ultraSkins[Math.floor(Math.random() * ultraSkins.length)]};
            }
        },
        color: "#f59e0b",
        dropElement: "elite-drop"
    }
};

// Utility functions
function getWeaponType(skinName) {
    const weapons = ['AK-47', 'M4A4', 'M4A1-S', 'AWP', 'Desert Eagle', 'Glock-18', 'USP-S', 'P250'];
    for (const weapon of weapons) {
        if (skinName.includes(weapon)) return weapon;
    }
    return 'Weapon';
}

function createInventorySkin(skinData) {
    return {
        ...skinData,
        inventoryId: state.nextSkinId++
    };
}

function getMultiplierForChance(chance) {
    const multipliers = {
        75: 1.2, 50: 1.5, 35: 2, 20: 2.5, 
        15: 3, 10: 4, 5: 6, 1: 10
    };
    return multipliers[chance] || 1.5;
}

// Storage management
function saveToStorage() {
    const data = {
        ...state,
        selectedUpgradeSkins: [],
        selectedContractSkins: [],
        selectedUpgradeSkin: null
    };
    localStorage.setItem('cs2SkinTrader', JSON.stringify(data));
}

function loadFromStorage() {
    const saved = localStorage.getItem('cs2SkinTrader');
    if (saved) {
        const data = JSON.parse(saved);
        Object.assign(state, data);
    }
}

// Core functionality
function switchTab(tabName) {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`.nav-btn[data-tab="${tabName}"]`).classList.add('active');
    
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(tabName).classList.add('active');
    
    render();
}

function earnMoney() {
    state.balance += 1;
    saveToStorage();
    render();
    showEarnAnimation();
}

function showEarnAnimation() {
    const btn = document.getElementById('earnBtn');
    btn.style.transform = 'scale(1.1)';
    setTimeout(() => {
        btn.style.transform = 'scale(1)';
    }, 200);
}

function updatePlayerName() {
    const input = document.getElementById('playerName');
    const sidebarName = document.getElementById('sidebarPlayerName');
    
    if (input.value.trim()) {
        state.playerName = input.value.trim();
        sidebarName.textContent = state.playerName;
        saveToStorage();
    }
}

// Inventory management
function renderInventory() {
    const container = document.getElementById('inventoryList');
    const countElement = document.getElementById('inventoryCount');
    
    countElement.textContent = state.inventory.length;
    
    if (state.inventory.length === 0) {
        container.innerHTML = '<div class="empty-inventory">🎒 Инвентарь пуст</div>';
        return;
    }
    
    container.innerHTML = state.inventory.map(skin => `
        <div class="skin-card glow-on-hover" data-inventory-id="${skin.inventoryId}">
            <div class="skin-image" data-weapon="${getWeaponType(skin.name)}">
                ${getWeaponType(skin.name).substring(0, 2)}
            </div>
            <div class="skin-name">${skin.name}</div>
            <div class="skin-price">${skin.price}$</div>
            <button class="sell-btn" onclick="sellSkin(${skin.inventoryId})" title="Продать">
                <i class="fas fa-dollar-sign"></i>
            </button>
            <button class="withdraw-btn" onclick="withdrawSkin(${skin.inventoryId})" title="На вывод">
                <i class="fas fa-arrow-up"></i>
            </button>
        </div>
    `).join('');
}

function sellSkin(inventoryId) {
    const skinIndex = state.inventory.findIndex(s => s.inventoryId === inventoryId);
    if (skinIndex !== -1) {
        const skin = state.inventory[skinIndex];
        if (confirm(`Продать "${skin.name}" за ${skin.price}$?`)) {
            state.balance += skin.price;
            state.inventory.splice(skinIndex, 1);
            
            state.selectedUpgradeSkins = state.selectedUpgradeSkins.filter(id => id !== inventoryId);
            state.selectedContractSkins = state.selectedContractSkins.filter(id => id !== inventoryId);
            
            saveToStorage();
            render();
            showNotification(`Продан ${skin.name} за ${skin.price}$`, 'success');
        }
    }
}

// Функции для работы с выводом
function updateWithdrawalHistory(skinId) {
    const existing = state.withdrawalHistory.find(item => item.skinId === skinId);
    if (existing) {
        existing.count++;
    } else {
        state.withdrawalHistory.push({ skinId, count: 1 });
    }
    state.totalWithdrawn += skinsDB.find(skin => skin.id === skinId)?.price || 0;
    saveToStorage();
}

// Обновляем функцию withdrawSkin
function withdrawSkin(inventoryId) {
    const skinIndex = state.inventory.findIndex(s => s.inventoryId === inventoryId);
    if (skinIndex !== -1) {
        const skin = state.inventory[skinIndex];
        state.withdrawalBalance += skin.price;
        state.withdrawalSkins.push(skin);
        state.inventory.splice(skinIndex, 1);
        
        // ОБНОВЛЯЕМ ИСТОРИЮ ВЫВОДА
        updateWithdrawalHistory(skin.id);
        updateAchievementProgress('skinsWithdrawn');
        
        saveToStorage();
        render();
        showNotification(`${skin.name} добавлен на вывод`, 'info');
    }
}

// Функция рендера вкладки вывода
function renderWithdrawal() {
    const container = document.getElementById('skinCategories');
    if (!container) return;

    // Группируем скины по оружию
    const categories = {};
    skinsDB.forEach(skin => {
        const weaponType = getWeaponType(skin.name);
        if (!categories[weaponType]) {
            categories[weaponType] = [];
        }
        categories[weaponType].push(skin);
    });

    let totalWithdrawn = 0;
    let uniqueSkins = 0;
    let totalWithdrawals = 0;

    const categoriesHTML = Object.entries(categories).map(([category, skins]) => {
        const categorySkins = skins.map(skin => {
            const withdrawalData = state.withdrawalHistory.find(item => item.skinId === skin.id);
            const isWithdrawn = !!withdrawalData;
            const count = withdrawalData?.count || 0;

            if (isWithdrawn) {
                uniqueSkins++;
                totalWithdrawals += count;
                totalWithdrawn += skin.price * count;
            }

            return `
                <div class="withdrawal-skin-card ${isWithdrawn ? 'withdrawn' : ''}">
                    ${isWithdrawn ? `<div class="withdrawal-count">${count}</div>` : ''}
                    <div class="skin-rarity">${getRarity(skin.price)}</div>
                    <div class="skin-image" data-weapon="${getWeaponType(skin.name)}">
                        ${getWeaponType(skin.name).substring(0, 2)}
                    </div>
                    <div class="skin-name">${skin.name}</div>
                    <div class="skin-price">${skin.price}$</div>
                    <div class="skin-status" style="font-size: 0.8rem; color: #94a3b8; margin-top: 5px;">
                        ${isWithdrawn ? `Выведен ${count} раз` : 'Никогда не выводился'}
                    </div>
                </div>
            `;
        }).join('');

        const withdrawnCount = skins.filter(skin => 
            state.withdrawalHistory.find(item => item.skinId === skin.id)
        ).length;

        return `
            <div class="category-section">
                <div class="category-header">
                    <div class="category-title">${category}</div>
                    <div class="category-count">${withdrawnCount}/${skins.length}</div>
                </div>
                <div class="withdrawal-grid">
                    ${categorySkins}
                </div>
            </div>
        `;
    }).join('');

    container.innerHTML = categoriesHTML;

    // Обновляем статистику
    document.getElementById('totalWithdrawn').textContent = totalWithdrawn + '$';
    document.getElementById('uniqueSkins').textContent = uniqueSkins;
    document.getElementById('totalWithdrawals').textContent = totalWithdrawals;
}

// Функция определения редкости
function getRarity(price) {
    if (price >= 10000) return 'LEGEND';
    if (price >= 1000) return 'EPIC';
    if (price >= 100) return 'RARE';
    if (price >= 10) return 'UNCOMMON';
    return 'COMMON';
}

function withdrawFunds() {
    if (state.withdrawalBalance > 0) {
        // Очищаем скины на выводе
        state.withdrawalSkins = [];
        state.withdrawalBalance = 0;
        saveToStorage();
        render();
        showNotification('Средства успешно выведены!', 'success');
    }
}

// Case system
function initDropMenus() {
    Object.values(caseContents).forEach(caseData => {
        renderDropMenu(caseData);
    });
    
    document.querySelectorAll('.drop-toggle').forEach(toggle => {
        toggle.addEventListener('click', function() {
            const dropMenu = this.closest('.case-card').querySelector('.drop-menu');
            const isActive = dropMenu.classList.contains('active');
            
            document.querySelectorAll('.drop-menu').forEach(menu => menu.classList.remove('active'));
            document.querySelectorAll('.drop-toggle').forEach(btn => btn.classList.remove('active'));
            
            if (!isActive) {
                dropMenu.classList.add('active');
                this.classList.add('active');
            }
        });
    });
}

function renderDropMenu(caseData) {
    const dropList = document.getElementById(caseData.dropElement);
    if (!dropList) return;
    
    let exampleSkins = [];
    switch(caseData.name) {
        case "Базовый Кейс":
            exampleSkins = skinsDB.filter(skin => skin.price <= 200).slice(0, 8);
            break;
        case "Премиум Кейс":
            exampleSkins = skinsDB.filter(skin => skin.price > 200 && skin.price <= 2000).slice(0, 8);
            break;
        case "Элитный Кейс":
            exampleSkins = skinsDB.filter(skin => skin.price > 1000).slice(0, 8);
            break;
    }
    
    exampleSkins.sort((a, b) => a.price - b.price);
    
    dropList.innerHTML = exampleSkins.map(skin => `
        <div class="drop-skin ${skin.price > 1000 ? 'rare-skin' : ''}">
            <span class="drop-skin-name">${skin.name}</span>
            <span class="drop-skin-price">${skin.price}$</span>
        </div>
    `).join('');
}

function showCaseResult(skin, caseData) {
    // Создаем модальное окно
    const modal = document.createElement('div');
    modal.id = 'caseResultModal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        backdrop-filter: blur(10px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;

    modal.innerHTML = `
        <div style="
            background: linear-gradient(135deg, var(--dark-2), var(--dark-3));
            border: 2px solid ${caseData.color};
            border-radius: 20px;
            padding: 30px;
            max-width: 400px;
            width: 90%;
            text-align: center;
            box-shadow: 0 0 50px ${caseData.color}80;
            animation: scaleIn 0.4s ease;
        ">
            <h2 style="color: ${caseData.color}; margin-bottom: 20px; font-size: 2rem;">
                🎉 ПОЗДРАВЛЯЕМ!
            </h2>
            
            <div style="
                background: var(--glass);
                border-radius: 15px;
                padding: 25px;
                margin: 20px 0;
                border: 1px solid ${caseData.color}50;
            ">
                <div style="
                    width: 100px;
                    height: 75px;
                    background: linear-gradient(135deg, ${caseData.color}, var(--dark-3));
                    border-radius: 10px;
                    margin: 0 auto 15px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 1.2rem;
                    color: white;
                    font-weight: bold;
                    border: 2px solid ${caseData.color};
                ">
                    ${getWeaponType(skin.name).substring(0, 2)}
                </div>
                
                <div style="font-size: 1.3rem; font-weight: bold; color: white; margin-bottom: 8px;">
                    ${skin.name}
                </div>
                
                <div style="color: var(--success); font-size: 1.5rem; font-weight: bold;">
                    ${skin.price}$
                </div>
            </div>
            
            <p style="color: var(--light); opacity: 0.8; margin-bottom: 25px;">
                Вы открыли <strong>${caseData.name}</strong>
            </p>
            
            <button onclick="document.getElementById('caseResultModal').remove()" style="
                background: linear-gradient(135deg, ${caseData.color}, ${caseData.color}dd);
                border: none;
                border-radius: 12px;
                padding: 15px 30px;
                color: white;
                font-size: 1.1rem;
                font-weight: bold;
                cursor: pointer;
                width: 100%;
                transition: all 0.3s ease;
            " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
                ЗАБРАТЬ СКИН!
            </button>
        </div>
    `;

    document.body.appendChild(modal);

    // Авто-закрытие через 6 секунд
    setTimeout(() => {
        const modalElement = document.getElementById('caseResultModal');
        if (modalElement) {
            modalElement.remove();
        }
    }, 6000);
}

function renderPossibleSkins() {
    const container = document.getElementById('possibleSkins');
    const infoElement = document.getElementById('possibleSkinsInfo');
    
    // ФИКС: проверяем что possibleSkins существует и является массивом
    if (!window.possibleSkins || !Array.isArray(window.possibleSkins) || window.possibleSkins.length === 0) {
        container.innerHTML = '<div class="empty-inventory">Выберите скины для апгрейда</div>';
        infoElement.textContent = 'Выберите скины для апгрейда';
        return;
    }
    
    const totalValue = state.selectedUpgradeSkins.reduce((sum, inventoryId) => {
        const skin = state.inventory.find(s => s.inventoryId === inventoryId);
        return sum + (skin ? skin.price : 0);
    }, 0);
    
    const multiplier = getMultiplierForChance(state.currentChance);
    const minPrice = Math.round(totalValue * multiplier * 0.8);
    const maxPrice = Math.round(totalValue * multiplier * 1.2);
    
    infoElement.textContent = state.selectedUpgradeSkin 
        ? `Выбран: ${state.selectedUpgradeSkin.name} (${state.selectedUpgradeSkin.price}$)`
        : `Скины стоимостью ${minPrice}$-${maxPrice}$`;
    
    // ФИКС: проверяем что массив не пустой перед сортировкой
    const sortedSkins = window.possibleSkins.length > 0 
        ? [...window.possibleSkins].sort((a, b) => a.price - b.price)
        : [];
    
    container.innerHTML = sortedSkins.map(skin => {
        const isSelected = state.selectedUpgradeSkin && state.selectedUpgradeSkin.id === skin.id;
        return `
            <div class="skin-card ${isSelected ? 'upgrade-selected' : ''} glow-on-hover" 
                 onclick="selectUpgradeTargetSkin(${JSON.stringify(skin).replace(/"/g, '&quot;')})">
                <div class="skin-image" data-weapon="${getWeaponType(skin.name)}">
                    ${getWeaponType(skin.name).substring(0, 2)}
                </div>
                <div class="skin-name">${skin.name}</div>
                <div class="skin-price">${skin.price}$</div>
                ${isSelected ? '<div class="selection-indicator">✓</div>' : ''}
            </div>
        `;
    }).join('');
}

function updatePossibleSkins() {
    const totalValue = state.selectedUpgradeSkins.reduce((sum, inventoryId) => {
        const skin = state.inventory.find(s => s.inventoryId === inventoryId);
        return sum + (skin ? skin.price : 0);
    }, 0);
    
    const multiplier = getMultiplierForChance(state.currentChance);
    const minPrice = totalValue * multiplier * 0.8;
    const maxPrice = totalValue * multiplier * 1.2;
    
    // ФИКС: гарантируем что possibleSkins всегда массив
    window.possibleSkins = skinsDB.filter(skin => 
        skin.price >= minPrice && skin.price <= maxPrice
    ) || [];
}

// Upgrade system - ИСПРАВЛЕННАЯ СТРЕЛКА
function selectUpgradeSkin(inventoryId) {
    const index = state.selectedUpgradeSkins.indexOf(inventoryId);
    if (index > -1) {
        state.selectedUpgradeSkins.splice(index, 1);
    } else {
        if (state.selectedUpgradeSkins.length < 3) {
            state.selectedUpgradeSkins.push(inventoryId);
        } else {
            showNotification('Можно выбрать не более 3 скинов', 'warning');
            return;
        }
    }
    updatePossibleSkins();
    render();
}

function selectUpgradeTargetSkin(skin) {
    state.selectedUpgradeSkin = skin;
    render();
}

function renderUpgradeInventory() {
    const container = document.getElementById('upgradeInventory');
    const counter = document.getElementById('upgradeSelectionCounter');
    
    counter.textContent = state.selectedUpgradeSkins.length;
    
    if (state.inventory.length === 0) {
        container.innerHTML = '<div class="empty-inventory">🎒 Инвентарь пуст</div>';
        return;
    }
    
    container.innerHTML = state.inventory.map(skin => {
        const isSelected = state.selectedUpgradeSkins.includes(skin.inventoryId);
        return `
            <div class="skin-card ${isSelected ? 'upgrade-selected' : ''} glow-on-hover" 
                 onclick="selectUpgradeSkin(${skin.inventoryId})">
                <div class="skin-image" data-weapon="${getWeaponType(skin.name)}">
                    ${getWeaponType(skin.name).substring(0, 2)}
                </div>
                <div class="skin-name">${skin.name}</div>
                <div class="skin-price">${skin.price}$</div>
                ${isSelected ? '<div class="selection-indicator">✓</div>' : ''}
            </div>
        `;
    }).join('');
}

function setChance(chance) {
    state.currentChance = parseInt(chance);
    updatePossibleSkins();
    render();
}

function spinWheel() {
    if (state.selectedUpgradeSkins.length === 0 || !state.selectedUpgradeSkin) {
        showNotification('Выберите скины и целевой скин', 'warning');
        return;
    }

    // ОБНОВЛЯЕМ ПРОГРЕСС ДОСТИЖЕНИЙ
    updateAchievementProgress('upgradesMade');
    
    const spinBtn = document.getElementById('spinBtn');
    const pointer = document.querySelector('.wheel-pointer');
    
    spinBtn.disabled = true;
    
    const isWin = Math.random() * 100 <= state.currentChance;
    
    // Удаляем выбранные скины
    const removedSkins = [];
    state.selectedUpgradeSkins.forEach(inventoryId => {
        const skinIndex = state.inventory.findIndex(s => s.inventoryId === inventoryId);
        if (skinIndex !== -1) {
            removedSkins.push(state.inventory[skinIndex]);
            state.inventory.splice(skinIndex, 1);
        }
    });
    const spins1 = [2, 5, 8, 11, 20];
    const spins2 = [2, 3, 4, 5, 6, 7, 8]
    // Анимация вращения с исправленной позицией
    const spins = spins1[Math.floor(Math.random() * spins1.length)]; + Math.floor(Math.random() * spins2[Math.floor(Math.random() * spins2.length)]); // 8-11 оборотов
    const stopAngle = isWin ? Math.random() * 180 : 180 + Math.random() * 180;
    const totalRotation = spins * 360 + stopAngle;
    
    pointer.style.transition = 'transform 4s cubic-bezier(0.1, 0.8, 0.2, 1)';
    // Стрелка вращается вокруг своей оси в центре колеса
    pointer.style.transform = `translate(-50%, -50%) rotate(${totalRotation}deg)`;
    
    setTimeout(() => {
        if (isWin) {
            const inventorySkin = createInventorySkin(state.selectedUpgradeSkin);
            state.inventory.push(inventorySkin);
            pointer.classList.add('win-animation');
            showNotification(`🎉 Вы выиграли: ${state.selectedUpgradeSkin.name}!`, 'success');
        } else {
            pointer.classList.add('lose-animation');
            showNotification('❌ Апгрейд не удался', 'error');
        }
        
        // Сброс
        setTimeout(() => {
            pointer.classList.remove('win-animation', 'lose-animation');
            pointer.style.transition = 'transform 0.5s ease';
            pointer.style.transform = 'translate(-50%, -50%) rotate(0deg)';
            spinBtn.disabled = false;
            
            state.selectedUpgradeSkins = [];
            state.selectedUpgradeSkin = null;
            saveToStorage();
            render();
        }, 2000);
    }, 4000);
}

// Contracts system - ИСПРАВЛЕННЫЕ КОНТРАКТЫ
function selectContractSkin(inventoryId) {
    const index = state.selectedContractSkins.indexOf(inventoryId);
    if (index > -1) {
        state.selectedContractSkins.splice(index, 1);
    } else {
        if (state.selectedContractSkins.length < 10) {
            state.selectedContractSkins.push(inventoryId);
        } else {
            showNotification('Можно выбрать не более 10 скинов', 'warning');
            return;
        }
    }
    updateContractValues();
    render();
}

function updateContractValues() {
    const totalValue = state.selectedContractSkins.reduce((sum, inventoryId) => {
        const skin = state.inventory.find(s => s.inventoryId === inventoryId);
        return sum + (skin ? skin.price : 0);
    }, 0);
    
    document.getElementById('contractTotal').textContent = totalValue;
    document.getElementById('minContractValue').textContent = Math.round(totalValue * 0.5);
    document.getElementById('maxContractValue').textContent = Math.round(totalValue * 2);
}

function renderContractsInventory() {
    const container = document.getElementById('contractsInventory');
    const counter = document.getElementById('contractsSelectionCounter');
    
    counter.textContent = state.selectedContractSkins.length;
    
    if (state.inventory.length === 0) {
        container.innerHTML = '<div class="empty-inventory">🎒 Инвентарь пуст</div>';
        return;
    }
    
    container.innerHTML = state.inventory.map(skin => {
        const isSelected = state.selectedContractSkins.includes(skin.inventoryId);
        return `
            <div class="skin-card ${isSelected ? 'contracts-selected' : ''} glow-on-hover" 
                 onclick="selectContractSkin(${skin.inventoryId})">
                <div class="skin-image" data-weapon="${getWeaponType(skin.name)}">
                    ${getWeaponType(skin.name).substring(0, 2)}
                </div>
                <div class="skin-name">${skin.name}</div>
                <div class="skin-price">${skin.price}$</div>
                ${isSelected ? '<div class="selection-indicator">✓</div>' : ''}
            </div>
        `;
    }).join('');
}

function signContract() {
    if (state.selectedContractSkins.length < 3) {
        showNotification('Выберите минимум 3 скина для контракта', 'warning');
        return;
    }

    // ОБНОВЛЯЕМ ПРОГРЕСС ДОСТИЖЕНИЙ
    updateAchievementProgress('contractsMade');
    
    const totalValue = state.selectedContractSkins.reduce((sum, inventoryId) => {
        const skin = state.inventory.find(s => s.inventoryId === inventoryId);
        return sum + (skin ? skin.price : 0);
    }, 0);
    
    const signBtn = document.getElementById('signContract');
    const resultDiv = document.getElementById('contractResult');
    
    signBtn.disabled = true;
    resultDiv.innerHTML = '<div class="pulse">📝 Подписание контракта...</div>';
    
    // Удаляем выбранные скины из инвентаря
    const removedSkins = [];
    state.selectedContractSkins.forEach(inventoryId => {
        const skinIndex = state.inventory.findIndex(s => s.inventoryId === inventoryId);
        if (skinIndex !== -1) {
            removedSkins.push(state.inventory[skinIndex]);
            state.inventory.splice(skinIndex, 1);
        }
    });
    
    setTimeout(() => {
        const minValue = totalValue * 0.5;
        const maxValue = totalValue * 2;
        
        // Фильтруем доступные скины по диапазону цен
        const availableSkins = skinsDB.filter(skin => 
            skin.price >= minValue && skin.price <= maxValue
        );
        
        if (availableSkins.length > 0) {
            // Выбираем случайный скин из доступных
            const randomSkin = availableSkins[Math.floor(Math.random() * availableSkins.length)];
            const inventorySkin = createInventorySkin(randomSkin);
            state.inventory.push(inventorySkin);
            
            // Показываем результат
            resultDiv.innerHTML = `
                <div style="text-align: center;">
                    <h4 style="color: #10b981; margin-bottom: 15px;">🎉 Контракт выполнен!</h4>
                    <div class="skin-card" style="margin: 0 auto; max-width: 200px;">
                        <div class="skin-image" data-weapon="${getWeaponType(randomSkin.name)}">
                            ${getWeaponType(randomSkin.name).substring(0, 2)}
                        </div>
                        <div class="skin-name">${randomSkin.name}</div>
                        <div class="skin-price">${randomSkin.price}$</div>
                    </div>
                    <p style="color: #94a3b8; margin-top: 10px; font-size: 0.9rem;">
                        Общая стоимость контракта: ${totalValue}$
                    </p>
                </div>
            `;
            
            showNotification(`Контракт выполнен! Получен: ${randomSkin.name}`, 'success');
        } else {
            resultDiv.innerHTML = `
                <div class="empty-result">
                    <div class="result-icon">❌</div>
                    <p>Контракт не выполнен</p>
                    <p style="font-size: 0.8rem; color: #94a3b8; margin-top: 5px;">
                        Не удалось найти подходящий скин
                    </p>
                </div>
            `;
            showNotification('Контракт не выполнен', 'error');
        }
        
        // Сбрасываем выбранные скины
        state.selectedContractSkins = [];
        saveToStorage();
        signBtn.disabled = false;
        render();
    }, 2000);
}

// Circular slider for earning
function initCircularSlider() {
    const slider = document.querySelector('.circular-slider');
    const handle = document.querySelector('.circular-slider-handle');
    const progressText = document.querySelector('.circular-slider-progress');
    
    if (!slider) return;
    
    let isDragging = false;
    let currentRotation = 0;
    let totalRotations = 0;
    let lastRotation = 0;
    
    function updateSlider(rotation) {
        currentRotation = rotation;
        slider.style.transform = `rotate(${rotation}deg)`;
        
        const fullRotations = Math.floor(currentRotation / 360);
        if (fullRotations > totalRotations) {
            const newRotations = fullRotations - totalRotations;
            state.balance += newRotations * 2 + 3;
            totalRotations = fullRotations;
            saveToStorage();
            render();
            showEarnAnimation();
        }
        
        progressText.textContent = `${fullRotations} оборотов`;
    }
    
    function getRotationFromEvent(event) {
        const rect = slider.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const mouseX = event.clientX;
        const mouseY = event.clientY;
        
        const deltaX = mouseX - centerX;
        const deltaY = mouseY - centerY;
        return Math.atan2(deltaY, deltaX) * (180 / Math.PI);
    }
    
    slider.addEventListener('mousedown', (e) => {
        isDragging = true;
        lastRotation = getRotationFromEvent(e);
        slider.style.cursor = 'grabbing';
    });
    
    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        
        const currentAngle = getRotationFromEvent(e);
        let delta = currentAngle - lastRotation;
        
        if (delta > 180) delta -= 360;
        else if (delta < -180) delta += 360;
        
        currentRotation += delta;
        lastRotation = currentAngle;
        updateSlider(currentRotation);
    });
    
    document.addEventListener('mouseup', () => {
        isDragging = false;
        slider.style.cursor = 'grab';
    });
    
    // Touch support
    slider.addEventListener('touchstart', (e) => {
        e.preventDefault();
        isDragging = true;
        lastRotation = getRotationFromEvent(e.touches[0]);
    });
    
    document.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        
        const currentAngle = getRotationFromEvent(e.touches[0]);
        let delta = currentAngle - lastRotation;
        
        if (delta > 180) delta -= 360;
        else if (delta < -180) delta += 360;
        
        currentRotation += delta;
        lastRotation = currentAngle;
        updateSlider(currentRotation);
    });
    
    document.addEventListener('touchend', () => {
        isDragging = false;
    });
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    const bgColor = type === 'success' ? '#10b981' : 
                   type === 'error' ? '#ef4444' : 
                   type === 'warning' ? '#f59e0b' : '#6366f1';
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 12px 20px;
        border-radius: 10px;
        box-shadow: 0 8px 25px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 300px;
        font-weight: 500;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentElement) notification.remove();
        }, 300);
    }, 3000);
}

// Main render function
function render() {
    // Update balances - ИСПРАВЛЕНО: totalSpent показывает сумму всех открытых кейсов
    document.getElementById('balance').textContent = state.balance;
    document.getElementById('withdrawalBalance').textContent = state.withdrawalBalance;
    document.getElementById('totalSpent').textContent = state.totalCasesOpened; // Общая стоимость всех открытых кейсов
    document.getElementById('totalMoney').textContent = state.balance + state.withdrawalBalance;
    
    // Update player name
    document.getElementById('playerName').value = state.playerName;
    document.getElementById('sidebarPlayerName').textContent = state.playerName;
    
    // Update withdrawal button
    document.getElementById('withdrawFundsBtn').disabled = state.withdrawalBalance === 0;
    
    // Render inventories
    renderInventory();
    renderUpgradeInventory();
    renderContractsInventory();
    renderPossibleSkins();
    renderAchievements();
    if (document.getElementById('withdrawal')?.classList.contains('active')) {
        renderWithdrawal();
    }
    
    // Update wheel
    document.querySelector('.wheel-percentage').textContent = `${state.currentChance}%`;
    document.querySelector('.wheel-inner').style.background = 
        `conic-gradient(#10b981 0deg ${(state.currentChance / 100) * 360}deg, #ef4444 ${(state.currentChance / 100) * 360}deg 360deg)`;
    
    // Update buttons
    updateButtons();
}

function updateButtons() {
    // Case buttons
    document.querySelectorAll('.case-open-btn').forEach(btn => {
        const price = parseInt(btn.getAttribute('data-price'));
        btn.disabled = state.balance < price;
    });
    
    // Upgrade button
    document.getElementById('spinBtn').disabled = 
        state.selectedUpgradeSkins.length === 0 || !state.selectedUpgradeSkin;
    
    // Contract button
    document.getElementById('signContract').disabled = 
        state.selectedContractSkins.length < 3;
    
    // Chance buttons
    document.querySelectorAll('.chance-btn').forEach(btn => {
        const chance = parseInt(btn.getAttribute('data-chance'));
        btn.classList.toggle('active', chance === state.currentChance);
    });
}

// Event listeners
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            switchTab(btn.dataset.tab);
        });
    });
    
    // Earn button
    document.getElementById('earnBtn').addEventListener('click', earnMoney);
    
    // Player name
    document.getElementById('playerName').addEventListener('change', updatePlayerName);
    document.getElementById('playerName').addEventListener('blur', updatePlayerName);
    
    // Withdrawal
    document.getElementById('withdrawFundsBtn').addEventListener('click', withdrawFunds);
    
    // Case opening
    document.querySelectorAll('.case-open-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const caseType = btn.closest('.case-card').dataset.case;
            const price = parseInt(btn.dataset.price);
            openCase(caseType, price);
        });
    });
    
    // Chance selection
    document.querySelectorAll('.chance-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            setChance(btn.dataset.chance);
        });
    });
    
    // Spin button
    document.getElementById('spinBtn').addEventListener('click', spinWheel);
    
    // Contract signing
    document.getElementById('signContract').addEventListener('click', signContract);
    
    // Close modals on outside click
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.remove();
        }
    });
}

function openCase(caseType, price) {
    if (state.balance < price) {
        showNotification('Недостаточно средств!', 'error');
        return;
    }
    
    const caseData = caseContents[caseType];
    const wonSkin = caseData.getSkins();
    
    state.balance -= price;
    state.totalSpent += price;
    state.totalCasesOpened += price;
    
    const inventorySkin = createInventorySkin(wonSkin);
    state.inventory.push(inventorySkin);
    
    // ОБНОВЛЯЕМ ПРОГРЕСС ДОСТИЖЕНИЙ
    updateAchievementProgress('casesOpened');
    
    saveToStorage();
    render();
    showCaseResult(wonSkin, caseData);
}

// Initialize app
function init() {
    loadFromStorage();
    setupEventListeners();
    initDropMenus();
    initCircularSlider();
    render();
    updateContractValues();
    
    showNotification('Добро пожаловать в CS2 Skin Trader!', 'info');
}

// Start the app
document.addEventListener('DOMContentLoaded', init);