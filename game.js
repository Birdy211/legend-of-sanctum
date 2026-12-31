(() => {
    const ACCOUNTS_KEY = 'sanctum_zmud_accounts_v2';
    const PREFS_KEY = 'sanctum_zmud_prefs_v1';
    const MAP_MIN = -22;
    const MAP_MAX = 22;
    const SLOT_LABELS = { weapon: '武器', armor: '防具', shield: '盾牌', accessory: '飾品' };
    const SLOT_ORDER = ['weapon', 'armor', 'shield', 'accessory'];
    const STAT_KEYS = [
        { key: 'str', label: 'STR 力量', short: 'STR', cls: 'c-bred' },
        { key: 'agi', label: 'AGI 敏捷', short: 'AGI', cls: 'c-bgreen' },
        { key: 'vit', label: 'VIT 體質', short: 'VIT', cls: 'c-amber' },
        { key: 'int', label: 'INT 智力', short: 'INT', cls: 'c-bcyan' },
        { key: 'luk', label: 'LUK 幸運', short: 'LUK', cls: 'c-byellow' }
    ];

    const RACES = {
        human: { key: 'human', name: '人類', en: 'Human', icon: '🧑', desc: '均衡適應力強，各項能力平均發展，額外 HP/MP +5%', bonus: { str: 2, agi: 2, vit: 2, int: 2, luk: 3 }, hpMult: 1.05, mpMult: 1.05 },
        elf: { key: 'elf', name: '精靈', en: 'Elf', icon: '🧝', desc: '森林之子，敏捷與魔力卓越，MP +20%', bonus: { str: 0, agi: 4, vit: 1, int: 4, luk: 2 }, hpMult: 0.95, mpMult: 1.2 },
        dwarf: { key: 'dwarf', name: '矮人', en: 'Dwarf', icon: '🧔', desc: '山嶽鑄造師，體魄強健防禦厚實，HP +22%', bonus: { str: 4, agi: 0, vit: 5, int: 0, luk: 2 }, hpMult: 1.22, mpMult: 0.9 },
        darkkin: { key: 'darkkin', name: '魔裔', en: 'Darkkin', icon: '😈', desc: '暗夜血脈，力量與幸運極高，暴擊與輸出兇猛', bonus: { str: 3, agi: 3, vit: 1, int: 2, luk: 4 }, hpMult: 1.0, mpMult: 1.1 }
    };

    const CLASSES = {
        warrior: { key: 'warrior', name: '戰士', en: 'Warrior', icon: '⚔️', desc: '武器專精：巨劍/戰戟｜高物理攻擊與生命成長', bonus: { str: 5, agi: 2, vit: 4, int: 0, luk: 1 }, growth: { atk: 4, matk: 1, def: 2.5, hp: 30, mp: 10 }, startSkills: ['attack', 'defense'] },
        mage: { key: 'mage', name: '法師', en: 'Mage', icon: '🔮', desc: '武器專精：法杖/魔導書｜毀滅級魔法攻擊與魔力', bonus: { str: 0, agi: 1, vit: 1, int: 6, luk: 2 }, growth: { atk: 1.5, matk: 4.5, def: 1.5, hp: 20, mp: 24 }, startSkills: ['attack', 'heal'] },
        ranger: { key: 'ranger', name: '遊俠', en: 'Ranger', icon: '🏹', desc: '武器專精：長弓/雙刃｜高敏捷、暴擊與靈活輸出', bonus: { str: 2, agi: 6, vit: 2, int: 1, luk: 3 }, growth: { atk: 3.2, matk: 2, def: 2, hp: 24, mp: 14 }, startSkills: ['attack', 'heal'] },
        paladin: { key: 'paladin', name: '聖騎士', en: 'Paladin', icon: '🛡️', desc: '武器專精：聖劍/重盾｜攻守兼備與神聖治癒', bonus: { str: 3, agi: 1, vit: 4, int: 3, luk: 1 }, growth: { atk: 3, matk: 2.5, def: 3, hp: 28, mp: 16 }, startSkills: ['defense', 'heal'] },
        rogue: { key: 'rogue', name: '刺客', en: 'Rogue', icon: '🗡️', desc: '武器專精：匕首/暗刃｜極致敏捷與幸運暴擊', bonus: { str: 3, agi: 5, vit: 1, int: 1, luk: 5 }, growth: { atk: 3.6, matk: 1.8, def: 1.8, hp: 22, mp: 12 }, startSkills: ['attack', 'attack'] }
    };

    const TIERS = [
        { key: 'white', label: '白', min: 1, max: 14, mult: 1.0, weight: 1, cssClass: 'tier-white' },
        { key: 'blue', label: '藍', min: 15, max: 29, mult: 1.45, weight: 2, cssClass: 'tier-blue' },
        { key: 'green', label: '綠', min: 30, max: 49, mult: 2.1, weight: 3, cssClass: 'tier-green' },
        { key: 'purple', label: '紫', min: 50, max: 69, mult: 3.1, weight: 4, cssClass: 'tier-purple' },
        { key: 'gold', label: '金', min: 70, max: 89, mult: 4.6, weight: 5, cssClass: 'tier-gold' },
        { key: 'darkgold', label: '暗金', min: 90, max: 100, mult: 6.8, weight: 6, cssClass: 'tier-darkgold' }
    ];

    const GEAR_PREFIXES = ['破舊的', '精良的', '翠綠的', '符文', '龍鱗', '滅世'];
    const GEAR_BASES = {
        weapon: ['長劍', '巨斧', '法杖', '戰戟', '聖刃', '裂星劍'],
        armor: ['皮甲', '鎖子甲', '板甲', '魔導袍', '龍血戰鎧', '神威聖鎧'],
        shield: ['木盾', '鐵盾', '塔盾', '秘銀盾', '曙光聖盾', '虛空壁壘'],
        accessory: ['銅戒', '藍寶護符', '翡翠耳墜', '紫晶項鍊', '黃金聖徽', '暗金神印']
    };

    const SET_PREFIXES = [
        '塔拉夏的', '不朽之王的', '艾爾德的', '希格斯的', '齊天大聖的',
        '聖殿騎士的', '暗黑之主的', '星辰賢者的', '龍魂戰神的', '虛空行者的'
    ];

    const MONSTER_NAMES = [
        ['史萊姆', '洞穴蝙蝠', '哥布林'],
        ['骸骨戰士', '劇毒蜘蛛', '草原狼'],
        ['暗夜盜賊', '巨石魔像', '幽靈騎士'],
        ['烈焰惡魔', '深淵觸手', '腐化主教'],
        ['遠古巨龍', '冥界死神', '天罰泰坦'],
        ['虛空領主', '創世魔神', '終焉聖骸']
    ];

    const SKILL_TEMPLATES = {
        attack: ['重擊', '烈火斬', '雷霆擊', '破空劍氣', '流星火雨', '審判之光'],
        defense: ['鐵壁姿態', '聖盾守護', '龍鱗護體', '不動明王', '星界屏障', '不滅神軀'],
        heal: ['基礎治療', '聖光治癒', '生命之泉', '奇蹟祈禱', '神恩復甦', '永生祝禱']
    };

    const LANDMARKS = {
        '0,0': { x: 0, y: 0, icon: '⛲', name: '聖殿中央水池', desc: '清澈見底的古老聖泉，傳說中的齊天大聖「孫悟空」正閉目端坐於池畔石台上。', npc: '孫悟空' },
        '0,1': { x: 0, y: 1, icon: '⚔️', name: '武器鍛造鋪', desc: '爐火熊熊，牆上掛滿寒光閃閃的利刃。輸入 shop 查看商品。', shop: 'weapon' },
        '0,-1': { x: 0, y: -1, icon: '🥋', name: '防具護甲店', desc: '厚實的戰鎧與法袍整齊排列。輸入 shop 查看商品。', shop: 'armor' },
        '1,0': { x: 1, y: 0, icon: '🧪', name: '煉金藥水鋪', desc: '空氣中瀰漫著草藥與魔力的芬芳。輸入 shop 購買藥水。', shop: 'potion' },
        '-1,0': { x: -1, y: 0, icon: '💍', name: '秘寶飾品閣', desc: '水晶櫃裡閃爍著戒指與護符的光輝。輸入 shop 查看商品。', shop: 'accessory' },
        '1,1': { x: 1, y: 1, icon: '📋', name: '任務牆廣場', desc: '巨型橡木佈告欄上貼滿消滅魔物的懸賞令。輸入 talk 任務牆 或 quest 接取/交付任務賺取聲望值。', npc: '任務牆', facility: 'quest' },
        '-1,1': { x: -1, y: 1, icon: '🗿', name: '聖殿轉職碑', desc: '刻滿古老銘文的青銅巨碑，衡量冒險者聲望與稱號。輸入 talk 轉職碑 或 advance 查看/執行轉職。', npc: '轉職碑', facility: 'advance' },
        '1,-1': { x: 1, y: -1, icon: '⛪', name: '聖殿大教堂', desc: '莊嚴神聖的聖光灑落祭壇，輸入 pray 可免費恢復全部生命與魔力。', shop: 'church' },
        '-1,-1': { x: -1, y: -1, icon: '🛡️', name: '聖殿盾牌工坊', desc: '專門鍛造堅固盾牌與壁壘的工坊。輸入 shop 查看商品。', shop: 'shield' }
    };

    // 五大職業二階至四階轉職樹（花費聲望值為標準衡量門檻：5000 / 8000 / 10000）
    const CLASS_ADVANCEMENTS = {
        warrior: [
            { tier: 1, stage: '二階', name: '狂戰士', reqRep: 5000, reqLv: 15, reqTitle: '戰場猛將', bonusPct: 15, critBonus: 3, freePts: 8, skill: { name: '裂地狂斬', type: 'attack', mpMult: 1.2, powerMult: 2.2 } },
            { tier: 2, stage: '三階', name: '戰神', reqRep: 8000, reqLv: 30, reqTitle: '百戰無雙', bonusPct: 25, critBonus: 6, freePts: 15, skill: { name: '不滅戰意', type: 'attack', mpMult: 1.3, powerMult: 2.9 } },
            { tier: 3, stage: '四階', name: '霸皇戰尊', reqRep: 10000, reqLv: 45, reqTitle: '破軍統帥', bonusPct: 40, critBonus: 10, freePts: 25, skill: { name: '滅世戰吼', type: 'attack', mpMult: 1.4, powerMult: 3.8 } }
        ],
        mage: [
            { tier: 1, stage: '二階', name: '大魔導師', reqRep: 5000, reqLv: 15, reqTitle: '奧術學者', bonusPct: 15, critBonus: 3, freePts: 8, skill: { name: '星隕風暴', type: 'attack', mpMult: 1.2, powerMult: 2.3 } },
            { tier: 2, stage: '三階', name: '元素賢者', reqRep: 8000, reqLv: 30, reqTitle: '元素支配者', bonusPct: 25, critBonus: 6, freePts: 15, skill: { name: '混沌雷域', type: 'attack', mpMult: 1.3, powerMult: 3.1 } },
            { tier: 3, stage: '四階', name: '虛空法神', reqRep: 10000, reqLv: 45, reqTitle: '萬法歸宗', bonusPct: 40, critBonus: 10, freePts: 25, skill: { name: '終焉星爆', type: 'attack', mpMult: 1.4, powerMult: 4.1 } }
        ],
        ranger: [
            { tier: 1, stage: '二階', name: '神射手', reqRep: 5000, reqLv: 15, reqTitle: '疾風獵人', bonusPct: 15, critBonus: 4, freePts: 8, skill: { name: '穿雲箭雨', type: 'attack', mpMult: 1.2, powerMult: 2.2 } },
            { tier: 2, stage: '三階', name: '風行者', reqRep: 8000, reqLv: 30, reqTitle: '蒼穹追風', bonusPct: 25, critBonus: 8, freePts: 15, skill: { name: '風神連射', type: 'attack', mpMult: 1.3, powerMult: 2.9 } },
            { tier: 3, stage: '四階', name: '天穹箭神', reqRep: 10000, reqLv: 45, reqTitle: '追星獵手', bonusPct: 40, critBonus: 12, freePts: 25, skill: { name: '流星貫日', type: 'attack', mpMult: 1.4, powerMult: 3.8 } }
        ],
        paladin: [
            { tier: 1, stage: '二階', name: '聖盾騎士', reqRep: 5000, reqLv: 15, reqTitle: '聖殿護衛', bonusPct: 15, critBonus: 3, freePts: 8, skill: { name: '神聖裁決', type: 'attack', mpMult: 1.2, powerMult: 2.2 } },
            { tier: 2, stage: '三階', name: '聖皇騎士', reqRep: 8000, reqLv: 30, reqTitle: '榮耀騎士團長', bonusPct: 25, critBonus: 6, freePts: 15, skill: { name: '蒼穹聖槍', type: 'attack', mpMult: 1.3, powerMult: 3.0 } },
            { tier: 3, stage: '四階', name: '神之騎士', reqRep: 10000, reqLv: 45, reqTitle: '不滅聖殿傳說', bonusPct: 40, critBonus: 10, freePts: 25, skill: { name: '神罰審判', type: 'attack', mpMult: 1.4, powerMult: 3.9 } }
        ],
        rogue: [
            { tier: 1, stage: '二階', name: '暗影殺手', reqRep: 5000, reqLv: 15, reqTitle: '無聲影刃', bonusPct: 15, critBonus: 5, freePts: 8, skill: { name: '影襲連斬', type: 'attack', mpMult: 1.2, powerMult: 2.3 } },
            { tier: 2, stage: '三階', name: '夜幕君主', reqRep: 8000, reqLv: 30, reqTitle: '暗夜裁決者', bonusPct: 25, critBonus: 9, freePts: 15, skill: { name: '絕命絞殺', type: 'attack', mpMult: 1.3, powerMult: 3.0 } },
            { tier: 3, stage: '四階', name: '幽冥死神', reqRep: 10000, reqLv: 45, reqTitle: '萬影之主', bonusPct: 40, critBonus: 13, freePts: 25, skill: { name: '虛空暗殺', type: 'attack', mpMult: 1.4, powerMult: 4.0 } }
        ]
    };

    const BASE_TITLES = [
        { rep: 0, title: '見習冒險者' },
        { rep: 1000, title: '聖殿新星' },
        { rep: 2500, title: '荒原獵魔者' }
    ];

    // 輕量 Web Audio 復古音效引擎
    let audioCtx = null;
    let sfxEnabled = true;

    function playSfx(kind) {
        if (!sfxEnabled) return;
        try {
            if (!audioCtx) {
                const AC = window.AudioContext || window.webkitAudioContext;
                if (!AC) return;
                audioCtx = new AC();
            }
            if (audioCtx.state === 'suspended') audioCtx.resume();
            const now = audioCtx.currentTime;
            const tone = (freq, dur, type = 'triangle', vol = 0.06, delay = 0, endFreq = null) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = type;
                osc.frequency.setValueAtTime(freq, now + delay);
                if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + delay + dur);
                gain.gain.setValueAtTime(vol, now + delay);
                gain.gain.exponentialRampToValueAtTime(0.001, now + delay + dur);
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.start(now + delay);
                osc.stop(now + delay + dur);
            };
            if (kind === 'hit') tone(190, 0.08, 'square', 0.045, 0, 95);
            else if (kind === 'crit') { tone(520, 0.08, 'sawtooth', 0.055, 0, 260); tone(780, 0.12, 'triangle', 0.05, 0.05, 420); }
            else if (kind === 'kill') { tone(330, 0.09, 'triangle', 0.06, 0); tone(440, 0.12, 'triangle', 0.06, 0.06); }
            else if (kind === 'levelup') { tone(440, 0.1, 'triangle', 0.07, 0); tone(554, 0.1, 'triangle', 0.07, 0.09); tone(659, 0.12, 'triangle', 0.07, 0.18); tone(880, 0.24, 'triangle', 0.08, 0.28); }
            else if (kind === 'heal') { tone(420, 0.12, 'sine', 0.06, 0, 680); tone(620, 0.14, 'sine', 0.05, 0.08, 860); }
            else if (kind === 'drop') { tone(660, 0.08, 'sine', 0.05, 0); tone(990, 0.16, 'sine', 0.06, 0.07); }
            else if (kind === 'buy') tone(520, 0.07, 'triangle', 0.05, 0, 740);
            else if (kind === 'step') tone(150, 0.04, 'sine', 0.025, 0, 110);
            else if (kind === 'error') tone(160, 0.12, 'sawtooth', 0.04, 0, 110);
        } catch {
            // Audio unavailable
        }
    }

    let accounts = {};
    let currentUser = null;
    let player = null;
    let roomMonsters = [];
    let combatTargetIdx = 0;
    let autoKTimer = null;
    let uidCounter = 1;
    let activeSideTab = 'status';
    let shopCache = {};
    let cmdHistory = [];
    let cmdHistIdx = -1;

    let ccState = {
        race: 'human',
        cls: 'warrior',
        alloc: { str: 0, agi: 0, vit: 0, int: 0, luk: 0 },
        rolled: { str: 10, agi: 10, vit: 10, int: 10, luk: 10 },
        freePts: 10
    };

    function safeStorageGet(key, fallback = null) {
        try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
    }
    function safeStorageSet(key, val) {
        try { localStorage.setItem(key, val); return true; } catch { return false; }
    }

    function encodeSavePayload(obj) {
        const json = JSON.stringify(obj);
        if (typeof TextEncoder !== 'undefined') {
            const bytes = new TextEncoder().encode(json);
            let bin = '';
            for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
            return btoa(bin);
        }
        return btoa(unescape(encodeURIComponent(json)));
    }

    function decodeSavePayload(code) {
        const bin = atob(code);
        if (typeof TextDecoder !== 'undefined') {
            const bytes = new Uint8Array(bin.length);
            for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
            return JSON.parse(new TextDecoder().decode(bytes));
        }
        return JSON.parse(decodeURIComponent(escape(bin)));
    }

    function simpleHash(str) {
        let h = 2166136261;
        for (let i = 0; i < str.length; i++) {
            h ^= str.charCodeAt(i);
            h = Math.imul(h, 16777619);
        }
        return (h >>> 0).toString(16).padStart(8, '0');
    }

    function escapeHtml(s) {
        return String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
    }

    function nextId(prefix) {
        return `${prefix}_${Date.now()}_${uidCounter++}`;
    }

    function getTier(level) {
        const lv = Math.max(1, Math.min(100, Math.round(level || 1)));
        return TIERS.find(t => lv >= t.min && lv <= t.max) || TIERS[0];
    }

    function loadAccounts() {
        try {
            const raw = safeStorageGet(ACCOUNTS_KEY, '{}');
            accounts = JSON.parse(raw) || {};
        } catch { accounts = {}; }
    }

    function persistAccounts() {
        safeStorageSet(ACCOUNTS_KEY, JSON.stringify(accounts));
    }

    function loadPrefs() {
        try {
            const prefs = JSON.parse(safeStorageGet(PREFS_KEY, '{}')) || {};
            if (typeof prefs.sfx === 'boolean') sfxEnabled = prefs.sfx;
            if (prefs.theme) applyTheme(prefs.theme);
        } catch { /* ignore */ }
    }

    function savePrefs() {
        const theme = document.getElementById('theme-select').value;
        safeStorageSet(PREFS_KEY, JSON.stringify({ sfx: sfxEnabled, theme }));
    }

    function applyTheme(theme) {
        document.body.classList.remove('theme-amber', 'theme-matrix');
        if (theme === 'amber') document.body.classList.add('theme-amber');
        if (theme === 'matrix') document.body.classList.add('theme-matrix');
        const sel = document.getElementById('theme-select');
        if (sel) sel.value = theme;
    }

    function updateSfxBtn() {
        const btn = document.getElementById('btn-sfx');
        if (!btn) return;
        btn.textContent = sfxEnabled ? '🔊 音效: ON' : '🔇 音效: OFF';
        btn.className = sfxEnabled ? 'btn-sm gold' : 'btn-sm';
    }

    function computeStatsPreview(raceKey, clsKey, baseStats) {
        const r = RACES[raceKey] || RACES.human;
        const c = CLASSES[clsKey] || CLASSES.warrior;
        const s = baseStats;
        const maxHp = Math.round((80 + s.vit * 9 + s.str * 2) * r.hpMult);
        const maxMp = Math.round((30 + s.int * 7 + s.luk * 1.5) * r.mpMult);
        const atk = Math.round(6 + s.str * 1.6 + s.agi * 0.6);
        const matk = Math.round(4 + s.int * 1.8 + s.luk * 0.4);
        const def = Math.round(3 + s.vit * 0.9 + s.agi * 0.35);
        const crit = Math.min(45, Math.round(4 + s.luk * 0.6 + s.agi * 0.25));
        return { maxHp, maxMp, atk, matk, def, crit };
    }

    function getCcCombinedStats() {
        const r = RACES[ccState.race];
        const c = CLASSES[ccState.cls];
        const res = {};
        STAT_KEYS.forEach(({ key }) => {
            res[key] = (ccState.rolled[key] || 10) + (r.bonus[key] || 0) + (c.bonus[key] || 0) + (ccState.alloc[key] || 0);
        });
        return res;
    }

    function rollCcStats() {
        STAT_KEYS.forEach(({ key }) => {
            ccState.rolled[key] = 8 + Math.floor(Math.random() * 8);
            ccState.alloc[key] = 0;
        });
        ccState.freePts = 10;
        playSfx('drop');
        renderCharCreation();
    }

    function renderCharCreation() {
        const r = RACES[ccState.race];
        const c = CLASSES[ccState.cls];
        document.getElementById('cc-race-desc').textContent = r.desc;
        document.getElementById('cc-class-desc').textContent = c.desc;
        document.getElementById('cc-free-pts').textContent = ccState.freePts;

        const raceGrid = document.getElementById('cc-race-grid');
        raceGrid.innerHTML = '';
        Object.values(RACES).forEach(rc => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `cc-choice${rc.key === ccState.race ? ' active' : ''}`;
            btn.innerHTML = `<span class="icon">${rc.icon}</span><span class="name">${rc.name}</span><span class="en">${rc.en}</span>`;
            btn.addEventListener('click', () => { ccState.race = rc.key; renderCharCreation(); });
            raceGrid.appendChild(btn);
        });

        const clsGrid = document.getElementById('cc-class-grid');
        clsGrid.innerHTML = '';
        Object.values(CLASSES).forEach(cl => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `cc-choice${cl.key === ccState.cls ? ' active' : ''}`;
            btn.innerHTML = `<span class="icon">${cl.icon}</span><span class="name">${cl.name}</span><span class="en">${cl.en}</span>`;
            btn.addEventListener('click', () => { ccState.cls = cl.key; renderCharCreation(); });
            clsGrid.appendChild(btn);
        });

        const combined = getCcCombinedStats();
        const statsGrid = document.getElementById('cc-stats-grid');
        statsGrid.innerHTML = '';
        STAT_KEYS.forEach(({ key, label }) => {
            const box = document.createElement('div');
            box.className = 'cc-stat-box';
            box.innerHTML = `
                <div class="cc-stat-label">${label}</div>
                <div class="cc-stat-val font-mono-zmud">${combined[key]}</div>
                <div class="cc-stat-ctrl">
                    <button type="button" class="cc-stat-btn minus" data-stat="${key}" data-delta="-1">-</button>
                    <span class="c-bgreen font-mono-zmud" style="font-size:10px;">+${ccState.alloc[key]}</span>
                    <button type="button" class="cc-stat-btn plus" data-stat="${key}" data-delta="1">+</button>
                </div>
            `;
            box.querySelectorAll('button').forEach(b => {
                b.addEventListener('click', () => {
                    const delta = parseInt(b.dataset.delta, 10);
                    if (delta > 0 && ccState.freePts <= 0) return;
                    if (delta < 0 && ccState.alloc[key] <= 0) return;
                    ccState.alloc[key] += delta;
                    ccState.freePts -= delta;
                    renderCharCreation();
                });
            });
            statsGrid.appendChild(box);
        });

        const prev = computeStatsPreview(ccState.race, ccState.cls, combined);
        document.getElementById('cc-prev-hp').textContent = prev.maxHp;
        document.getElementById('cc-prev-mp').textContent = prev.maxMp;
        document.getElementById('cc-prev-atk').textContent = prev.atk;
        document.getElementById('cc-prev-matk').textContent = prev.matk;
        document.getElementById('cc-prev-def').textContent = prev.def;
        document.getElementById('cc-prev-crit').textContent = `${prev.crit}%`;
    }

    function createNewPlayer(name, raceKey, clsKey, baseStats) {
        const r = RACES[raceKey] || RACES.human;
        const c = CLASSES[clsKey] || CLASSES.warrior;
        const bs = baseStats || { str: 12, agi: 12, vit: 12, int: 10, luk: 11 };
        const prev = computeStatsPreview(r.key, c.key, bs);
        const startSkills = c.startSkills.map(type => generateSkill(1, type));
        return {
            name,
            race: r.key,
            cls: c.key,
            baseStats: { ...bs },
            statPoints: 0,
            level: 1,
            exp: 0,
            gold: 150,
            kills: 0,
            x: 0,
            y: 0,
            baseAtk: prev.atk,
            baseMatk: prev.matk,
            baseDef: prev.def,
            baseMaxHp: prev.maxHp,
            baseMaxMp: prev.maxMp,
            hp: prev.maxHp,
            mp: prev.maxMp,
            autoEquip: true,
            autoK: false,
            equipped: {
                weapon: generateGear(1, 'weapon', '塔拉夏的', true),
                armor: null,
                shield: null,
                accessory: null
            },
            inventory: [
                { id: nextId('pot'), kind: 'potion', name: '治療藥水', healHp: 80, healMp: 0, price: 25, qty: 5 },
                { id: nextId('pot'), kind: 'potion', name: '魔力藥水', healHp: 0, healMp: 50, price: 25, qty: 3 }
            ],
            skills: startSkills,
            passiveSkills: { sweepArmy: false },
            multiAttack: { learned: false, level: 0, prof: 0, maxProf: 100 },
            buffDefTurns: 0,
            buffDefBonus: 0,
            rep: 0,
            classTier: 0,
            title: '見習冒險者',
            titles: ['見習冒險者'],
            activeQuests: [],
            completedQuests: 0,
            questBoard: [],
            wukongSkills: { kamehameha: 0, kaioken: 0, ultraInstinct: false },
            buffKaiokenTurns: 0,
            buffUltraTurns: 0
        };
    }

    function ensurePlayerLegacyFields(p) {
        if (!p.race || !RACES[p.race]) p.race = 'human';
        if (!p.cls || !CLASSES[p.cls]) p.cls = 'warrior';
        if (!p.baseStats) p.baseStats = { str: 12, agi: 12, vit: 12, int: 10, luk: 11 };
        if (typeof p.statPoints !== 'number') p.statPoints = 0;
        if (!p.passiveSkills) p.passiveSkills = { sweepArmy: false };
        if (!p.multiAttack) p.multiAttack = { learned: false, level: 0, prof: 0, maxProf: 100 };
        if (!p.equipped) p.equipped = { weapon: null, armor: null, shield: null, accessory: null };
        if (!Array.isArray(p.inventory)) p.inventory = [];
        if (!Array.isArray(p.skills)) p.skills = [];
        if (typeof p.rep !== 'number') p.rep = 0;
        if (typeof p.classTier !== 'number') p.classTier = 0;
        if (!p.title) p.title = '見習冒險者';
        if (!Array.isArray(p.titles) || !p.titles.length) p.titles = [p.title];
        if (!Array.isArray(p.activeQuests)) p.activeQuests = [];
        if (typeof p.completedQuests !== 'number') p.completedQuests = 0;
        if (!Array.isArray(p.questBoard)) p.questBoard = [];
        if (!p.wukongSkills) p.wukongSkills = { kamehameha: 0, kaioken: 0, ultraInstinct: false };
        if (typeof p.buffKaiokenTurns !== 'number') p.buffKaiokenTurns = 0;
        if (typeof p.buffUltraTurns !== 'number') p.buffUltraTurns = 0;
        return p;
    }

    function generateSetBonus(setPrefix, avgLevel) {
        const lv = Math.max(1, Math.min(100, Math.round(avgLevel || 1)));
        const tier = getTier(lv);
        const hashVal = parseInt(simpleHash(setPrefix), 16);
        const pick = (offset, min, span) => min + ((hashVal >>> offset) % (span + 1));
        const scale = 1 + lv * 0.02 + (tier.weight - 1) * 0.35;
        return {
            setPrefix,
            level: lv,
            atkPct: Math.round(pick(0, 10, 16) * (0.85 + lv * 0.008)),
            matkPct: Math.round(pick(4, 10, 16) * (0.85 + lv * 0.008)),
            defPct: Math.round(pick(8, 12, 18) * (0.85 + lv * 0.008)),
            bonusHp: Math.round(pick(12, 60, 80) * scale),
            bonusMp: Math.round(pick(16, 40, 60) * scale),
            critChance: Math.min(45, Math.round(pick(20, 6, 12) + lv * 0.08))
        };
    }

    function formatSetBonusText(bonus) {
        if (!bonus) return '';
        return `ATK +${bonus.atkPct}% / MATK +${bonus.matkPct}% / DEF +${bonus.defPct}% / HP +${bonus.bonusHp} / MP +${bonus.bonusMp} / 暴擊 +${bonus.critChance}%`;
    }

    function getActiveEquipmentSets(eqMap = null) {
        const eq = eqMap || (player && player.equipped) || {};
        const counts = {};
        const levelSums = {};
        Object.values(eq).forEach(item => {
            if (item && item.kind === 'gear' && item.setPrefix) {
                const sp = item.setPrefix;
                counts[sp] = (counts[sp] || 0) + 1;
                levelSums[sp] = (levelSums[sp] || 0) + (item.level || 1);
            }
        });
        const sets = Object.keys(counts).map(sp => {
            const count = counts[sp];
            const avgLv = Math.round(levelSums[sp] / count);
            return { setPrefix: sp, count, active: count >= 4, avgLv, bonus: generateSetBonus(sp, avgLv) };
        });
        sets.sort((a, b) => (b.active - a.active) || (b.count - a.count));
        return sets;
    }

    function generateGear(level, forcedSlot = null, forcedSetPrefix = null, allowSet = false) {
        const lv = Math.max(1, Math.min(100, Math.round(level)));
        const tier = getTier(lv);
        const tierIdx = TIERS.indexOf(tier);
        const slot = forcedSlot || SLOT_ORDER[Math.floor(Math.random() * SLOT_ORDER.length)];
        const baseName = GEAR_BASES[slot][Math.min(tierIdx, GEAR_BASES[slot].length - 1)];
        const prefix = GEAR_PREFIXES[Math.min(tierIdx, GEAR_PREFIXES.length - 1)];
        const scale = (1 + lv * 0.14) * tier.mult;

        const canHaveSet = Boolean(forcedSetPrefix) || (allowSet && lv >= 50);
        const setChance = tierIdx >= 4 ? 0.58 : 0.45;
        const setPrefix = canHaveSet
            ? (forcedSetPrefix || (Math.random() < setChance ? SET_PREFIXES[Math.floor(Math.random() * SET_PREFIXES.length)] : null))
            : null;
        const displayName = setPrefix ? `${setPrefix}${prefix}${baseName}` : `${prefix}${baseName}`;

        const item = {
            id: nextId('eq'),
            kind: 'gear',
            name: displayName,
            setPrefix,
            slot,
            level: lv,
            tierKey: tier.key,
            tierLabel: tier.label,
            cssClass: tier.cssClass,
            atk: 0, matk: 0, def: 0, maxHp: 0, maxMp: 0,
            price: Math.round(35 * scale * (setPrefix ? 1.25 : 1))
        };
        if (slot === 'weapon') {
            item.atk = Math.round(9 * scale);
            item.matk = Math.round(6 * scale);
        } else if (slot === 'armor') {
            item.def = Math.round(6 * scale);
            item.maxHp = Math.round(30 * scale);
        } else if (slot === 'shield') {
            item.def = Math.round(8 * scale);
            item.maxHp = Math.round(18 * scale);
        } else {
            item.atk = Math.round(4 * scale);
            item.matk = Math.round(5 * scale);
            item.maxMp = Math.round(25 * scale);
        }
        return item;
    }

    function generateSkill(level, forcedType = null) {
        const lv = Math.max(1, Math.min(100, Math.round(level)));
        const tier = getTier(lv);
        const tierIdx = TIERS.indexOf(tier);
        const types = ['attack', 'defense', 'heal'];
        const type = forcedType || types[Math.floor(Math.random() * types.length)];
        const base = SKILL_TEMPLATES[type][Math.min(tierIdx, 5)];
        const name = `${tier.label}階・${base}Lv.${lv}`;
        return {
            id: nextId('sk'),
            name,
            type,
            level: lv,
            tierLabel: tier.label,
            cssClass: tier.cssClass,
            mpCost: Math.round(8 + lv * 0.65),
            power: Math.round((22 + lv * 5.2) * tier.mult)
        };
    }

    function getMonsterHpMult(level) {
        if (level < 50) return 1;
        const steps = Math.floor((level - 40) / 10);
        return Math.pow(10, Math.min(6, steps));
    }

    function generateMonster(level) {
        const lv = Math.max(1, Math.min(100, Math.round(level)));
        const tier = getTier(lv);
        const tierIdx = TIERS.indexOf(tier);
        const pool = MONSTER_NAMES[Math.min(tierIdx, 5)];
        const baseName = pool[Math.floor(Math.random() * pool.length)];
        const hpMult = getMonsterHpMult(lv);
        const baseHp = Math.round((45 + lv * 22) * tier.mult);
        const maxHp = baseHp * hpMult;
        return {
            id: nextId('mob'),
            name: baseName,
            level: lv,
            tierLabel: tier.label,
            cssClass: tier.cssClass,
            hpMult,
            hp: maxHp,
            maxHp,
            atk: Math.round((8 + lv * 2.1) * tier.mult),
            def: Math.round((3 + lv * 0.9) * tier.mult),
            exp: Math.round((24 + lv * 14) * tier.mult),
            gold: Math.round((15 + lv * 9) * tier.mult)
        };
    }

    function expForNextLevel(lv) {
        return Math.round(100 * Math.pow(lv, 1.38));
    }

    function getTotals() {
        const bs = player.baseStats || { str: 10, agi: 10, vit: 10, int: 10, luk: 10 };
        let atk = player.baseAtk || 12;
        let matk = player.baseMatk || 10;
        let def = player.baseDef || 6;
        let maxHp = player.baseMaxHp || 120;
        let maxMp = player.baseMaxMp || 60;
        let critChance = Math.min(45, Math.round(4 + bs.luk * 0.6 + bs.agi * 0.25));
        Object.values(player.equipped || {}).forEach(g => {
            if (!g) return;
            atk += g.atk || 0;
            matk += g.matk || 0;
            def += g.def || 0;
            maxHp += g.maxHp || 0;
            maxMp += g.maxMp || 0;
        });
        const activeSets = getActiveEquipmentSets(player.equipped).filter(s => s.active);
        activeSets.forEach(s => {
            maxHp += s.bonus.bonusHp;
            maxMp += s.bonus.bonusMp;
            atk = Math.round(atk * (1 + s.bonus.atkPct / 100));
            matk = Math.round(matk * (1 + s.bonus.matkPct / 100));
            def = Math.round(def * (1 + s.bonus.defPct / 100));
            critChance += s.bonus.critChance;
        });
        if (player.buffDefTurns > 0) def += player.buffDefBonus;
        const advTree = CLASS_ADVANCEMENTS[player.cls] || [];
        const currentAdv = player.classTier > 0 ? advTree[player.classTier - 1] : null;
        if (currentAdv && currentAdv.critBonus) critChance += currentAdv.critBonus;
        if (player.buffKaiokenTurns > 0 && player.wukongSkills && player.wukongSkills.kaioken > 0) {
            atk = Math.round(atk * player.wukongSkills.kaioken);
        }
        if (player.buffUltraTurns > 0) {
            atk *= 10;
            matk *= 10;
            def *= 10;
            maxHp *= 10;
            maxMp *= 10;
        }
        return { atk, matk, def, maxHp, maxMp, critChance: Math.min(90, critChance) };
    }

    function getClassName(p = player) {
        if (!p) return '戰士';
        const base = (CLASSES[p.cls] || CLASSES.warrior).name;
        const tree = CLASS_ADVANCEMENTS[p.cls] || [];
        if (p.classTier > 0 && tree[p.classTier - 1]) return tree[p.classTier - 1].name;
        return base;
    }

    function getNextAdvancement(p = player) {
        if (!p) return null;
        const tree = CLASS_ADVANCEMENTS[p.cls] || [];
        return tree[p.classTier] || null;
    }

    function getAllTitlesForClass(clsKey) {
        const list = [...BASE_TITLES];
        const tree = CLASS_ADVANCEMENTS[clsKey] || [];
        tree.forEach(step => list.push({ rep: step.reqRep, title: step.reqTitle, forClass: step.name }));
        return list;
    }

    function checkTitleUnlocks(silent = false) {
        if (!player) return [];
        const unlockedNow = [];
        getAllTitlesForClass(player.cls).forEach(entry => {
            if (player.rep >= entry.rep && !player.titles.includes(entry.title)) {
                player.titles.push(entry.title);
                player.title = entry.title;
                unlockedNow.push(entry);
            }
        });
        if (!silent && unlockedNow.length) {
            playSfx('levelup');
            unlockedNow.forEach(t => {
                printMud(`<div class="mud-box"><div class="c-byellow" style="font-weight:700;">🏅 聲望達標！解鎖新稱號【${escapeHtml(t.title)}】！</div>${t.forClass ? `<div class="c-bcyan" style="font-size:11.5px;">已取得轉職資格稱號，可前往聖殿轉職碑 (-1, 1) 晉升【${escapeHtml(t.forClass)}】！</div>` : ''}</div>`);
            });
        }
        return unlockedNow;
    }

    function addReputation(amount, sourceLabel = '任務獎勵') {
        const gain = Math.max(0, Math.round(amount || 0));
        if (!gain) return;
        player.rep += gain;
        printMud(`<div class="c-bpurple" style="font-size:12px;">⚜️ [${escapeHtml(sourceLabel)}] 獲得聲望值 <strong>+${gain.toLocaleString()}</strong>！（目前總聲望：${player.rep.toLocaleString()}）</div>`);
        checkTitleUnlocks(false);
        const nextAdv = getNextAdvancement();
        if (nextAdv && player.rep >= nextAdv.reqRep && player.titles.includes(nextAdv.reqTitle)) {
            printMud(`<div class="c-byellow" style="font-size:12px;">🗿 轉職碑共鳴！你已滿足晉升【${escapeHtml(nextAdv.name)}】的聲望與稱號條件${player.level < nextAdv.reqLv ? `（尚需等級 Lv.${nextAdv.reqLv}）` : '，輸入 advance 或前往 (-1,1) 轉職！'}</div>`);
        }
    }

    function generateQuest(level, slotType = null) {
        const lv = Math.max(1, Math.min(100, Math.round(level || 1)));
        const tier = getTier(lv);
        const tierIdx = TIERS.indexOf(tier);
        const modes = ['any', 'specific', 'tier'];
        const mode = slotType || modes[Math.floor(Math.random() * modes.length)];
        const mult = 1 + tierIdx * 0.45;
        if (mode === 'specific') {
            const pool = MONSTER_NAMES[Math.min(tierIdx, 5)];
            const mobName = pool[Math.floor(Math.random() * pool.length)];
            const target = 2 + Math.floor(Math.random() * 3);
            return {
                id: nextId('q'),
                title: `懸賞令：討伐${mobName}`,
                desc: `消滅 ${target} 隻「${mobName}」`,
                mode: 'specific',
                targetName: mobName,
                minLv: 1,
                goal: target,
                progress: 0,
                tierLabel: tier.label,
                cssClass: tier.cssClass,
                repReward: Math.round((480 + lv * 55) * mult),
                goldReward: Math.round((120 + lv * 28) * mult),
                expReward: Math.round((90 + lv * 35) * mult),
                gearRewardLv: lv >= 15 ? lv : 0
            };
        }
        if (mode === 'tier') {
            const minLv = Math.max(1, lv - 3);
            const target = 3 + Math.floor(Math.random() * 3);
            return {
                id: nextId('q'),
                title: `淨化任務：Lv.${minLv}+ 強敵`,
                desc: `消滅 ${target} 隻 Lv.${minLv} 以上的魔物`,
                mode: 'tier',
                targetName: null,
                minLv,
                goal: target,
                progress: 0,
                tierLabel: tier.label,
                cssClass: tier.cssClass,
                repReward: Math.round((620 + lv * 65) * mult),
                goldReward: Math.round((160 + lv * 32) * mult),
                expReward: Math.round((120 + lv * 42) * mult),
                gearRewardLv: lv >= 10 ? lv : 0
            };
        }
        const target = 3 + Math.floor(Math.random() * 4);
        return {
            id: nextId('q'),
            title: `${tier.label}階委託：聖殿外圍掃蕩`,
            desc: `消滅 ${target} 隻任意魔物`,
            mode: 'any',
            targetName: null,
            minLv: 1,
            goal: target,
            progress: 0,
            tierLabel: tier.label,
            cssClass: tier.cssClass,
            repReward: Math.round((350 + lv * 45) * mult),
            goldReward: Math.round((90 + lv * 22) * mult),
            expReward: Math.round((70 + lv * 28) * mult),
            gearRewardLv: lv >= 20 ? lv : 0
        };
    }

    function refreshQuestBoard(silent = false) {
        if (!player) return;
        const lv = player.level;
        player.questBoard = [
            generateQuest(lv, 'any'),
            generateQuest(lv, 'specific'),
            generateQuest(Math.min(100, lv + 3), 'tier'),
            generateQuest(Math.min(100, lv + 6), 'any'),
            generateQuest(Math.min(100, lv + 10), 'tier')
        ];
        if (!silent) {
            playSfx('drop');
            printMud('<span class="c-amber" style="font-size:12px;">📋 任務牆已更新 5 份最新懸賞任務！輸入 quest 查看。</span>');
        }
    }

    function ensureQuestBoard() {
        if (!player) return;
        if (!player.questBoard.length) refreshQuestBoard(true);
    }

    function updateQuestProgress(m) {
        if (!player || !player.activeQuests.length) return;
        let anyReady = false;
        player.activeQuests.forEach(q => {
            if (q.progress >= q.goal) return;
            let matched = false;
            if (q.mode === 'any') matched = true;
            else if (q.mode === 'specific' && m.name === q.targetName) matched = true;
            else if (q.mode === 'tier' && m.level >= (q.minLv || 1)) matched = true;
            if (matched) {
                q.progress = Math.min(q.goal, q.progress + 1);
                const done = q.progress >= q.goal;
                if (done) anyReady = true;
                printMud(`<div class="${done ? 'c-bgreen' : 'c-bcyan'}" style="font-size:11.5px;">📜 [任務進度] ${escapeHtml(q.title)} (${q.progress}/${q.goal})${done ? ' ✅ 已完成！可前往任務牆 (1,1) 或任務分頁交付領獎！' : ''}</div>`);
            }
        });
        if (anyReady) playSfx('drop');
    }

    function acceptQuest(idx) {
        ensureQuestBoard();
        if (player.activeQuests.length >= 3) {
            playSfx('error');
            return printMud('<span class="c-bred" style="font-size:12px;">同時最多只能接取 3 個進行中任務！請先完成或放棄。</span>');
        }
        const q = player.questBoard[idx];
        if (!q) return printMud('<span class="c-bred" style="font-size:12px;">找不到該懸賞編號。</span>');
        player.questBoard.splice(idx, 1);
        player.activeQuests.push({ ...q, progress: 0 });
        playSfx('buy');
        printMud(`<div class="c-bgreen" style="font-size:12px;">📋 已接取任務：<strong>${escapeHtml(q.title)}</strong>（${escapeHtml(q.desc)}）｜獎勵：聲望 +${q.repReward.toLocaleString()}、金幣 +${q.goldReward.toLocaleString()}</div>`);
        if (!player.questBoard.length) refreshQuestBoard(true);
        saveGame(true);
        updateHUD();
    }

    function claimQuest(idx) {
        const q = player.activeQuests[idx];
        if (!q) return printMud('<span class="c-bred" style="font-size:12px;">找不到該進行中任務編號。</span>');
        if (q.progress < q.goal) return printMud(`<span class="c-bred" style="font-size:12px;">任務尚未完成 (${q.progress}/${q.goal})！</span>`);
        player.activeQuests.splice(idx, 1);
        player.completedQuests++;
        player.gold += q.goldReward;
        player.exp += q.expReward;
        playSfx('levelup');
        printMud(`<div class="mud-box"><div class="c-byellow" style="font-weight:700;">🎉 完成任務【${escapeHtml(q.title)}】！</div><div style="font-size:12px;">獲得金幣 +${q.goldReward.toLocaleString()}、EXP +${q.expReward.toLocaleString()}</div></div>`);
        addReputation(q.repReward, '任務獎勵');
        if (q.gearRewardLv > 0 && Math.random() < 0.65) {
            const gear = generateGear(q.gearRewardLv, null, null, q.gearRewardLv >= 50);
            player.inventory.push(gear);
            printMud(`<div class="c-amber" style="font-size:12px;padding-left:8px;">🎁 任務額外賞賜：${renderGearLine(gear)}</div>`);
        }
        checkLevelUp();
        saveGame(true);
        updateHUD();
    }

    function abandonQuest(idx) {
        const q = player.activeQuests[idx];
        if (!q) return printMud('<span class="c-bred" style="font-size:12px;">找不到該進行中任務編號。</span>');
        player.activeQuests.splice(idx, 1);
        printMud(`<span class="c-muted" style="font-size:12px;">已放棄任務「${escapeHtml(q.title)}」。</span>`);
        saveGame(true);
        updateHUD();
    }

    function tryAdvanceClass(doConfirm = false) {
        const curName = getClassName();
        const next = getNextAdvancement();
        if (!next) {
            return printMud(`<div class="mud-box"><div class="c-byellow" style="font-weight:700;">👑 你已達到最高轉職境界：【${escapeHtml(curName)}】！</div><div class="c-muted" style="font-size:12px;">目前聲望：${player.rep.toLocaleString()} ｜ 稱號：${escapeHtml(player.title)}</div></div>`);
        }
        const okRep = player.rep >= next.reqRep;
        const okLv = player.level >= next.reqLv;
        const okTitle = player.titles.includes(next.reqTitle);
        if (!doConfirm || !okRep || !okLv || !okTitle) {
            const tree = CLASS_ADVANCEMENTS[player.cls] || [];
            const baseName = (CLASSES[player.cls] || CLASSES.warrior).name;
            const pathText = [baseName, ...tree.map(s => `${s.name}(${s.reqRep.toLocaleString()}聲望)`)].join(' → ');
            printMud(`<div class="mud-box" style="font-size:12px;">
                <div class="c-amber" style="font-weight:700;">🗿 轉職碑銘文：${escapeHtml(curName)} → ${escapeHtml(next.name)}</div>
                <div class="c-muted" style="font-size:11px;">職業路線：${escapeHtml(pathText)}</div>
                <div>條件 1：聲望值 ${player.rep.toLocaleString()} / ${next.reqRep.toLocaleString()} ${okRep ? '<span class="c-bgreen">✔</span>' : '<span class="c-bred">✘</span>'}</div>
                <div>條件 2：所需稱號【${escapeHtml(next.reqTitle)}】 ${okTitle ? '<span class="c-bgreen">✔ 已解鎖</span>' : '<span class="c-bred">✘ 未解鎖</span>'}</div>
                <div>條件 3：等級 Lv.${player.level} / Lv.${next.reqLv} ${okLv ? '<span class="c-bgreen">✔</span>' : '<span class="c-bred">✘</span>'}</div>
                <div class="c-bcyan">轉職加成：全基礎屬性 +${next.bonusPct}%、暴擊 +${next.critBonus}%、+${next.freePts} 自由點數、習得【${escapeHtml(next.skill.name)}】</div>
                ${(okRep && okLv && okTitle) ? '<div class="c-byellow" style="font-weight:700;">✨ 條件全數達成！輸入 advance confirm 或點擊轉職按鈕即可晉升！</div>' : '<div class="c-muted">提示：接取並完成任務牆 (1,1) 的任務即可快速累積聲望值與稱號。</div>'}
            </div>`);
            return;
        }
        const mult = 1 + next.bonusPct / 100;
        player.rep -= next.reqRep;
        player.classTier = next.tier;
        player.baseAtk = Math.round(player.baseAtk * mult);
        player.baseMatk = Math.round(player.baseMatk * mult);
        player.baseDef = Math.round(player.baseDef * mult);
        player.baseMaxHp = Math.round(player.baseMaxHp * mult);
        player.baseMaxMp = Math.round(player.baseMaxMp * mult);
        player.statPoints += next.freePts;
        if (!player.titles.includes(next.reqTitle)) player.titles.push(next.reqTitle);
        player.title = next.reqTitle;

        const advSkillTier = getTier(Math.max(next.reqLv, player.level));
        const newSkill = {
            id: nextId('sk'),
            name: `${next.name}・${next.skill.name}`,
            type: next.skill.type,
            level: Math.max(next.reqLv, player.level),
            tierLabel: advSkillTier.label,
            cssClass: next.tier >= 3 ? 'tier-darkgold' : next.tier === 2 ? 'tier-gold' : 'tier-purple',
            mpCost: Math.round((14 + player.level * 0.7) * next.skill.mpMult),
            power: Math.round((32 + player.level * 6.5) * advSkillTier.mult * next.skill.powerMult)
        };
        player.skills.push(newSkill);

        const t = getTotals();
        player.hp = t.maxHp;
        player.mp = t.maxMp;
        playSfx('levelup');
        printMud(`<div class="mud-box" style="border-color:#facc15;font-size:12.5px;">
            <div class="c-byellow" style="font-weight:800;">🗿✨ 轉職成功！【${escapeHtml(curName)}】晉升為【${escapeHtml(next.name)}】！</div>
            <div>稱號更新為 <span class="c-amber">【${escapeHtml(player.title)}】</span> ｜ 全基礎屬性 +${next.bonusPct}% ｜ 自由點數 +${next.freePts}</div>
            <div>領悟職業奧義：<span class="${newSkill.cssClass}">${escapeHtml(newSkill.name)}</span>（威力 ${newSkill.power.toLocaleString()}）！</div>
        </div>`);
        saveGame(true);
        updateHUD();
    }

    function cmdQuest() {
        ensureQuestBoard();
        printMud(`<div class="c-amber" style="font-weight:700;">📜 進行中任務 (${player.activeQuests.length}/3)｜已完成 ${player.completedQuests}｜聲望 ${player.rep.toLocaleString()}：</div>`);
        if (!player.activeQuests.length) printMud('<div class="c-dim" style="font-size:12px;padding-left:8px;">目前沒有進行中任務</div>');
        player.activeQuests.forEach((q, i) => {
            const done = q.progress >= q.goal;
            printMud(`<div style="font-size:12px;padding-left:8px;">${i + 1}. <span class="${q.cssClass}">[${q.tierLabel}] ${escapeHtml(q.title)}</span> (${q.progress}/${q.goal}) ${done ? '<span class="c-bgreen">✅ 可交付 (quest claim ' + (i + 1) + ')</span>' : ''} — 聲望 +${q.repReward.toLocaleString()}</div>`);
        });
        printMud('<div class="c-amber" style="font-weight:700;margin-top:4px;">📋 任務牆懸賞 (1,1)（輸入 quest accept 編號 / quest refresh）：</div>');
        player.questBoard.forEach((q, i) => {
            printMud(`<div style="font-size:12px;padding-left:8px;">${i + 1}. <span class="${q.cssClass}">[${q.tierLabel}] ${escapeHtml(q.title)}</span> — ${escapeHtml(q.desc)} ｜ <span class="c-bpurple">聲望 +${q.repReward.toLocaleString()}</span> / 金幣 +${q.goldReward.toLocaleString()}</div>`);
        });
    }

    function cmdTitles() {
        printMud(`<div class="mud-box" style="font-size:12px;"><div class="c-amber" style="font-weight:700;">🏅 稱號成就（目前配戴：【${escapeHtml(player.title)}】｜聲望 ${player.rep.toLocaleString()}）</div>${getAllTitlesForClass(player.cls).map(t => {
            const has = player.titles.includes(t.title);
            return `<div>${has ? '<span class="c-bgreen">✔</span>' : '<span class="c-dim">○</span>'} 【${escapeHtml(t.title)}】 — 需聲望 ${t.rep.toLocaleString()}${t.forClass ? `（可轉職：${escapeHtml(t.forClass)}）` : ''}</div>`;
        }).join('')}</div>`);
    }

    function renderQuestsPanel() {
        ensureQuestBoard();
        const advCard = document.getElementById('ui-adv-card');
        const tree = CLASS_ADVANCEMENTS[player.cls] || [];
        const baseName = (CLASSES[player.cls] || CLASSES.warrior).name;
        const curName = getClassName();
        const next = getNextAdvancement();
        const pathNodes = [
            `<span class="adv-node ${player.classTier === 0 ? 'current' : 'done'}">${escapeHtml(baseName)}</span>`,
            ...tree.map(step => `<span class="c-dim">→</span><span class="adv-node ${player.classTier === step.tier ? 'current' : player.classTier > step.tier ? 'done' : ''}">${escapeHtml(step.name)}</span>`)
        ].join('');

        if (!next) {
            advCard.className = 'adv-card ready';
            advCard.innerHTML = `
                <div class="adv-path">${pathNodes}</div>
                <div class="c-byellow" style="font-weight:700;">👑 已達最高職業境界【${escapeHtml(curName)}】！</div>
                <div class="c-muted font-mono-zmud" style="font-size:10.5px;">總聲望：${player.rep.toLocaleString()} ｜ 稱號：${escapeHtml(player.title)}</div>
            `;
        } else {
            const okRep = player.rep >= next.reqRep;
            const okLv = player.level >= next.reqLv;
            const okTitle = player.titles.includes(next.reqTitle);
            const canAdv = okRep && okLv && okTitle;
            advCard.className = `adv-card${canAdv ? ' ready' : ''}`;
            advCard.innerHTML = `
                <div class="adv-path">${pathNodes}</div>
                <div>下一階：<strong class="c-amber">${escapeHtml(next.name)}</strong> <span class="c-muted" style="font-size:10.5px;">(全屬性+${next.bonusPct}% / +${next.freePts}點 / 奧義【${escapeHtml(next.skill.name)}】)</span></div>
                <div class="font-mono-zmud" style="font-size:10.5px;display:flex;flex-direction:column;gap:2px;">
                    <div>${okRep ? '✅' : '⬜'} 聲望：${player.rep.toLocaleString()} / ${next.reqRep.toLocaleString()}</div>
                    <div>${okTitle ? '✅' : '⬜'} 稱號：【${escapeHtml(next.reqTitle)}】</div>
                    <div>${okLv ? '✅' : '⬜'} 等級：Lv.${player.level} / Lv.${next.reqLv}</div>
                </div>
            `;
            const btnRow = document.createElement('div');
            btnRow.className = 'item-actions';
            const advBtn = document.createElement('button');
            advBtn.type = 'button';
            advBtn.className = canAdv ? 'btn-sm emerald' : 'btn-sm';
            advBtn.disabled = !canAdv;
            advBtn.style.cssText = 'padding:4px 10px;font-size:11px;';
            advBtn.textContent = canAdv ? `🗿 立即轉職：${next.name}` : '聲望 / 稱號 / 等級尚未達標';
            advBtn.addEventListener('click', () => tryAdvanceClass(true));
            const titleBtn = document.createElement('button');
            titleBtn.type = 'button';
            titleBtn.className = 'btn-sm purple';
            titleBtn.style.cssText = 'padding:4px 8px;font-size:11px;';
            titleBtn.textContent = '稱號';
            titleBtn.addEventListener('click', cmdTitles);
            btnRow.appendChild(advBtn);
            btnRow.appendChild(titleBtn);
            advCard.appendChild(btnRow);
        }

        document.getElementById('ui-active-quest-count').textContent = player.activeQuests.length;
        document.getElementById('ui-completed-quest-count').textContent = player.completedQuests;
        const activeWrap = document.getElementById('ui-active-quests');
        activeWrap.innerHTML = '';
        if (!player.activeQuests.length) {
            activeWrap.innerHTML = '<div class="c-dim" style="font-size:11.5px;text-align:center;padding:8px 0;">尚未接取任務，請從下方任務牆接取懸賞！</div>';
        } else {
            player.activeQuests.forEach((q, i) => {
                const done = q.progress >= q.goal;
                const pct = Math.max(0, Math.min(100, (q.progress / q.goal) * 100));
                const card = document.createElement('div');
                card.className = `quest-card${done ? ' ready' : ''}`;
                card.innerHTML = `
                    <div class="quest-head"><span class="${q.cssClass}">[${q.tierLabel}] ${escapeHtml(q.title)}</span><span class="font-mono-zmud ${done ? 'c-bgreen' : 'c-amber'}">${q.progress}/${q.goal}</span></div>
                    <div class="c-muted" style="font-size:11px;">${escapeHtml(q.desc)}</div>
                    <div class="bar-track" style="height:6px;"><div class="bar-fill ${done ? 'hp' : 'exp'}" style="width:${pct}%;${done ? 'background:linear-gradient(90deg,#16a34a,#4ade80);' : ''}"></div></div>
                    <div class="quest-rewards font-mono-zmud">
                        <span class="c-bpurple">⚜️ +${q.repReward.toLocaleString()}</span>
                        <span class="c-byellow">💰 +${q.goldReward.toLocaleString()}</span>
                        <span class="c-bgreen">✨ +${q.expReward.toLocaleString()}</span>
                    </div>
                `;
                const actions = document.createElement('div');
                actions.className = 'item-actions';
                if (done) {
                    const claimBtn = document.createElement('button');
                    claimBtn.type = 'button';
                    claimBtn.className = 'btn-sm emerald';
                    claimBtn.style.cssText = 'padding:3px 9px;font-size:11px;';
                    claimBtn.textContent = '✅ 交付領獎';
                    claimBtn.addEventListener('click', () => claimQuest(i));
                    actions.appendChild(claimBtn);
                }
                const abBtn = document.createElement('button');
                abBtn.type = 'button';
                abBtn.className = 'btn-sm rose';
                abBtn.style.cssText = 'padding:3px 8px;font-size:11px;';
                abBtn.textContent = '放棄';
                abBtn.addEventListener('click', () => abandonQuest(i));
                actions.appendChild(abBtn);
                card.appendChild(actions);
                activeWrap.appendChild(card);
            });
        }

        const boardWrap = document.getElementById('ui-quest-board');
        boardWrap.innerHTML = '';
        player.questBoard.forEach((q, i) => {
            const card = document.createElement('div');
            card.className = 'quest-card';
            card.innerHTML = `
                <div class="quest-head"><span class="${q.cssClass}">[${q.tierLabel}] ${escapeHtml(q.title)}</span></div>
                <div class="c-muted" style="font-size:11px;">${escapeHtml(q.desc)}</div>
                <div class="quest-rewards font-mono-zmud">
                    <span class="c-bpurple">⚜️ 聲望+${q.repReward.toLocaleString()}</span>
                    <span class="c-byellow">💰 +${q.goldReward.toLocaleString()}</span>
                    ${q.gearRewardLv ? `<span class="c-amber">🎁 Lv.${q.gearRewardLv}裝備</span>` : ''}
                </div>
            `;
            const actions = document.createElement('div');
            actions.className = 'item-actions';
            const accBtn = document.createElement('button');
            accBtn.type = 'button';
            accBtn.className = 'btn-sm gold';
            accBtn.style.cssText = 'padding:3px 9px;font-size:11px;';
            accBtn.disabled = player.activeQuests.length >= 3;
            accBtn.textContent = player.activeQuests.length >= 3 ? '任務欄已滿' : '接取任務';
            accBtn.addEventListener('click', () => acceptQuest(i));
            actions.appendChild(accBtn);
            card.appendChild(actions);
            boardWrap.appendChild(card);
        });
    }

    function calcGearPower(item) {
        if (!item || item.kind !== 'gear') return 0;
        const tier = TIERS.find(t => t.key === item.tierKey) || TIERS[0];
        return Math.round((item.atk || 0) * 3.2 + (item.matk || 0) * 2.4 + (item.def || 0) * 2.6 + (item.maxHp || 0) * 0.45 + (item.maxMp || 0) * 0.35 + tier.weight * 8);
    }

    function gearStatsSummary(item) {
        const stats = [];
        if (item.atk) stats.push(`攻+${item.atk}`);
        if (item.matk) stats.push(`魔+${item.matk}`);
        if (item.def) stats.push(`防+${item.def}`);
        if (item.maxHp) stats.push(`血+${item.maxHp}`);
        if (item.maxMp) stats.push(`魔力+${item.maxMp}`);
        return stats.join(' ');
    }

    function renderGearLine(item) {
        const cur = player?.equipped?.[item.slot];
        let diffTag = '';
        if (cur && cur.id !== item.id) {
            const diff = calcGearPower(item) - calcGearPower(cur);
            if (diff > 0) diffTag = ` <span class="c-bgreen" style="font-size:10px;font-weight:700;">↑+${diff}</span>`;
            else if (diff < 0) diffTag = ` <span class="c-bred" style="font-size:10px;font-weight:700;">↓${diff}</span>`;
        }
        if (item.setPrefix) {
            const count = Object.values(player?.equipped || {}).filter(g => g && g.setPrefix === item.setPrefix).length;
            return `<span class="rainbow-text">[${item.tierLabel}] ${escapeHtml(item.name)}</span> <span class="rainbow-text font-mono-zmud" style="font-size:10px;">[${escapeHtml(item.setPrefix)} ${count}/4]</span>${diffTag} <span class="c-muted" style="font-size:11px;">(Lv.${item.level} ${SLOT_LABELS[item.slot]} / ${gearStatsSummary(item)})</span>`;
        }
        return `<span class="${item.cssClass}">[${item.tierLabel}] ${escapeHtml(item.name)}</span>${diffTag} <span class="c-muted" style="font-size:11px;">(Lv.${item.level} ${SLOT_LABELS[item.slot]} / ${gearStatsSummary(item)})</span>`;
    }

    function announceSetCompletion(prevActiveKeys) {
        getActiveEquipmentSets(player.equipped).forEach(s => {
            if (s.active && !prevActiveKeys.has(s.setPrefix)) {
                playSfx('levelup');
                printMud(`<div class="mud-box"><div>🌈✨ 齊集全身 4 件 <span class="rainbow-text">${escapeHtml(s.setPrefix)}套裝</span>！觸發套裝效果：</div><div class="rainbow-text font-mono-zmud" style="font-size:11px;">${formatSetBonusText(s.bonus)}</div></div>`);
            }
        });
    }

    function hasPassiveSweepArmy() {
        return Boolean(player && player.passiveSkills && player.passiveSkills.sweepArmy);
    }

    function printMud(html) {
        const log = document.getElementById('mud-log');
        const div = document.createElement('div');
        div.innerHTML = html;
        log.appendChild(div);
        while (log.children.length > 260) log.removeChild(log.firstChild);
        log.scrollTop = log.scrollHeight;
    }

    function saveGame(silent = false) {
        if (!currentUser || !player) return;
        accounts[currentUser].player = player;
        persistAccounts();
        if (!silent) printMud('<span class="c-bgreen">[系統] 角色存檔已完成。</span>');
    }

    function getRoom(x, y) {
        const key = `${x},${y}`;
        if (LANDMARKS[key]) return LANDMARKS[key];
        const dist = Math.abs(x) + Math.abs(y);
        if (dist <= 6) return { name: '聖殿外圍荒原', desc: '微風拂過枯黃的草地，偶有魔物出沒。' };
        if (dist <= 16) return { name: '幽暗邊境森林', desc: '參天古樹遮蔽了陽光，潛伏著危險的魔物。' };
        return { name: '深淵裂谷邊緣', desc: '空氣中瀰漫著灼熱的硫磺味，高階魔物在此遊蕩。' };
    }

    function getZoneLabel(x, y) {
        if (LANDMARKS[`${x},${y}`]) return '安全地帶';
        const dist = Math.abs(x) + Math.abs(y);
        if (dist <= 6) return '外圍荒原 (Lv.1~15)';
        if (dist <= 16) return '邊境森林 (Lv.15~36)';
        return '深淵裂谷 (Lv.36~100)';
    }

    function spawnRoomMonsters() {
        roomMonsters = [];
        combatTargetIdx = 0;
        if (LANDMARKS[`${player.x},${player.y}`]) return;
        const dist = Math.abs(player.x) + Math.abs(player.y);
        const count = 1 + Math.floor(Math.random() * 4);
        const baseLv = Math.max(1, Math.min(100, Math.round(dist * 2.2 + 1)));
        for (let i = 0; i < count; i++) {
            const lv = Math.max(1, Math.min(100, baseLv + Math.floor(Math.random() * 5) - 2));
            roomMonsters.push(generateMonster(lv));
        }
    }

    function renderMonsterStrip() {
        const strip = document.getElementById('monster-strip');
        if (!roomMonsters.length) {
            strip.classList.add('hidden');
            strip.innerHTML = '';
            return;
        }
        strip.classList.remove('hidden');
        strip.innerHTML = '';
        combatTargetIdx = Math.min(combatTargetIdx, roomMonsters.length - 1);
        roomMonsters.forEach((m, i) => {
            const pct = Math.max(0, Math.min(100, (m.hp / m.maxHp) * 100));
            const card = document.createElement('button');
            card.type = 'button';
            card.className = `mob-card${i === combatTargetIdx ? ' targeted' : ''}`;
            const multTag = m.hpMult > 1 ? ` <span class="c-byellow">[×${m.hpMult.toLocaleString()}]</span>` : '';
            card.innerHTML = `
                <div class="mob-top">
                    <span class="${m.cssClass}">${i + 1}. ${escapeHtml(m.name)}</span>
                    <span class="c-muted font-mono-zmud">Lv.${m.level}${multTag}</span>
                </div>
                <div class="mob-hp-bg"><div class="mob-hp-fill" style="width:${pct}%"></div></div>
                <div class="mob-top font-mono-zmud" style="font-size:10px;">
                    <span class="c-bred">HP ${m.hp.toLocaleString()}/${m.maxHp.toLocaleString()}</span>
                    <span class="c-dim">${i === combatTargetIdx ? '🎯 目標' : '點擊攻擊'}</span>
                </div>
            `;
            card.addEventListener('click', () => {
                combatTargetIdx = i;
                handleCommand(`kill ${i + 1}`);
            });
            strip.appendChild(card);
        });
    }

    function renderSideStats5() {
        const grid = document.getElementById('ui-stats-5');
        const bs = player.baseStats || { str: 10, agi: 10, vit: 10, int: 10, luk: 10 };
        const ptsRow = document.getElementById('ui-stat-pts-row');
        const ptsEl = document.getElementById('ui-stat-pts');
        ptsRow.classList.toggle('hidden', player.statPoints <= 0);
        ptsEl.textContent = player.statPoints;
        grid.innerHTML = '';
        STAT_KEYS.forEach(({ key, short, cls }) => {
            const tile = document.createElement('div');
            tile.className = 'stat-tile';
            tile.innerHTML = `<div class="k">${short}</div><div class="v ${cls}">${bs[key]}</div>`;
            if (player.statPoints > 0) {
                const addBtn = document.createElement('button');
                addBtn.type = 'button';
                addBtn.className = 'stat-add-btn';
                addBtn.title = `分配 1 點到 ${short}`;
                addBtn.textContent = '+';
                addBtn.addEventListener('click', () => allocateStat(key, 1));
                tile.appendChild(addBtn);
            }
            grid.appendChild(tile);
        });
    }

    function renderGearPanel() {
        const eqWrap = document.getElementById('ui-equipped-slots');
        eqWrap.innerHTML = '';
        SLOT_ORDER.forEach(slot => {
            const g = player.equipped[slot];
            const row = document.createElement('div');
            row.className = 'slot-row';
            row.innerHTML = `<div class="slot-label">${SLOT_LABELS[slot]}</div><div>${g ? renderGearLine(g) : '<span class="c-dim">未裝備</span>'}</div>`;
            eqWrap.appendChild(row);
        });

        document.getElementById('ui-inv-count').textContent = player.inventory.length;
        const invWrap = document.getElementById('ui-inventory-list');
        invWrap.innerHTML = '';
        if (!player.inventory.length) {
            invWrap.innerHTML = '<div class="c-dim" style="font-size:12px;text-align:center;padding:16px 0;">背包空空如也</div>';
            return;
        }
        player.inventory.forEach((item, i) => {
            const row = document.createElement('div');
            row.className = 'item-row';
            if (item.kind === 'gear') {
                const sellVal = Math.max(5, Math.round(item.price * 0.6));
                row.innerHTML = `<div>${i + 1}. ${renderGearLine(item)}</div>`;
                const actions = document.createElement('div');
                actions.className = 'item-actions';
                const eqBtn = document.createElement('button');
                eqBtn.type = 'button';
                eqBtn.className = 'btn-sm emerald';
                eqBtn.style.cssText = 'padding:3px 8px;font-size:11px;';
                eqBtn.textContent = '裝備';
                eqBtn.addEventListener('click', () => handleCommand(`eq ${i + 1}`));
                const sellBtn = document.createElement('button');
                sellBtn.type = 'button';
                sellBtn.className = 'btn-sm gold';
                sellBtn.style.cssText = 'padding:3px 8px;font-size:11px;';
                sellBtn.textContent = `賣出 (${sellVal}G)`;
                sellBtn.addEventListener('click', () => handleCommand(`sell ${i + 1}`));
                actions.appendChild(eqBtn);
                actions.appendChild(sellBtn);
                row.appendChild(actions);
            } else {
                const eff = item.healHp ? `HP +${item.healHp}` : `MP +${item.healMp}`;
                row.innerHTML = `<div>${i + 1}. <span class="${item.healHp ? 'c-bred' : 'c-bcyan'}" style="font-weight:700;">${escapeHtml(item.name)}</span> ×${item.qty || 1} <span class="c-muted" style="font-size:11px;">(${eff})</span></div>`;
                const actions = document.createElement('div');
                actions.className = 'item-actions';
                const useBtn = document.createElement('button');
                useBtn.type = 'button';
                useBtn.className = 'btn-sm sky';
                useBtn.style.cssText = 'padding:3px 8px;font-size:11px;';
                useBtn.textContent = '飲用';
                useBtn.addEventListener('click', () => handleCommand(`use ${i + 1}`));
                actions.appendChild(useBtn);
                row.appendChild(actions);
            }
            invWrap.appendChild(row);
        });
    }

    function renderSkillsPanel() {
        document.getElementById('ui-skill-count').textContent = player.skills.length;
        const wrap = document.getElementById('ui-skills-list');
        wrap.innerHTML = '';
        if (!player.skills.length) {
            wrap.innerHTML = '<div class="c-dim" style="font-size:12px;text-align:center;padding:16px 0;">尚未習得技能</div>';
            return;
        }
        const sorted = [...player.skills].sort((a, b) => (a.type.localeCompare(b.type)) || (b.level - a.level));
        const typeLabel = { attack: '⚔️ 攻擊', defense: '🛡️ 防禦', heal: '💚 回復' };
        sorted.forEach(sk => {
            const row = document.createElement('div');
            row.className = 'item-row';
            row.innerHTML = `
                <div style="display:flex;justify-content:space-between;gap:6px;align-items:center;">
                    <span>${typeLabel[sk.type]} <span class="${sk.cssClass}">${escapeHtml(sk.name)}</span></span>
                    <span class="c-bcyan font-mono-zmud" style="font-size:10px;">MP ${sk.mpCost}</span>
                </div>
                <div class="c-muted font-mono-zmud" style="font-size:10px;">威力：${sk.power.toLocaleString()}</div>
            `;
            const actions = document.createElement('div');
            actions.className = 'item-actions';
            const castBtn = document.createElement('button');
            castBtn.type = 'button';
            castBtn.className = 'btn-sm';
            castBtn.style.cssText = 'padding:3px 8px;font-size:11px;';
            castBtn.textContent = '施放';
            castBtn.addEventListener('click', () => handleCommand(`cast ${sk.name}`));
            actions.appendChild(castBtn);
            if (sk.type === 'attack' && player.multiAttack.learned) {
                const exBtn = document.createElement('button');
                exBtn.type = 'button';
                exBtn.className = 'btn-sm gold';
                exBtn.style.cssText = 'padding:3px 8px;font-size:11px;';
                exBtn.textContent = `⚡ EX+${sk.name}`;
                exBtn.addEventListener('click', () => handleCommand(`ex+${sk.name}`));
                actions.appendChild(exBtn);
            }
            row.appendChild(actions);
            wrap.appendChild(row);
        });
    }

    function renderMinimapPanel() {
        document.getElementById('ui-map-zone').textContent = getZoneLabel(player.x, player.y);
        const grid = document.getElementById('ui-minimap');
        grid.innerHTML = '';
        for (let dy = 4; dy >= -4; dy--) {
            for (let dx = -4; dx <= 4; dx++) {
                const x = player.x + dx;
                const y = player.y + dy;
                const cell = document.createElement('button');
                cell.type = 'button';
                cell.className = 'map-cell';
                const oob = x < MAP_MIN || x > MAP_MAX || y < MAP_MIN || y > MAP_MAX;
                const lm = LANDMARKS[`${x},${y}`];
                const dist = Math.abs(x) + Math.abs(y);
                if (oob) {
                    cell.classList.add('oob');
                    cell.disabled = true;
                } else {
                    if (lm) cell.classList.add('landmark');
                    else if (dist > 16) cell.classList.add('zone-abyss');
                    else if (dist > 6) cell.classList.add('zone-forest');
                    if (dx === 0 && dy === 0) {
                        cell.classList.add('player');
                        cell.textContent = '★';
                        cell.title = `目前位置 (${x}, ${y}) ${getRoom(x, y).name}`;
                    } else if (lm) {
                        cell.textContent = lm.icon;
                        cell.title = `${lm.name} (${x}, ${y})`;
                    } else {
                        cell.title = `${getRoom(x, y).name} (${x}, ${y})`;
                    }
                    const isAdj = Math.abs(dx) + Math.abs(dy) === 1;
                    if (isAdj) {
                        cell.classList.add('adj');
                        cell.addEventListener('click', () => {
                            if (dy === 1) handleCommand('n');
                            else if (dy === -1) handleCommand('s');
                            else if (dx === 1) handleCommand('e');
                            else if (dx === -1) handleCommand('w');
                        });
                    }
                }
                grid.appendChild(cell);
            }
        }

        const lmWrap = document.getElementById('ui-landmarks');
        lmWrap.innerHTML = '';
        Object.values(LANDMARKS).forEach(lm => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'landmark-chip';
            btn.innerHTML = `${lm.icon} <strong>${lm.name}</strong> <span class="c-muted font-mono-zmud">(${lm.x},${lm.y})</span>`;
            btn.addEventListener('click', () => {
                player.x = lm.x;
                player.y = lm.y;
                spawnRoomMonsters();
                playSfx('step');
                printMud(`<span class="c-bcyan" style="font-size:12px;">✨ 傳送至【${escapeHtml(lm.name)}】(${lm.x}, ${lm.y})。</span>`);
                cmdLook();
                saveGame(true);
                updateHUD();
            });
            lmWrap.appendChild(btn);
        });
    }

    function updateHUD() {
        if (!player) return;
        const t = getTotals();
        const r = RACES[player.race] || RACES.human;
        const c = CLASSES[player.cls] || CLASSES.warrior;
        player.hp = Math.min(player.hp, t.maxHp);
        player.mp = Math.min(player.mp, t.maxMp);

        const room = getRoom(player.x, player.y);
        document.getElementById('hdr-coord').textContent = `(${player.x}, ${player.y})`;
        document.getElementById('hdr-room').textContent = room.name;

        document.getElementById('ui-title-badge').textContent = `🏅 ${player.title}`;
        document.getElementById('ui-name').textContent = player.name;
        document.getElementById('ui-race-class').textContent = `${r.icon} ${r.name} • ${c.icon} ${getClassName()}${player.classTier > 0 ? ` (${player.classTier}轉)` : ''}`;
        document.getElementById('ui-lv').textContent = player.level;
        document.getElementById('ui-gold').textContent = player.gold.toLocaleString();
        document.getElementById('ui-crit').textContent = `${t.critChance}%`;
        document.getElementById('ui-kills').textContent = player.kills.toLocaleString();
        document.getElementById('ui-rep').textContent = player.rep.toLocaleString();

        document.getElementById('ui-hp-text').textContent = `${player.hp.toLocaleString()} / ${t.maxHp.toLocaleString()}`;
        document.getElementById('ui-hp-bar').style.width = `${Math.max(0, Math.min(100, (player.hp / t.maxHp) * 100))}%`;
        document.getElementById('ui-mp-text').textContent = `${player.mp.toLocaleString()} / ${t.maxMp.toLocaleString()}`;
        document.getElementById('ui-mp-bar').style.width = `${Math.max(0, Math.min(100, (player.mp / t.maxMp) * 100))}%`;
        const reqExp = expForNextLevel(player.level);
        document.getElementById('ui-exp-text').textContent = `${player.exp.toLocaleString()} / ${reqExp.toLocaleString()}`;
        document.getElementById('ui-exp-bar').style.width = `${Math.max(0, Math.min(100, (player.exp / reqExp) * 100))}%`;

        const nextAdv = getNextAdvancement();
        if (nextAdv) {
            document.getElementById('ui-rep-bar-label').textContent = `聲望 → ${nextAdv.name}`;
            document.getElementById('ui-rep-text').textContent = `${player.rep.toLocaleString()} / ${nextAdv.reqRep.toLocaleString()}`;
            document.getElementById('ui-rep-bar').style.width = `${Math.max(0, Math.min(100, (player.rep / nextAdv.reqRep) * 100))}%`;
        } else {
            document.getElementById('ui-rep-bar-label').textContent = '聲望（已達最高轉職）';
            document.getElementById('ui-rep-text').textContent = `${player.rep.toLocaleString()} MAX`;
            document.getElementById('ui-rep-bar').style.width = '100%';
        }

        document.getElementById('ui-atk').textContent = t.atk.toLocaleString();
        document.getElementById('ui-matk').textContent = t.matk.toLocaleString();
        document.getElementById('ui-def').textContent = t.def.toLocaleString();

        const buffRow = document.getElementById('ui-buff-row');
        const buffs = [];
        if (player.buffDefTurns > 0) buffs.push(`<span class="c-bcyan">🛡️ 防禦強化 DEF +${player.buffDefBonus} (${player.buffDefTurns}回合)</span>`);
        if (player.buffKaiokenTurns > 0) buffs.push(`<span class="c-bred">🔥 界王拳×${player.wukongSkills.kaioken} (${player.buffKaiokenTurns}回合)</span>`);
        if (player.buffUltraTurns > 0) buffs.push(`<span class="c-byellow">✨ 自在極意功×10 (${player.buffUltraTurns}回合)</span>`);
        if (buffs.length) {
            buffRow.classList.remove('hidden');
            buffRow.innerHTML = buffs.join(' ｜ ');
        } else {
            buffRow.classList.add('hidden');
        }

        const setBox = document.getElementById('ui-set-bonuses');
        const eqSets = getActiveEquipmentSets(player.equipped);
        if (eqSets.length) {
            setBox.classList.remove('hidden');
            setBox.innerHTML = eqSets.map(s => `
                <div>
                    <span class="rainbow-text">${escapeHtml(s.setPrefix)}套裝 (${s.count}/4)</span>
                    ${s.active ? `<div class="rainbow-text font-mono-zmud" style="font-size:10px;">${formatSetBonusText(s.bonus)}</div>` : '<span class="c-dim" style="font-size:10px;margin-left:4px;">未湊齊</span>'}
                </div>
            `).join('');
        } else {
            setBox.classList.add('hidden');
        }

        const btnAutoK = document.getElementById('btn-autok');
        btnAutoK.textContent = player.autoK ? 'Auto K: ON' : 'Auto K: OFF';
        btnAutoK.classList.toggle('btn-autok-on', Boolean(player.autoK));

        const btnAutoEq = document.getElementById('btn-autoeq');
        btnAutoEq.textContent = player.autoEquip ? 'Auto EQ: ON' : 'Auto EQ: OFF';
        btnAutoEq.className = player.autoEquip ? 'btn-sm btn-autoeq-on' : 'btn-sm';

        const isSafe = Boolean(LANDMARKS[`${player.x},${player.y}`]);
        document.getElementById('combat-badge').classList.toggle('hidden', roomMonsters.length === 0);
        document.getElementById('safe-badge').classList.toggle('hidden', !isSafe);
        document.getElementById('autok-badge').classList.toggle('hidden', !player.autoK);

        const wk = player.wukongSkills || { kamehameha: 0, kaioken: 0, ultraInstinct: false };
        const legacy = document.getElementById('ui-legacy-skills');
        legacy.innerHTML = `
            <div class="legacy-row">
                <span class="c-amber">⚡ 多重攻擊 (自動附加)</span>
                <span class="font-mono-zmud ${player.multiAttack.learned ? 'c-bgreen' : 'c-dim'}" style="font-size:11px;">${player.multiAttack.learned ? `Lv.${player.multiAttack.level} (${player.multiAttack.level + 1}連擊 ${player.multiAttack.prof}/${player.multiAttack.maxProf})` : 'Lv.10 習得'}</span>
            </div>
            <div class="legacy-row">
                <span class="c-amber">🌪️ 橫掃千軍 (被動)</span>
                <span class="font-mono-zmud ${hasPassiveSweepArmy() ? 'c-bgreen' : 'c-dim'}" style="font-size:11px;">${hasPassiveSweepArmy() ? '常駐波及全場' : 'Lv.10 習得'}</span>
            </div>
            <div class="legacy-row">
                <span class="c-bcyan">🌊 龜派氣功</span>
                <span class="font-mono-zmud ${wk.kamehameha > 0 ? 'c-bgreen' : 'c-dim'}" style="font-size:11px;">${wk.kamehameha > 0 ? `Lv.${wk.kamehameha}/10 (魔傷×${wk.kamehameha})` : 'Lv.10 習得'}</span>
            </div>
            <div class="legacy-row">
                <span class="c-bred">🔥 界王拳</span>
                <span class="font-mono-zmud ${wk.kaioken > 0 ? 'c-bgreen' : 'c-dim'}" style="font-size:11px;">${wk.kaioken > 0 ? `Lv.${wk.kaioken}/10 (攻×${wk.kaioken}/5回合)` : 'Lv.20 習得'}</span>
            </div>
            <div class="legacy-row">
                <span class="c-byellow">✨ 自在極意功</span>
                <span class="font-mono-zmud ${wk.ultraInstinct ? 'c-bgreen' : 'c-dim'}" style="font-size:11px;">${wk.ultraInstinct ? '已習得 (全屬性×10/5回合)' : 'Lv.30 習得'}</span>
            </div>
        `;

        // 技能快捷欄：攻擊/防禦/恢復下拉式選單 + 特殊技能(孫悟空傳授)
        const bar = document.getElementById('skill-quickbar');
        bar.innerHTML = `<span class="c-muted" style="font-size:11px;">技能快捷欄：</span>`;
        const categories = [
            { type: 'attack', icon: '⚔️', label: '攻擊' },
            { type: 'defense', icon: '🛡️', label: '防禦' },
            { type: 'heal', icon: '💚', label: '恢復' }
        ];
        categories.forEach(cat => {
            const list = player.skills.filter(s => s.type === cat.type).sort((a, b) => (b.level - a.level) || (b.power - a.power));
            if (!list.length) return;
            const grp = document.createElement('div');
            grp.className = 'skill-select-group';
            const sel = document.createElement('select');
            sel.className = 'skill-select font-mono-zmud';
            sel.setAttribute('aria-label', `${cat.label}技能選單`);
            list.forEach(sk => {
                const opt = document.createElement('option');
                opt.value = sk.name;
                opt.textContent = `${cat.icon} ${sk.name} (MP${sk.mpCost})`;
                sel.appendChild(opt);
            });
            const goBtn = document.createElement('button');
            goBtn.type = 'button';
            goBtn.className = 'btn-sm';
            goBtn.style.cssText = 'padding:3px 7px;font-size:11px;';
            goBtn.textContent = '施放';
            goBtn.addEventListener('click', () => handleCommand(`cast ${sel.value}`));
            grp.appendChild(sel);
            grp.appendChild(goBtn);
            bar.appendChild(grp);
        });

        // 特殊技能快捷按鈕（孫悟空傳授技能）
        if (wk.kamehameha > 0 || wk.kaioken > 0 || wk.ultraInstinct) {
            const spLabel = document.createElement('span');
            spLabel.className = 'c-amber';
            spLabel.style.cssText = 'font-size:11px;font-weight:700;margin-left:2px;';
            spLabel.textContent = '特殊技能：';
            bar.appendChild(spLabel);
        }
        if (wk.kamehameha > 0) {
            const b = document.createElement('button');
            b.type = 'button'; b.className = 'btn-sm sky'; b.style.cssText = 'padding:4px 8px;font-size:11px;';
            b.textContent = `🌊 龜派氣功 Lv.${wk.kamehameha}`;
            b.addEventListener('click', () => handleCommand('cast 龜派氣功'));
            bar.appendChild(b);
        }
        if (wk.kaioken > 0) {
            const b = document.createElement('button');
            b.type = 'button'; b.className = 'btn-sm rose'; b.style.cssText = 'padding:4px 8px;font-size:11px;';
            b.textContent = `🔥 界王拳 Lv.${wk.kaioken}`;
            b.addEventListener('click', () => handleCommand('cast 界王拳'));
            bar.appendChild(b);
        }
        if (wk.ultraInstinct) {
            const b = document.createElement('button');
            b.type = 'button'; b.className = 'btn-sm gold'; b.style.cssText = 'padding:4px 8px;font-size:11px;';
            b.textContent = '✨ 自在極意功';
            b.addEventListener('click', () => handleCommand('cast 自在極意功'));
            bar.appendChild(b);
        }

        const hasReadyQuest = player.activeQuests.some(q => q.progress >= q.goal);
        const canAdv = nextAdv && player.rep >= nextAdv.reqRep && player.level >= nextAdv.reqLv && player.titles.includes(nextAdv.reqTitle);
        document.getElementById('quest-tab-dot').classList.toggle('hidden', !hasReadyQuest && !canAdv);

        renderMonsterStrip();
        renderSideStats5();
        if (activeSideTab === 'quests') renderQuestsPanel();
        if (activeSideTab === 'gear') renderGearPanel();
        if (activeSideTab === 'skills') renderSkillsPanel();
        if (activeSideTab === 'map') renderMinimapPanel();
    }

    function allocateStat(key, amount) {
        const qty = Math.max(1, Math.min(player.statPoints, amount || 1));
        if (qty <= 0) return printMud('<span class="c-bred">沒有可分配的能力點數。</span>');
        player.baseStats[key] = (player.baseStats[key] || 10) + qty;
        player.statPoints -= qty;
        const r = RACES[player.race] || RACES.human;
        if (key === 'vit') { player.baseMaxHp += Math.round(9 * qty * r.hpMult); player.baseDef += Math.round(1 * qty); }
        if (key === 'str') { player.baseAtk += Math.round(1.6 * qty); player.baseMaxHp += Math.round(2 * qty * r.hpMult); }
        if (key === 'agi') { player.baseAtk += Math.round(0.6 * qty); player.baseDef += Math.round(0.4 * qty); }
        if (key === 'int') { player.baseMatk += Math.round(1.8 * qty); player.baseMaxMp += Math.round(7 * qty * r.mpMult); }
        if (key === 'luk') { player.baseMatk += Math.round(0.4 * qty); player.baseMaxMp += Math.round(1.5 * qty * r.mpMult); }
        playSfx('buy');
        printMud(`<span class="c-bgreen">✨ 已將 ${qty} 點分配至 ${key.toUpperCase()}（剩餘 ${player.statPoints} 點）。</span>`);
        saveGame(true);
        updateHUD();
    }

    function cmdLook() {
        const room = getRoom(player.x, player.y);
        printMud(`<div class="c-amber" style="font-weight:700;">【${escapeHtml(room.name)}】 (${player.x}, ${player.y})</div><div class="c-muted" style="font-size:12px;">${escapeHtml(room.desc)}</div>`);
        if (room.npc) printMud(`<div class="c-bgreen" style="font-size:12px;">👤 NPC：${escapeHtml(room.npc)} (輸入 talk ${escapeHtml(room.npc)} 對話)</div>`);
        if (roomMonsters.length) {
            printMud('<div class="c-bred" style="font-weight:700;font-size:12px;margin-top:3px;">附近魔物：</div>');
            roomMonsters.forEach((m, i) => {
                const multTag = m.hpMult > 1 ? ` <span class="c-byellow">[HP×${m.hpMult.toLocaleString()}]</span>` : '';
                printMud(`<div style="font-size:12px;padding-left:8px;">${i + 1}. <span class="${m.cssClass}">[${m.tierLabel}] Lv.${m.level} ${escapeHtml(m.name)}</span>${multTag} — HP ${m.hp.toLocaleString()}/${m.maxHp.toLocaleString()}</div>`);
            });
        }
    }

    function cmdAsciiMap() {
        const lines = [];
        for (let dy = 3; dy >= -3; dy--) {
            let row = '';
            for (let dx = -3; dx <= 3; dx++) {
                const x = player.x + dx;
                const y = player.y + dy;
                if (x < MAP_MIN || x > MAP_MAX || y < MAP_MIN || y > MAP_MAX) row += '  × ';
                else if (dx === 0 && dy === 0) row += ' [@]';
                else if (LANDMARKS[`${x},${y}`]) row += ' [★]';
                else if (Math.abs(x) + Math.abs(y) > 16) row += '  # ';
                else if (Math.abs(x) + Math.abs(y) > 6) row += '  T ';
                else row += '  . ';
            }
            lines.push(row);
        }
        printMud(`<div class="mud-box font-mono-zmud" style="font-size:11px;white-space:pre;">${lines.join('\n')}\n圖例：[@]你 [★]地標 (.)荒原 (T)森林 (#)深淵 (×)邊界</div>`);
    }

    function checkLevelUp() {
        const c = CLASSES[player.cls] || CLASSES.warrior;
        let leveled = false;
        while (player.level < 100 && player.exp >= expForNextLevel(player.level)) {
            player.exp -= expForNextLevel(player.level);
            player.level++;
            player.statPoints += 2;
            const gMult = 1 + (player.classTier || 0) * 0.35;
            player.baseAtk = Math.round(player.baseAtk + c.growth.atk * gMult);
            player.baseMatk = Math.round(player.baseMatk + c.growth.matk * gMult);
            player.baseDef = Math.round(player.baseDef + c.growth.def * gMult);
            player.baseMaxHp = Math.round(player.baseMaxHp + c.growth.hp * gMult);
            player.baseMaxMp = Math.round(player.baseMaxMp + c.growth.mp * gMult);
            const t = getTotals();
            player.hp = t.maxHp;
            player.mp = t.maxMp;
            leveled = true;
            printMud(`<div class="c-byellow" style="font-weight:700;">🎉 升級了！目前等級：Lv.${player.level}（${getClassName()}專屬成長，+2 自由屬性點），全能力提升並完全恢復生命與魔力！</div>`);
        }
        if (leveled) playSfx('levelup');
    }

    function autoEquipBest(silent = false) {
        const prevActive = new Set(getActiveEquipmentSets(player.equipped).filter(s => s.active).map(s => s.setPrefix));
        let changed = 0;
        SLOT_ORDER.forEach(slot => {
            const cur = player.equipped[slot];
            let bestIdx = -1;
            let bestPow = calcGearPower(cur);
            player.inventory.forEach((item, idx) => {
                if (item.kind === 'gear' && item.slot === slot) {
                    let p = calcGearPower(item);
                    if (item.setPrefix) {
                        const sameCount = Object.values(player.equipped).filter(g => g && g.slot !== slot && g.setPrefix === item.setPrefix).length;
                        if (sameCount >= 3) p = Math.round(p * 1.45);
                        else if (sameCount >= 2) p = Math.round(p * 1.15);
                    }
                    if (p > bestPow) {
                        bestPow = p;
                        bestIdx = idx;
                    }
                }
            });
            if (bestIdx !== -1) {
                const newItem = player.inventory.splice(bestIdx, 1)[0];
                if (cur) player.inventory.push(cur);
                player.equipped[slot] = newItem;
                changed++;
                if (!silent) printMud(`<div class="c-bgreen" style="font-size:12px;padding-left:8px;">✨ [自動換裝] 穿戴 ${renderGearLine(newItem)}</div>`);
            }
        });
        if (!silent && changed > 0) announceSetCompletion(prevActive);
        return changed;
    }

    function processMonsterDefeat(m) {
        player.kills++;
        player.exp += m.exp;
        player.gold += m.gold;
        playSfx('kill');
        printMud(`<div class="c-bgreen" style="font-size:12px;">☠️ 擊殺 ${escapeHtml(m.name)}！獲得 EXP ${m.exp.toLocaleString()}、金幣 ${m.gold.toLocaleString()}</div>`);
        updateQuestProgress(m);
        if (Math.random() < 0.65) {
            const drop = generateGear(m.level, null, null, m.level >= 50);
            player.inventory.push(drop);
            playSfx('drop');
            printMud(`<div class="c-amber" style="font-size:12px;padding-left:8px;">🎁 掉落裝備：${renderGearLine(drop)}</div>`);
        }
        const skillDropChance = m.level >= 50 ? 0.32 : 0.18;
        if (Math.random() < skillDropChance) {
            const sk = generateSkill(m.level);
            const exists = player.skills.find(s => s.name === sk.name);
            if (!exists) {
                player.skills.push(sk);
                playSfx('drop');
                printMud(`<div class="c-bcyan" style="font-size:12px;padding-left:8px;">📘 領悟掉落技能捲軸：<span class="${sk.cssClass}">${escapeHtml(sk.name)}</span>！</div>`);
            }
        }
        checkLevelUp();
    }

    function tickBuffTurns() {
        if (player.buffDefTurns > 0) player.buffDefTurns--;
        if (player.buffKaiokenTurns > 0) {
            player.buffKaiokenTurns--;
            if (player.buffKaiokenTurns === 0) printMud('<span class="c-muted" style="font-size:11.5px;">🔥 界王拳持續時間結束，攻擊力恢復正常。</span>');
        }
        if (player.buffUltraTurns > 0) {
            player.buffUltraTurns--;
            if (player.buffUltraTurns === 0) printMud('<span class="c-muted" style="font-size:11.5px;">✨ 自在極意功 5 回合結束，全屬性數值回歸正常。</span>');
        }
    }

    function monstersCounterAttack() {
        if (!roomMonsters.length) return;
        const t = getTotals();
        const attacker = roomMonsters[0];
        const dmg = Math.max(1, attacker.atk - Math.round(t.def * 0.55));
        player.hp -= dmg;
        printMud(`<div class="c-bred" style="font-size:12px;">⬅️ ${escapeHtml(attacker.name)} 反擊造成 ${dmg.toLocaleString()} 點傷害！</div>`);
        tickBuffTurns();
        if (player.hp <= 0) {
            player.hp = Math.round(t.maxHp * 0.5);
            player.x = 0;
            player.y = 0;
            roomMonsters = [];
            stopAutoK();
            playSfx('error');
            printMud('<div class="c-bred" style="font-weight:700;">💀 你倒下了！已被傳送回中央水池並恢復 50% 生命。</div>');
        }
    }

    function dealDamageToTargets(rawBaseDmg, label, isSweep) {
        if (!roomMonsters.length) return;
        const t = getTotals();
        const hits = player.multiAttack.learned ? Math.min(10, player.multiAttack.level + 1) : 1;
        if (hits > 1) {
            printMud(`<div class="c-byellow" style="font-size:11.5px;font-weight:700;">⚡ 【多重攻擊 Lv.${player.multiAttack.level}】自動附加 ${hits} 連擊！</div>`);
        }
        for (let h = 0; h < hits; h++) {
            if (!roomMonsters.length) break;
            const isCrit = Math.random() * 100 < t.critChance;
            const critMult = isCrit ? 1.85 : 1.0;
            playSfx(isCrit ? 'crit' : 'hit');
            const targets = isSweep ? [...roomMonsters] : [roomMonsters[Math.min(combatTargetIdx, roomMonsters.length - 1)]];
            targets.forEach(m => {
                const dmg = Math.max(1, Math.round((rawBaseDmg - m.def * 0.3) * critMult));
                m.hp -= dmg;
                const hitTag = hits > 1 ? `#${h + 1}` : '';
                printMud(`<div style="font-size:12px;">⚔️ ${escapeHtml(label)}${hitTag} 命中 ${escapeHtml(m.name)} 造成 <span class="${isCrit ? 'c-byellow' : 'c-bred'}" style="font-weight:700;">${dmg.toLocaleString()}</span> 傷害${isCrit ? ' (暴擊!)' : ''}${isSweep ? ' [橫掃]' : ''}</div>`);
            });
            const alive = [];
            roomMonsters.forEach(m => {
                if (m.hp <= 0) processMonsterDefeat(m);
                else alive.push(m);
            });
            roomMonsters = alive;
        }
        if (player.multiAttack.learned) {
            player.multiAttack.prof += 8;
            if (player.multiAttack.level < 9 && player.multiAttack.prof >= player.multiAttack.maxProf) {
                player.multiAttack.prof = 0;
                player.multiAttack.level++;
                player.multiAttack.maxProf = Math.round(player.multiAttack.maxProf * 1.35);
                playSfx('levelup');
                printMud(`<div class="c-byellow" style="font-weight:700;font-size:12px;">🎊 「多重攻擊」熟練度突破，升至 Lv.${player.multiAttack.level}！</div>`);
            }
        }
        if (!roomMonsters.length) {
            tickBuffTurns();
            printMud('<div class="c-byellow" style="font-size:12px;font-weight:700;">🏆 區域內的魔物已全部清除！</div>');
            if (player.autoEquip) autoEquipBest(false);
        } else {
            monstersCounterAttack();
        }
    }

    function stopAutoK() {
        if (player) player.autoK = false;
        if (autoKTimer) { clearInterval(autoKTimer); autoKTimer = null; }
    }

    function toggleAutoK() {
        if (!player) return;
        if (player.autoK) {
            stopAutoK();
            printMud('<span class="c-muted" style="font-size:12px;">[Auto K] 已關閉自動持續攻擊。</span>');
        } else {
            player.autoK = true;
            printMud('<span class="c-bgreen" style="font-size:12px;font-weight:700;">[Auto K] 已啟動自動持續攻擊！</span>');
            if (autoKTimer) clearInterval(autoKTimer);
            autoKTimer = setInterval(() => {
                if (!player || !player.autoK) return stopAutoK();
                if (roomMonsters.length > 0) handleCommand('kill');
            }, 900);
        }
        saveGame(true);
        updateHUD();
    }

    function getShopOffers(room) {
        const key = `${player.x},${player.y},${player.level}`;
        if (!shopCache[key]) {
            const offers = [];
            for (let i = 0; i < 4; i++) {
                const lvOffset = Math.max(1, Math.min(100, player.level + (i - 1) * 2));
                offers.push(generateGear(lvOffset, room.shop, null, false));
            }
            shopCache[key] = offers;
        }
        return shopCache[key];
    }

    function cmdShop() {
        const room = getRoom(player.x, player.y);
        if (!room.shop) return printMud('<span class="c-bred">這裡沒有商店設施。</span>');
        if (room.shop === 'church') {
            return printMud('<div class="c-amber" style="font-size:12px;">⛪ 聖殿大教堂：輸入 <span class="c-byellow">pray</span> 可免費恢復全部生命與魔力。</div>');
        }
        printMud(`<div class="c-amber" style="font-weight:700;">🏪 ${escapeHtml(room.name)}（buy 編號 數量 / buy 物品+數量 / sell 編號 / sell all）：</div>`);
        if (room.shop === 'potion') {
            printMud('<div style="font-size:12px;padding-left:8px;">1. 治療藥水 (HP +80) — <span class="c-byellow">25 金幣</span></div><div style="font-size:12px;padding-left:8px;">2. 魔力藥水 (MP +50) — <span class="c-byellow">25 金幣</span></div>');
        } else {
            const offers = getShopOffers(room);
            offers.forEach((g, idx) => {
                printMud(`<div style="font-size:12px;padding-left:8px;">${idx + 1}. ${renderGearLine(g)} — <span class="c-byellow">${g.price.toLocaleString()} 金幣</span></div>`);
            });
        }
    }

    function cmdScore() {
        const r = RACES[player.race] || RACES.human;
        const c = CLASSES[player.cls] || CLASSES.warrior;
        const bs = player.baseStats || { str: 10, agi: 10, vit: 10, int: 10, luk: 10 };
        const t = getTotals();
        printMud(`<div class="mud-box font-mono-zmud" style="font-size:12px;">
            <div class="c-amber" style="font-weight:700;">📜 角色檔案：【${escapeHtml(player.title)}】${escapeHtml(player.name)} (Lv.${player.level})</div>
            <div>種族：${r.icon} ${r.name} (${r.en}) ｜ 職業：${c.icon} ${getClassName()}${player.classTier > 0 ? ` (${player.classTier}轉)` : ''} (${c.en})</div>
            <div>聲望值：<span class="c-bpurple">${player.rep.toLocaleString()}</span> ｜ 已完成任務：${player.completedQuests}</div>
            <div>基礎五維：STR ${bs.str} / AGI ${bs.agi} / VIT ${bs.vit} / INT ${bs.int} / LUK ${bs.luk}${player.statPoints > 0 ? ` <span class="c-byellow">(可配點 ${player.statPoints})</span>` : ''}</div>
            <div>戰鬥屬性：HP ${player.hp}/${t.maxHp} | MP ${player.mp}/${t.maxMp} | ATK ${t.atk} | MATK ${t.matk} | DEF ${t.def} | 暴擊 ${t.critChance}%</div>
            <div>金幣：${player.gold.toLocaleString()} ｜ 總擊殺：${player.kills.toLocaleString()}</div>
        </div>`);
    }

    function usePotion(target) {
        const idx = parseInt(target, 10) - 1;
        let pot = (!isNaN(idx) && player.inventory[idx]?.kind === 'potion')
            ? player.inventory[idx]
            : player.inventory.find(x => x.kind === 'potion' && (!target || x.name.includes(target)));
        if (!pot) return printMud('<span class="c-bred">背包中找不到對應的藥水。</span>');
        const t = getTotals();
        if (pot.healHp) {
            player.hp = Math.min(t.maxHp, player.hp + pot.healHp);
            printMud(`<span class="c-bgreen" style="font-size:12px;">🧪 飲用 ${escapeHtml(pot.name)}，恢復 ${pot.healHp} HP！（目前 ${player.hp}/${t.maxHp}）</span>`);
        }
        if (pot.healMp) {
            player.mp = Math.min(t.maxMp, player.mp + pot.healMp);
            printMud(`<span class="c-bcyan" style="font-size:12px;">💧 飲用 ${escapeHtml(pot.name)}，恢復 ${pot.healMp} MP！（目前 ${player.mp}/${t.maxMp}）</span>`);
        }
        playSfx('heal');
        pot.qty = (pot.qty || 1) - 1;
        if (pot.qty <= 0) player.inventory = player.inventory.filter(x => x.id !== pot.id);
        saveGame(true);
        updateHUD();
    }

    function handleCommand(rawInput) {
        const raw = String(rawInput || '').trim();
        if (!raw || !player) return;

        if (raw.toLowerCase().startsWith('ex+')) {
            const skillName = raw.slice(3).trim();
            if (!player.multiAttack.learned) return printMud('<span class="c-bred">你尚未向孫悟空習得「多重攻擊」！</span>');
            if (!roomMonsters.length) return printMud('<span class="c-muted" style="font-size:12px;">這裡沒有可攻擊的魔物。</span>');
            const sk = player.skills.find(s => s.name === skillName || s.name.includes(skillName));
            if (!sk) return printMud(`<span class="c-bred">找不到已習得技能「${escapeHtml(skillName)}」。</span>`);
            const hits = Math.min(10, player.multiAttack.level + 1);
            if (player.mp < sk.mpCost) { playSfx('error'); return printMud('<span class="c-bred">魔力不足！</span>'); }
            player.mp -= sk.mpCost;
            printMud(`<div class="c-byellow" style="font-weight:700;font-size:12px;">⚡ 發動【多重攻擊 Lv.${player.multiAttack.level}】EX+${escapeHtml(sk.name)}（${hits} 連擊）！</div>`);
            for (let i = 0; i < hits; i++) {
                if (!roomMonsters.length) break;
                dealDamageToTargets(getTotals().atk + sk.power, `EX+${sk.name}#${i + 1}`, hasPassiveSweepArmy());
            }
            player.multiAttack.prof += 8;
            if (player.multiAttack.level < 9 && player.multiAttack.prof >= player.multiAttack.maxProf) {
                player.multiAttack.prof = 0;
                player.multiAttack.level++;
                player.multiAttack.maxProf = Math.round(player.multiAttack.maxProf * 1.35);
                playSfx('levelup');
                printMud(`<div class="c-byellow" style="font-weight:700;font-size:12px;">🎊 「多重攻擊」熟練度突破，升至 Lv.${player.multiAttack.level}！</div>`);
            }
            saveGame(true);
            return updateHUD();
        }

        const parts = raw.split(/\s+/);
        const cmd = parts[0].toLowerCase();
        const rest = parts.slice(1).join(' ').trim();

        switch (cmd) {
            case 'n': case 's': case 'e': case 'w': {
                let nx = player.x, ny = player.y;
                if (cmd === 'n') ny++;
                if (cmd === 's') ny--;
                if (cmd === 'e') nx++;
                if (cmd === 'w') nx--;
                if (nx < MAP_MIN || nx > MAP_MAX || ny < MAP_MIN || ny > MAP_MAX) {
                    playSfx('error');
                    return printMud('<span class="c-bred">前方是世界盡頭的深淵，無法再前進。</span>');
                }
                player.x = nx;
                player.y = ny;
                spawnRoomMonsters();
                playSfx('step');
                cmdLook();
                saveGame(true);
                return updateHUD();
            }
            case 'home': {
                player.x = 0;
                player.y = 0;
                spawnRoomMonsters();
                playSfx('heal');
                printMud('<span class="c-bcyan" style="font-size:12px;">🌀 聖光傳送陣啟動，你返回了聖殿中央水池 (0, 0)。</span>');
                cmdLook();
                saveGame(true);
                return updateHUD();
            }
            case 'map':
                return cmdAsciiMap();
            case 'clear':
                document.getElementById('mud-log').innerHTML = '';
                return;
            case 'score': case 'stats': case 'st':
                return cmdScore();
            case 'add': {
                const stat = (parts[1] || '').toLowerCase();
                const qty = parseInt(parts[2], 10) || 1;
                if (!STAT_KEYS.some(s => s.key === stat)) {
                    return printMud('<span class="c-muted" style="font-size:12px;">用法：add [str|agi|vit|int|luk] [點數]</span>');
                }
                return allocateStat(stat, qty);
            }
            case 'look': case 'l':
                cmdLook();
                return updateHUD();
            case 'kill': case 'k': {
                if (!roomMonsters.length) return printMud('<span class="c-muted" style="font-size:12px;">這裡沒有魔物可以攻擊。</span>');
                if (rest) {
                    const idx = parseInt(rest, 10) - 1;
                    if (!isNaN(idx) && roomMonsters[idx]) combatTargetIdx = idx;
                }
                dealDamageToTargets(getTotals().atk, '普通攻擊', hasPassiveSweepArmy());
                saveGame(true);
                return updateHUD();
            }
            case 'autok':
                return toggleAutoK();
            case 'auto':
                if (rest.toLowerCase() === 'k') return toggleAutoK();
                break;
            case 'autoeq':
                player.autoEquip = !player.autoEquip;
                printMud(`<span class="c-bcyan" style="font-size:12px;">[系統] Auto EQ 已${player.autoEquip ? '開啟' : '關閉'}。</span>`);
                saveGame(true);
                return updateHUD();
            case 'use': case 'drink':
                return usePotion(rest);
            case 'cast': {
                const wk = player.wukongSkills || { kamehameha: 0, kaioken: 0, ultraInstinct: false };
                if (rest.includes('龜派氣功')) {
                    if (wk.kamehameha <= 0) return printMud('<span class="c-bred">尚未向孫悟空習得「龜派氣功」（需 Lv.10）！</span>');
                    if (!roomMonsters.length) return printMud('<span class="c-muted" style="font-size:12px;">這裡沒有目標魔物。</span>');
                    const mpCost = 20 + wk.kamehameha * 4;
                    if (player.mp < mpCost) { playSfx('error'); return printMud(`<span class="c-bred">魔力不足（需要 ${mpCost} MP）！</span>`); }
                    player.mp -= mpCost;
                    const dmg = Math.round(getTotals().matk * wk.kamehameha);
                    printMud(`<div class="ansi-art font-mono-zmud"><span class="c-bcyan">      ╭───╮</span>   <span class="c-byellow">★</span>  <span class="c-bcyan">═══════════════════════════════════╗</span>
<span class="c-bcyan">  (( (</span><span class="c-byellow"> ◉ </span><span class="c-bcyan">) )) ═══</span><span class="c-byellow">≫≫≫</span> <span class="tier-blue">龜 派 氣 功  K A M E H A M E H A !</span> <span class="c-bcyan">╬══▶</span>
<span class="c-bcyan">      ╰───╯</span>   <span class="c-byellow">★</span>  <span class="c-bcyan">═══════════════════════════════════╝</span></div>`);
                    printMud(`<div class="c-bcyan" style="font-weight:700;font-size:12px;">🌊 發射【龜派氣功 Lv.${wk.kamehameha}】直線能量波橫掃全場（魔法傷害×${wk.kamehameha}）！</div>`);
                    dealDamageToTargets(dmg, `龜派氣功 Lv.${wk.kamehameha}`, true);
                    saveGame(true);
                    return updateHUD();
                }
                if (rest.includes('界王拳')) {
                    if (wk.kaioken <= 0) return printMud('<span class="c-bred">尚未向孫悟空習得「界王拳」（需 Lv.20）！</span>');
                    const mpCost = 25 + wk.kaioken * 5;
                    if (player.mp < mpCost) { playSfx('error'); return printMud(`<span class="c-bred">魔力不足（需要 ${mpCost} MP）！</span>`); }
                    player.mp -= mpCost;
                    player.buffKaiokenTurns = 5;
                    playSfx('levelup');
                    printMud(`<div class="ansi-art font-mono-zmud"><span class="c-bred">   ▲   ▲   ▲</span>   <span class="c-byellow">⚡ 界 王 拳 × ${wk.kaioken} 倍 ⚡</span>   <span class="c-bred">▲   ▲   ▲</span>
<span class="c-bred">  ╱█╲ ╱█╲ ╱█╲</span>  <span class="tier-darkgold">紅 蓮 鬥 氣 爆 發 ！ 5 回 合 攻 擊 ×${wk.kaioken}</span>  <span class="c-bred">╱█╲ ╱█╲ ╱█╲</span>
<span class="c-bred"> ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓</span></div>`);
                    printMud(`<div class="c-bred" style="font-weight:700;font-size:12px;">🔥 發動【界王拳 Lv.${wk.kaioken}】！5 回合內攻擊力提升為 ${wk.kaioken} 倍！</div>`);
                    saveGame(true);
                    return updateHUD();
                }
                if (rest.includes('自在極意功')) {
                    if (!wk.ultraInstinct) return printMud('<span class="c-bred">尚未向孫悟空習得「自在極意功」（需 Lv.30）！</span>');
                    const mpCost = 60;
                    if (player.mp < mpCost) { playSfx('error'); return printMud(`<span class="c-bred">魔力不足（需要 ${mpCost} MP）！</span>`); }
                    player.mp -= mpCost;
                    player.buffUltraTurns = 5;
                    const tNow = getTotals();
                    player.hp = Math.min(tNow.maxHp, player.hp * 10);
                    playSfx('levelup');
                    printMud(`<div class="ansi-art font-mono-zmud"><span class="tier-white">  ✦  ✧  ★</span>  <span class="rainbow-text">自 在 極 意 功 • U L T R A   I N S T I N C T</span>  <span class="tier-white">★  ✧  ✦</span>
<span class="c-bcyan">  ╔══════════════════════════════════════════════════════════╗</span>
<span class="c-bcyan">  ║</span> <span class="tier-white">銀 輝 覺 醒</span>  <span class="c-byellow">全 屬 性 × 10 倍</span>  <span class="c-bpurple">( 持 續 5 回 合 )</span> <span class="c-bcyan">║</span>
<span class="c-bcyan">  ╚══════════════════════════════════════════════════════════╝</span></div>`);
                    printMud('<div class="c-byellow" style="font-weight:800;font-size:12.5px;">✨ 領悟神之領域【自在極意功】！5 回合內全屬性提升 10 倍！</div>');
                    saveGame(true);
                    return updateHUD();
                }
                const sk = player.skills.find(s => s.name === rest || s.name.includes(rest));
                if (!sk) return printMud(`<span class="c-bred">找不到技能「${escapeHtml(rest)}」。</span>`);
                if (player.mp < sk.mpCost) { playSfx('error'); return printMud('<span class="c-bred">魔力不足！</span>'); }
                player.mp -= sk.mpCost;
                if (sk.type === 'attack') {
                    if (!roomMonsters.length) {
                        player.mp += sk.mpCost;
                        return printMud('<span class="c-muted" style="font-size:12px;">沒有目標魔物。</span>');
                    }
                    dealDamageToTargets(getTotals().matk + sk.power, sk.name, hasPassiveSweepArmy());
                } else if (sk.type === 'heal') {
                    player.hp = Math.min(getTotals().maxHp, player.hp + sk.power);
                    playSfx('heal');
                    printMud(`<span class="c-bgreen" style="font-size:12px;">💚 施放 ${escapeHtml(sk.name)}，恢復 ${sk.power} HP！</span>`);
                } else {
                    player.buffDefTurns = 4;
                    player.buffDefBonus = Math.round(sk.power * 0.6);
                    playSfx('heal');
                    printMud(`<span class="c-bcyan" style="font-size:12px;">🛡️ 施放 ${escapeHtml(sk.name)}，DEF +${player.buffDefBonus} (4 回合)！</span>`);
                }
                saveGame(true);
                return updateHUD();
            }
            case 'rest': {
                const t = getTotals();
                player.hp = Math.min(t.maxHp, player.hp + Math.round(t.maxHp * 0.35));
                player.mp = Math.min(t.maxMp, player.mp + Math.round(t.maxMp * 0.35));
                playSfx('heal');
                printMud('<span class="c-bcyan" style="font-size:12px;">你稍作休息，恢復了部分生命與魔力。</span>');
                saveGame(true);
                return updateHUD();
            }
            case 'pray': {
                const room = getRoom(player.x, player.y);
                if (room.shop !== 'church') return printMud('<span class="c-bred">必須在聖殿大教堂 (0, 2) 才能祈禱。</span>');
                const t = getTotals();
                player.hp = t.maxHp;
                player.mp = t.maxMp;
                playSfx('heal');
                printMud('<span class="c-byellow" style="font-size:12px;">✨ 聖光降臨！你的生命與魔力已完全恢復。</span>');
                saveGame(true);
                return updateHUD();
            }
            case 'talk': {
                const room = getRoom(player.x, player.y);
                if (room.facility === 'quest' || rest.includes('任務牆')) {
                    if (player.x !== 1 || player.y !== 1) return printMud('<span class="c-muted" style="font-size:12px;">請先前往任務牆廣場 (1, 1) 與任務牆互動（或直接輸入 quest / 點擊右側「任務」分頁）。</span>');
                    printMud('<span class="c-amber" style="font-size:12px;">📋 你檢視了巨型橡木任務牆上的最新討伐懸賞：</span>');
                    return cmdQuest();
                }
                if (room.facility === 'advance' || rest.includes('轉職碑')) {
                    if (player.x !== -1 || player.y !== 1) return printMud('<span class="c-muted" style="font-size:12px;">請先前往聖殿轉職碑 (-1, 1) 瞻仰銘文（或直接輸入 advance 查看轉職條件）。</span>');
                    printMud('<span class="c-bpurple" style="font-size:12px;">🗿 青銅轉職碑發出低鳴，浮現你的職業晉升銘文：</span>');
                    return tryAdvanceClass(false);
                }
                if (player.x !== 0 || player.y !== 0) return printMud('<span class="c-muted" style="font-size:12px;">這裡沒有可對話的 NPC。</span>');
                if (player.level < 10) return printMud('<span class="c-amber" style="font-size:12px;">🐒 孫悟空：「小子，等你修煉到 <b>Lv.10</b> 再來找俺老孫傳授絕學吧！」</span>');
                const wk = player.wukongSkills || (player.wukongSkills = { kamehameha: 0, kaioken: 0, ultraInstinct: false });
                const msgs = [];
                if (!player.multiAttack.learned) {
                    player.multiAttack.learned = true;
                    player.multiAttack.level = 1;
                    msgs.push('⚡ 習得【多重攻擊 Lv.1】（每次攻擊自動附加連擊，無須額外指令）');
                }
                if (!hasPassiveSweepArmy()) {
                    player.passiveSkills.sweepArmy = true;
                    msgs.push('🌪️ 習得常駐被動【橫掃千軍】（每次攻擊自動波及全場魔物）');
                }
                if (player.level >= 10 && wk.kamehameha < 10) {
                    wk.kamehameha++;
                    msgs.push(`🌊 ${wk.kamehameha === 1 ? '習得' : '精進'}【龜派氣功 Lv.${wk.kamehameha}/10】（直線能量波，魔法傷害×${wk.kamehameha}）`);
                }
                if (player.level >= 20 && wk.kaioken < 10) {
                    wk.kaioken++;
                    msgs.push(`🔥 ${wk.kaioken === 1 ? '習得' : '精進'}【界王拳 Lv.${wk.kaioken}/10】（5回合內攻擊力×${wk.kaioken}倍）`);
                }
                if (player.level >= 30 && !wk.ultraInstinct) {
                    wk.ultraInstinct = true;
                    msgs.push('✨ 習得終極奧義【自在極意功】（5回合內全屬性提升10倍）');
                }
                if (msgs.length) {
                    playSfx('levelup');
                    printMud(`<div class="mud-box"><div class="c-byellow" style="font-weight:700;">🐒 孫悟空哈哈大笑：「好根骨！俺老孫傳你真傳！」</div>${msgs.map(m => `<div class="c-amber" style="font-size:12px;">${m}</div>`).join('')}</div>`);
                } else {
                    printMud('<span class="c-amber" style="font-size:12px;">🐒 孫悟空：「你已將俺老孫的絕學修煉至極致（Lv.20 界王拳、Lv.30 自在極意功），去吧！」</span>');
                }
                saveGame(true);
                return updateHUD();
            }
            case 'shop':
                return cmdShop();
            case 'buy': {
                const room = getRoom(player.x, player.y);
                if (!room.shop || room.shop === 'church') return printMud('<span class="c-bred">這裡無法購買商品。</span>');
                let target = rest, qty = 1;
                if (target.includes('+')) {
                    const sp = target.split('+');
                    target = sp[0].trim();
                    qty = Math.max(1, Math.min(99, parseInt(sp[1], 10) || 1));
                } else if (parts.length >= 3) {
                    target = parts[1];
                    qty = Math.max(1, Math.min(99, parseInt(parts[2], 10) || 1));
                }
                if (room.shop === 'potion') {
                    const cost = 25 * qty;
                    if (player.gold < cost) { playSfx('error'); return printMud('<span class="c-bred">金幣不足！</span>'); }
                    const isMp = target === '2' || target.includes('魔力');
                    const pName = isMp ? '魔力藥水' : '治療藥水';
                    player.gold -= cost;
                    const ex = player.inventory.find(x => x.kind === 'potion' && x.name === pName);
                    if (ex) ex.qty += qty;
                    else player.inventory.push({ id: nextId('pot'), kind: 'potion', name: pName, healHp: isMp ? 0 : 80, healMp: isMp ? 50 : 0, price: 25, qty });
                    playSfx('buy');
                    printMud(`<span class="c-bgreen" style="font-size:12px;">已購買 ${pName} ×${qty}（花費 ${cost} 金幣）。</span>`);
                } else {
                    const offers = getShopOffers(room);
                    const idx = Math.max(0, (parseInt(target, 10) || 1) - 1);
                    const offer = offers[idx] || offers.find(o => o.name.includes(target));
                    if (!offer) return printMud('<span class="c-bred">找不到該商品編號。</span>');
                    const cost = offer.price * qty;
                    if (player.gold < cost) { playSfx('error'); return printMud('<span class="c-bred">金幣不足！</span>'); }
                    player.gold -= cost;
                    for (let i = 0; i < qty; i++) player.inventory.push({ ...offer, id: nextId('eq') });
                    playSfx('buy');
                    printMud(`<span class="c-bgreen" style="font-size:12px;">已購買 ${renderGearLine(offer)} ×${qty}（花費 ${cost.toLocaleString()} 金幣）。</span>`);
                }
                saveGame(true);
                return updateHUD();
            }
            case 'sell': {
                if (rest.toLowerCase() === 'all') {
                    const gears = player.inventory.filter(x => x.kind === 'gear');
                    if (!gears.length) return printMud('<span class="c-muted" style="font-size:12px;">背包內沒有可賣出的未穿戴裝備。</span>');
                    const total = gears.reduce((s, g) => s + Math.max(5, Math.round(g.price * 0.6)), 0);
                    player.inventory = player.inventory.filter(x => x.kind !== 'gear');
                    player.gold += total;
                    playSfx('buy');
                    printMud(`<span class="c-byellow" style="font-size:12px;">💰 已賣出 ${gears.length} 件未穿戴裝備，獲得 ${total.toLocaleString()} 金幣！</span>`);
                    saveGame(true);
                    return updateHUD();
                }
                const idx = parseInt(rest, 10) - 1;
                const item = player.inventory[idx];
                if (!item || item.kind !== 'gear') {
                    return printMud('<span class="c-muted" style="font-size:12px;">提示：輸入 sell [裝備編號] 或 sell all 一鍵賣出所有未穿戴裝備。</span>');
                }
                const val = Math.max(5, Math.round(item.price * 0.6));
                player.inventory.splice(idx, 1);
                player.gold += val;
                playSfx('buy');
                printMud(`<span class="c-byellow" style="font-size:12px;">💰 已賣出 ${renderGearLine(item)}，獲得 ${val.toLocaleString()} 金幣！</span>`);
                saveGame(true);
                return updateHUD();
            }
            case 'inv': {
                printMud('<div class="c-amber" style="font-weight:700;font-size:12px;">🎒 背包物品：</div>');
                if (!player.inventory.length) return printMud('<div class="c-dim" style="font-size:12px;padding-left:8px;">空空如也</div>');
                player.inventory.forEach((item, i) => {
                    if (item.kind === 'gear') printMud(`<div style="font-size:12px;padding-left:8px;">${i + 1}. ${renderGearLine(item)}</div>`);
                    else printMud(`<div style="font-size:12px;padding-left:8px;">${i + 1}. ${escapeHtml(item.name)} ×${item.qty || 1}</div>`);
                });
                return;
            }
            case 'set': {
                const eqSets = getActiveEquipmentSets(player.equipped);
                if (!eqSets.length) return printMud('<span class="c-muted" style="font-size:12px;">目前未穿戴任何套裝部位（Lv.50+ 魔物與 forge 50+ 有機率掉落）。</span>');
                printMud('<div class="c-amber" style="font-weight:700;font-size:12px;">🌈 套裝統計：</div>');
                eqSets.forEach(s => {
                    printMud(`<div style="font-size:12px;padding-left:8px;"><span class="rainbow-text">${escapeHtml(s.setPrefix)}套裝 (${s.count}/4)</span> ${s.active ? `<span class="c-bgreen">已啟動：</span><span class="rainbow-text font-mono-zmud">${formatSetBonusText(s.bonus)}</span>` : '<span class="c-muted">未湊齊</span>'}</div>`);
                });
                return;
            }
            case 'eq': case 'equip': {
                if (rest === 'best' || rest === 'auto') {
                    const c = autoEquipBest(false);
                    if (!c) printMud('<span class="c-muted" style="font-size:12px;">目前穿戴已為最佳配置。</span>');
                    saveGame(true);
                    return updateHUD();
                }
                if (rest) {
                    const idx = parseInt(rest, 10) - 1;
                    const item = player.inventory[idx] || player.inventory.find(x => x.kind === 'gear' && x.name.includes(rest));
                    if (!item || item.kind !== 'gear') return printMud('<span class="c-bred">背包中找不到可穿戴的裝備。</span>');
                    const prevActive = new Set(getActiveEquipmentSets(player.equipped).filter(s => s.active).map(s => s.setPrefix));
                    player.inventory = player.inventory.filter(x => x.id !== item.id);
                    if (player.equipped[item.slot]) player.inventory.push(player.equipped[item.slot]);
                    player.equipped[item.slot] = item;
                    playSfx('buy');
                    printMud(`<span class="c-bgreen" style="font-size:12px;">已穿戴 ${renderGearLine(item)}</span>`);
                    announceSetCompletion(prevActive);
                    saveGame(true);
                    return updateHUD();
                }
                printMud('<div class="c-amber" style="font-weight:700;font-size:12px;">🛡️ 當前穿戴裝備：</div>');
                SLOT_ORDER.forEach(slot => {
                    const g = player.equipped[slot];
                    printMud(`<div style="font-size:12px;padding-left:8px;">${SLOT_LABELS[slot]}：${g ? renderGearLine(g) : '<span class="c-dim">未裝備</span>'}</div>`);
                });
                return;
            }
            case 'save':
                return saveGame(false);
            case 'forge': {
                const lv = parseInt(rest, 10) || player.level;
                const g = generateGear(lv, null, null, lv >= 50);
                player.inventory.push(g);
                playSfx('drop');
                printMud(`<div class="c-amber" style="font-size:12px;">🔨 [測試鍛造] 獲得 ${renderGearLine(g)}</div>`);
                saveGame(true);
                return updateHUD();
            }
            case 'spawn': {
                const lv = parseInt(rest, 10) || player.level;
                const m = generateMonster(lv);
                roomMonsters.push(m);
                const multTag = m.hpMult > 1 ? ` [HP×${m.hpMult.toLocaleString()}]` : '';
                printMud(`<div class="c-bred" style="font-size:12px;">👾 [測試召喚] Lv.${m.level} ${escapeHtml(m.name)}${multTag} (HP ${m.hp.toLocaleString()})</div>`);
                return updateHUD();
            }
            case 'learn': {
                const lv = parseInt(rest, 10) || player.level;
                const sk = generateSkill(lv);
                player.skills.push(sk);
                playSfx('drop');
                printMud(`<div class="c-bcyan" style="font-size:12px;">📘 [測試領悟] 習得 <span class="${sk.cssClass}">${escapeHtml(sk.name)}</span></div>`);
                saveGame(true);
                return updateHUD();
            }
            case 'quest': case 'q': {
                const sub = (parts[1] || '').toLowerCase();
                if (!sub || sub === 'list') return cmdQuest();
                if (sub === 'accept' || sub === 'a') return acceptQuest((parseInt(parts[2], 10) || 1) - 1);
                if (sub === 'claim' || sub === 'c' || sub === 'turnin') return claimQuest((parseInt(parts[2], 10) || 1) - 1);
                if (sub === 'abandon' || sub === 'drop') return abandonQuest((parseInt(parts[2], 10) || 1) - 1);
                if (sub === 'refresh' || sub === 'r') { refreshQuestBoard(false); saveGame(true); return updateHUD(); }
                return cmdQuest();
            }
            case 'qa':
                return acceptQuest((parseInt(rest, 10) || 1) - 1);
            case 'qc': case 'turnin':
                return claimQuest((parseInt(rest, 10) || 1) - 1);
            case 'advance': case 'class': {
                const confirm = rest.toLowerCase() === 'confirm' || rest.toLowerCase() === 'yes' || rest === '確認';
                return tryAdvanceClass(confirm);
            }
            case 'title': case 'titles':
                return cmdTitles();
            case 'rep': {
                const amt = parseInt(rest, 10) || 1000;
                addReputation(amt, '測試賞賜');
                saveGame(true);
                return updateHUD();
            }
            case 'help':
                return printMud(`<div class="mud-box" style="font-size:12px;">
                    <div class="c-amber" style="font-weight:700;">📖 《聖殿英雄傳說》指令手冊</div>
                    <div>角色：score / stats 查看檔案 ｜ title 查看稱號 ｜ add [str/agi/vit/int/luk] [點數]</div>
                    <div>移動：n / s / e / w ｜ home 回中央水池 ｜ map ASCII 地圖 ｜ look 環顧</div>
                    <div>任務：quest (q) 任務牆 (1,1) ｜ quest accept [編號] (qa) ｜ quest claim [編號] (qc/turnin) ｜ quest refresh</div>
                    <div>轉職：advance / class 查看轉職碑 (-1,1) ｜ advance confirm 確認轉職（需達標聲望/稱號/等級）</div>
                    <div>戰鬥：kill [編號] ｜ autok 自動攻擊 ｜ rest 休息 ｜ use [編號/藥水名] 喝藥 ｜ cast [技能名]</div>
                    <div>裝備：eq / eq [編號] / eq best ｜ autoeq ｜ inv 背包 ｜ set 套裝統計（<span class="rainbow-text">4件同前綴觸發套裝</span>）</div>
                    <div>商店：shop ｜ buy [編號] [數量] (或 buy 物品+數量) ｜ sell [編號] / sell all ｜ pray (教堂 0,2)</div>
                    <div>絕學：talk 孫悟空 (0,0 達 Lv.10) ｜ talk 任務牆 (1,1) ｜ talk 轉職碑 (-1,1) ｜ <span class="c-byellow font-mono-zmud">ex+已習得技能名稱</span></div>
                    <div>測試：forge [1-100] ｜ spawn [1-100] ｜ learn [1-100] ｜ rep [數值] ｜ save ｜ clear</div>
                </div>`);
            default:
                playSfx('error');
                return printMud(`<span class="c-muted" style="font-size:12px;">未知指令「${escapeHtml(cmd)}」，輸入 help 查看可用指令。</span>`);
        }
    }

    // 登入 / 註冊大廳
    let authMode = 'login';
    const authCard = document.getElementById('auth-card');
    const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');
    const regWrap = document.getElementById('register-char-wrap');
    const authSubmitBtn = document.getElementById('auth-submit-btn');
    const authMsg = document.getElementById('auth-message');

    function showAuthMsg(text, ok = false) {
        authMsg.textContent = text;
        authMsg.className = `auth-msg ${ok ? 'ok' : 'error'}`;
    }

    tabLogin.addEventListener('click', () => {
        authMode = 'login';
        tabLogin.classList.add('active');
        tabRegister.classList.remove('active');
        regWrap.classList.add('hidden');
        authCard.classList.remove('wide');
        authSubmitBtn.textContent = '進入聖殿世界';
        authMsg.classList.add('hidden');
    });
    tabRegister.addEventListener('click', () => {
        authMode = 'register';
        tabRegister.classList.add('active');
        tabLogin.classList.remove('active');
        regWrap.classList.remove('hidden');
        authCard.classList.add('wide');
        authSubmitBtn.textContent = '創造角色並進入聖殿世界';
        authMsg.classList.add('hidden');
        renderCharCreation();
    });

    document.getElementById('cc-roll-btn').addEventListener('click', rollCcStats);

    function enterGame(username) {
        currentUser = username;
        player = ensurePlayerLegacyFields(accounts[username].player);
        document.getElementById('auth-screen').classList.add('hidden');
        document.getElementById('game-root').classList.remove('hidden');
        document.getElementById('mud-log').innerHTML = '';
        const r = RACES[player.race] || RACES.human;
        const c = CLASSES[player.cls] || CLASSES.warrior;
        printMud(`<div class="c-amber" style="font-weight:700;font-size:13.5px;">歡迎回到《聖殿英雄傳說 (Legend of Sanctum)》，${escapeHtml(player.name)}（${r.name} • ${c.name}）！</div>`);
        printMud('<div class="c-muted" style="font-size:12px;">輸入 score 查看角色檔案，map 查看區域地圖，help 查看全部指令。提示：方向鍵 / WASD 可快速移動，↑↓ 可切換指令歷史。</div>');
        ensureQuestBoard();
        checkTitleUnlocks(true);
        spawnRoomMonsters();
        cmdLook();
        updateHUD();
        playSfx('levelup');
    }

    document.getElementById('auth-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('auth-user').value.trim();
        const pass = document.getElementById('auth-pass').value;
        const charName = document.getElementById('auth-charname').value.trim() || user;
        if (!user || !pass) return showAuthMsg('請輸入帳號與密碼。');
        const passHash = simpleHash(pass);

        if (authMode === 'register') {
            if (accounts[user]) return showAuthMsg('此帳號已被註冊，請直接登入或更換帳號。');
            const finalStats = getCcCombinedStats();
            accounts[user] = { passHash, player: createNewPlayer(charName, ccState.race, ccState.cls, finalStats) };
            persistAccounts();
            return enterGame(user);
        }
        if (!accounts[user] || accounts[user].passHash !== passHash) {
            return showAuthMsg('帳號不存在或密碼錯誤。');
        }
        return enterGame(user);
    });

    document.getElementById('btn-toggle-import').addEventListener('click', (e) => {
        const box = document.getElementById('import-box');
        box.classList.toggle('hidden');
        e.currentTarget.textContent = box.classList.contains('hidden') ? '展開' : '收合';
    });

    document.getElementById('btn-do-import').addEventListener('click', () => {
        try {
            const code = document.getElementById('import-code-input').value.trim();
            if (!code) return showAuthMsg('請先貼上存檔碼。');
            const parsed = decodeSavePayload(code);
            if (!parsed.user || !parsed.player) throw new Error('Invalid save');
            accounts[parsed.user] = { passHash: parsed.passHash || simpleHash('1234'), player: ensurePlayerLegacyFields(parsed.player) };
            persistAccounts();
            enterGame(parsed.user);
        } catch {
            showAuthMsg('存檔碼無效或已損毀，請確認後重試。');
        }
    });

    // 指令輸入與歷史記錄
    const cmdInput = document.getElementById('cmd-input');
    document.getElementById('cmd-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const val = cmdInput.value.trim();
        cmdInput.value = '';
        if (!val) return;
        if (cmdHistory[cmdHistory.length - 1] !== val) cmdHistory.push(val);
        if (cmdHistory.length > 50) cmdHistory.shift();
        cmdHistIdx = -1;
        handleCommand(val);
    });

    cmdInput.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp') {
            if (!cmdHistory.length) return;
            e.preventDefault();
            if (cmdHistIdx === -1) cmdHistIdx = cmdHistory.length - 1;
            else if (cmdHistIdx > 0) cmdHistIdx--;
            cmdInput.value = cmdHistory[cmdHistIdx];
        } else if (e.key === 'ArrowDown') {
            if (cmdHistIdx === -1) return;
            e.preventDefault();
            cmdHistIdx++;
            if (cmdHistIdx >= cmdHistory.length) {
                cmdHistIdx = -1;
                cmdInput.value = '';
            } else {
                cmdInput.value = cmdHistory[cmdHistIdx];
            }
        }
    });

    // 鍵盤快速移動（未輸入指令時）
    document.addEventListener('keydown', (e) => {
        if (!player) return;
        const tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
        if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
        if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') { e.preventDefault(); handleCommand('n'); }
        else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') { e.preventDefault(); handleCommand('s'); }
        else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); handleCommand('w'); }
        else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); handleCommand('e'); }
    });

    document.querySelectorAll('[data-cmd]').forEach(btn => {
        btn.addEventListener('click', () => handleCommand(btn.dataset.cmd));
    });

    // 右側分頁切換
    document.querySelectorAll('[data-side-tab]').forEach(tab => {
        tab.addEventListener('click', () => {
            activeSideTab = tab.dataset.sideTab;
            document.querySelectorAll('[data-side-tab]').forEach(t => t.classList.toggle('active', t === tab));
            ['status', 'quests', 'gear', 'skills', 'map'].forEach(name => {
                document.getElementById(`panel-${name}`).classList.toggle('hidden', name !== activeSideTab);
            });
            updateHUD();
        });
    });

    document.getElementById('btn-autok').addEventListener('click', toggleAutoK);
    document.getElementById('btn-autoeq').addEventListener('click', () => handleCommand('autoeq'));
    document.getElementById('btn-save-now').addEventListener('click', () => saveGame(false));
    document.getElementById('btn-sfx').addEventListener('click', () => {
        sfxEnabled = !sfxEnabled;
        updateSfxBtn();
        savePrefs();
        if (sfxEnabled) playSfx('buy');
    });

    document.getElementById('btn-logout').addEventListener('click', () => {
        stopAutoK();
        saveGame(true);
        currentUser = null;
        player = null;
        document.getElementById('game-root').classList.add('hidden');
        document.getElementById('auth-screen').classList.remove('hidden');
    });

    document.getElementById('theme-select').addEventListener('change', (e) => {
        applyTheme(e.target.value);
        savePrefs();
    });

    document.getElementById('btn-export-save').addEventListener('click', () => {
        if (!currentUser || !player) return;
        const payload = { user: currentUser, passHash: accounts[currentUser].passHash, player };
        document.getElementById('export-code-output').value = encodeSavePayload(payload);
        document.getElementById('modal-export').classList.remove('hidden');
    });

    document.getElementById('btn-close-export').addEventListener('click', () => {
        document.getElementById('modal-export').classList.add('hidden');
    });

    document.getElementById('btn-copy-export').addEventListener('click', async (e) => {
        const ta = document.getElementById('export-code-output');
        const btn = e.currentTarget;
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(ta.value);
            } else {
                ta.select();
                document.execCommand('copy');
            }
            const old = btn.textContent;
            btn.textContent = '✅ 已複製！';
            setTimeout(() => { btn.textContent = old; }, 1600);
            printMud('<span class="c-bgreen" style="font-size:12px;">[系統] 存檔碼已複製到剪貼簿！</span>');
        } catch {
            ta.select();
            printMud('<span class="c-amber" style="font-size:12px;">[系統] 已全選存檔碼，請按 Ctrl+C 手動複製。</span>');
        }
    });

    loadAccounts();
    loadPrefs();
    updateSfxBtn();
})();
