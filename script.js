// ------------------------- ГЛОБАЛЬНОЕ СОСТОЯНИЕ -------------------------
let gameState = {
    delegate: null, // страна, блок, интересы и тд
    countries: [], // все страны с их поддержкой/доверием
    npcs: [],
    draftClauses: { preamb: [], operat: [] },
    globalSupportPercent: 0,
    globalTrustPercent: 0,
    publicImage: 50,
    mediaPressure: 0,
    ngoSupport: 50,
    youthTrust: 50,
    communitySafety: 50,
    internationalSupport: 50,
    implementationQuality: 50,
    evidenceBonus: false,
    crisisActive: null,
    finalOutcome: null
};

// Данные стран (Hardline, Rights, Regional, Community)
const COUNTRIES_DATA = [
    { name: "Russia", bloc: "Sovereignty", support: 45, trust: 40, influence: 8, ideology: "hardline", regionGroup: "hardline" },
    { name: "China", bloc: "Sovereignty", support: 50, trust: 45, influence: 9, ideology: "hardline" },
    { name: "Iran", bloc: "Sovereignty", support: 40, trust: 35, influence: 6, ideology: "hardline" },
    { name: "Germany", bloc: "Rights & Prevention", support: 70, trust: 75, influence: 8, ideology: "rights" },
    { name: "Canada", bloc: "Rights & Prevention", support: 75, trust: 80, influence: 7, ideology: "rights" },
    { name: "France", bloc: "Rights & Prevention", support: 68, trust: 70, influence: 7, ideology: "rights" },
    { name: "Norway", bloc: "Rights & Prevention", support: 80, trust: 85, influence: 6, ideology: "rights" },
    { name: "Kyrgyzstan", bloc: "Regional Pragmatic", support: 60, trust: 55, influence: 5, ideology: "pragmatic" },
    { name: "Kazakhstan", bloc: "Regional Pragmatic", support: 58, trust: 52, influence: 5, ideology: "pragmatic" },
    { name: "Uzbekistan", bloc: "Regional Pragmatic", support: 55, trust: 50, influence: 4, ideology: "pragmatic" },
    { name: "Pakistan", bloc: "Regional Pragmatic", support: 48, trust: 42, influence: 6, ideology: "pragmatic" },
    { name: "Kenya", bloc: "Community-centered", support: 65, trust: 60, influence: 5, ideology: "community" },
    { name: "Brazil", bloc: "Community-centered", support: 62, trust: 58, influence: 7, ideology: "community" },
    { name: "South Africa", bloc: "Community-centered", support: 60, trust: 62, influence: 6, ideology: "community" },
    { name: "Indonesia", bloc: "Community-centered", support: 64, trust: 59, influence: 5, ideology: "community" }
];

const PLAYER_COUNTRIES = ["Kyrgyzstan", "Germany", "Canada", "Brazil", "Kenya", "Kazakhstan"]; 
const TOPICS = [
    "The role of educational institutions, communities, and families in preventing youth drug use and protecting vulnerable groups.",
    "Combating illicit drug trafficking as a source of financing for organized crime",
    "The role of digital platforms in drug prevention"
];
const NPC_TYPES = [
    { type: "Hardliner", country: "Russia", bloc: "Sovereignty", baseSupport: 40, flexibility: 20, influence: 7 },
    { type: "Pragmatist", country: "Kyrgyzstan", bloc: "Regional", baseSupport: 55, flexibility: 60, influence: 5 },
    { type: "Idealist", country: "Norway", bloc: "Rights", baseSupport: 80, flexibility: 40, influence: 6 },
    { type: "Technocrat", country: "Germany", bloc: "Rights", baseSupport: 70, flexibility: 50, influence: 7 },
    { type: "Silent Influencer", country: "China", bloc: "Sovereignty", baseSupport: 48, flexibility: 30, influence: 8 },
    { type: "Regional Advocate", country: "Kazakhstan", bloc: "Regional", baseSupport: 58, flexibility: 55, influence: 5 }
];

// Clauses
const PREAMB_CLAUSES = [
    "Recognizing the importance of prevention",
    "Concerned by the rise of drug-related risks among youth",
    "Emphasizing the role of families and educational institutions",
    "Recalling relevant UN conventions and resolutions"
];
const OPER_CLAUSES = [
    "Calls upon Member States to strengthen school-based prevention",
    "Encourages youth-led awareness campaigns",
    "Recommends cross-border information sharing",
    "Requests support for vulnerable communities",
    "Establishes digital outreach mechanisms",
    "Invites cooperation with civil society and families"
];

// ---------------------------------------------------------------
//  ИНИЦИАЛИЗАЦИЯ
// ---------------------------------------------------------------
function initGame() {
    // случайный делегат
    const randomCountry = PLAYER_COUNTRIES[Math.floor(Math.random() * PLAYER_COUNTRIES.length)];
    const countryObj = COUNTRIES_DATA.find(c => c.name === randomCountry);
    gameState.delegate = {
        country: randomCountry,
        flag: `🇺🇳`, 
        bloc: countryObj.bloc,
        position: "supportive of prevention-first approach",
        influence: 5,
        redLines: "no harm reduction without education",
        nationalInterests: "regional stability & youth welfare",
        secretObjective: "Gain support for community-based programs",
        allies: ["Germany","Norway"], opponents: ["Russia","China"]
    };
    // Клонируем страны с динамической поддержкой
    gameState.countries = COUNTRIES_DATA.map(c => ({...c, support: c.support, trust: c.trust}));
    // NPC
    gameState.npcs = NPC_TYPES.map(n => ({
        ...n,
        trust: 50 + Math.floor(Math.random()*30),
        support: n.baseSupport,
        personality: n.type
    }));
    // Обновляем глобальные проценты
    updateGlobalStats();
    // отображаем брифинг
    showBriefing();
}

function updateGlobalStats() {
    let totalSup = gameState.countries.reduce((acc,c) => acc + c.support, 0);
    gameState.globalSupportPercent = Math.floor(totalSup / gameState.countries.length);
    let totalTrust = gameState.countries.reduce((acc,c) => acc + c.trust, 0);
    gameState.globalTrustPercent = Math.floor(totalTrust / gameState.countries.length);
    document.getElementById('globalSupport').innerText = gameState.globalSupportPercent;
    document.getElementById('globalTrust').innerText = gameState.globalTrustPercent;
    document.getElementById('globalPublicImage').innerText = gameState.publicImage;
    document.getElementById('globalMediaPressure').innerText = gameState.mediaPressure;
}

function showBriefing() {
    const briefingDiv = document.getElementById('briefingContent');
    const d = gameState.delegate;
    briefingDiv.innerHTML = `
        <div class="briefing-item"><strong>Страна:</strong> ${d.country}</div>
        <div class="briefing-item"><strong>Комитет:</strong> UNODC</div>
        <div class="briefing-item"><strong>Тема:</strong> Preventing youth drug use through education & communities</div>
        <div class="briefing-item"><strong>Позиция:</strong> ${d.position}</div>
        <div class="briefing-item"><strong>Влияние:</strong> ${d.influence}</div>
        <div class="briefing-item"><strong>Блок:</strong> ${d.bloc}</div>
        <div class="briefing-item"><strong>Red lines:</strong> ${d.redLines}</div>
        <div class="briefing-item"><strong>National interests:</strong> ${d.nationalInterests}</div>
        <div class="briefing-item"><strong>Секретная цель:</strong> ${d.secretObjective}</div>
        <div class="briefing-item"><strong>Союзники:</strong> ${d.allies.join(', ')} | Противники: ${d.opponents.join(', ')}</div>
    `;
    switchScene('briefingScene');
}

function switchScene(sceneId) {
    document.querySelectorAll('.scene').forEach(sc => sc.classList.remove('active'));
    document.getElementById(sceneId).classList.add('active');
}

// SPEECH MECHANICS
function deliverSpeech() {
    const framings = ["Human-rights framing", "Security framing", "Community-based framing", "Diplomatic compromise"];
    const framing = prompt("Выберите стиль речи:\n1 - Human-rights\n2 - Security\n3 - Community-based\n4 - Diplomatic compromise", "1");
    let effect = 0;
    if (framing === "1") effect = +5;
    else if (framing === "2") effect = +3;
    else if (framing === "3") effect = +7;
    else effect = +4;
    // влияние на разные блоки
    gameState.countries.forEach(c => {
        if(c.ideology === "rights" && framing === "1") c.support += effect;
        else if(c.ideology === "hardline" && framing === "2") c.support += effect-1;
        else if(c.ideology === "community" && framing === "3") c.support += effect+2;
        else c.support += 1;
        c.support = Math.min(100, Math.max(10, c.support));
    });
    if(gameState.evidenceBonus) { 
        gameState.countries.forEach(c => c.support += 2);
        gameState.evidenceBonus = false;
    }
    updateGlobalStats();
    document.getElementById('speechFeedback').innerHTML = `✅ Выступление (${framings[parseInt(framing)-1] || "дипломатическое"}) усилило поддержку.`;
}

function raisePlacard() { alert("Вы подняли табличку. Председатель предоставил слово для Point of Information."); }
function pointOfInfo() { alert("Ваш вопрос по существу: Как делегация видит баланс между enforcement и prevention?"); }
function rightOfReply() { alert("Вы использовали право на ответ, опровергнув обвинения."); }
function sendNote() { alert("Записка отправлена соседней делегации. Дипломатический контакт улучшен."); }
function modCaucus() { alert("Moderated caucus: обсуждаем prevention mechanisms. +2 к поддержке всех стран."); gameState.countries.forEach(c => c.support += 2); updateGlobalStats();}
function unmodCaucus() { alert("Unmoderated caucus: неформальный обмен мнениями. +3 к доверию."); gameState.countries.forEach(c => c.trust += 3); updateGlobalStats();}
function supportMap() { alert(`Текущая карта поддержки:\n${gameState.countries.map(c=>`${c.name}: ${c.support}%`).join('\n')}`); }

// NPC lobby logic
function renderNPCs() {
    const container = document.getElementById('npcList');
    container.innerHTML = gameState.npcs.map((npc, idx) => `
        <div class="npc-card" data-idx="${idx}">
            <i class="fas fa-user-diplomat"></i><br>
            <strong>${npc.country}</strong> (${npc.type})<br>
            Support: ${npc.support}% | Trust: ${npc.trust}
        </div>
    `).join('');
    document.querySelectorAll('.npc-card').forEach(card => {
        card.addEventListener('click', (e) => {
            const idx = card.dataset.idx;
            openDialog(parseInt(idx));
        });
    });
}
const dialogTree = {
    "Hardliner": { options: ["Признайте важность суверенитета", "Предложите компромисс по контролю", "Атакуйте их позицию"], effects: [5, 3, -2] },
    "Pragmatist": { options: ["Обсудите взаимные выгоды", "Предложите пилотный проект", "Давление через союзников"], effects: [4,6,1] },
    "Idealist": { options: ["Подчеркните права человека", "Призовите к амбициозным целям", "Умерьте ожидания"], effects: [7,5,-1] }
};
function openDialog(idx) {
    const npc = gameState.npcs[idx];
    const typeKey = npc.type;
    const dialogDiv = document.getElementById('dialogModal');
    document.getElementById('dialogNPCName').innerText = `${npc.country} (${npc.type})`;
    document.getElementById('dialogText').innerText = `Делегат ${npc.country} ждет вашего ответа. Что вы предложите?`;
    const optsDiv = document.getElementById('dialogOptions');
    const tree = dialogTree[typeKey] || dialogTree["Pragmatist"];
    optsDiv.innerHTML = '';
    tree.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.innerText = opt;
        btn.onclick = () => {
            const effect = tree.effects[i];
            npc.support = Math.min(100, npc.support + effect);
            npc.trust = Math.min(100, npc.trust + (effect/2));
            updateGlobalStats();
            dialogDiv.classList.add('hidden');
            renderNPCs();
            alert(`Диалог завершен: поддержка ${npc.country} изменена на ${effect}%`);
        };
        optsDiv.appendChild(btn);
    });
    dialogDiv.classList.remove('hidden');
}
document.getElementById('closeDialogBtn').addEventListener('click', () => {
    document.getElementById('dialogModal').classList.add('hidden');
});

// Drafting room
function renderClausePool() {
    const preambDiv = document.getElementById('preambulatoryList');
    preambDiv.innerHTML = PREAMB_CLAUSES.map((cl, i) => `<div class="clause-item" data-type="pre" data-idx="${i}">${cl}</div>`).join('');
    const operDiv = document.getElementById('operativeList');
    operDiv.innerHTML = OPER_CLAUSES.map((cl, i) => `<div class="clause-item" data-type="op" data-idx="${i}">${cl}</div>`).join('');
    document.querySelectorAll('.clause-item').forEach(el => {
        el.addEventListener('click', () => {
            const type = el.dataset.type;
            const idx = parseInt(el.dataset.idx);
            const clauseText = type === 'pre' ? PREAMB_CLAUSES[idx] : OPER_CLAUSES[idx];
            if(type === 'pre') gameState.draftClauses.preamb.push(clauseText);
            else gameState.draftClauses.operat.push(clauseText);
            renderCurrentDraft();
            showPreview(clauseText);
        });
    });
}
function renderCurrentDraft() {
    const draftDiv = document.getElementById('draftClauses');
    draftDiv.innerHTML = `<strong>Преамбула:</strong><br>${gameState.draftClauses.preamb.map(p=>`• ${p}`).join('<br>') || "—"}<br><strong>Оперативная часть:</strong><br>${gameState.draftClauses.operat.map(o=>`• ${o}`).join('<br>') || "—"}`;
}
function showPreview(clause) {
    const previewDiv = document.getElementById('clausePreview');
    previewDiv.innerHTML = `📊 Предпросмотр влияния: +Germany support, +NGO approval, -Political feasibility (пример)`;
}
function saveDraft() { alert("Черновик резолюции сохранен! Он будет использован при голосовании."); }

// Media corner
const mediaQuestions = [
    { question: "Как ваша делегация обеспечит участие молодежи в профилактике?", options: ["Инклюзивные программы", "Только государственный контроль", "Партнерство с НПО"] },
    { question: "Не считаете ли вы, что репрессивные меры важнее?", options: ["Баланс необходим", "Приоритет профилактике", "Жесткие меры"] }
];
let mediaIndex = 0;
function loadMedia() {
    const q = mediaQuestions[mediaIndex % mediaQuestions.length];
    document.getElementById('mediaQuestion').innerHTML = `<i class="fas fa-quote-left"></i> ${q.question}`;
    const optsDiv = document.getElementById('mediaOptions');
    optsDiv.innerHTML = '';
    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = "action-btn";
        btn.innerText = opt;
        btn.onclick = () => {
            let effect = opt.includes("Инклюзивные") ? +8 : (opt.includes("Баланс")? +5 : -3);
            gameState.publicImage = Math.min(100, gameState.publicImage + effect);
            gameState.mediaPressure = Math.max(0, gameState.mediaPressure - 2);
            updateGlobalStats();
            document.getElementById('mediaFeedback').innerHTML = `Ответ принят. Public Image: ${gameState.publicImage}`;
            mediaIndex++;
            loadMedia();
        };
        optsDiv.appendChild(btn);
    });
}

// Outside / Human Consequence System
function loadPublicSpace() {
    const eventDiv = document.getElementById('publicEvent');
    eventDiv.innerHTML = `<i class="fas fa-users"></i> Youth representative спрашивает: "Как резолюция поможет уязвимым?"`;
    const choicesDiv = document.getElementById('publicChoices');
    choicesDiv.innerHTML = `
        <button class="action-btn" data-choice="support">Обещать финансирование программ</button>
        <button class="action-btn" data-choice="security">Сосредоточиться на правопорядке</button>
        <button class="action-btn" data-choice="dialog">Начать общественные слушания</button>
    `;
    document.querySelectorAll('[data-choice]').forEach(btn => {
        btn.onclick = (e) => {
            const choice = e.target.dataset.choice;
            if(choice === 'support') { gameState.youthTrust += 10; gameState.communitySafety += 5; }
            else if(choice === 'security') { gameState.youthTrust -= 5; gameState.mediaPressure += 8; }
            else { gameState.youthTrust += 5; gameState.internationalSupport += 5; }
            updateHumanConsequencesDisplay();
            alert("Влияние на общество обновлено!");
        };
    });
    updateHumanConsequencesDisplay();
}
function updateHumanConsequencesDisplay() {
    document.getElementById('humanConsequences').innerHTML = `
        🧑‍🎓 Youth Trust: ${gameState.youthTrust}<br>
        🏘️ Community Safety: ${gameState.communitySafety}<br>
        🌍 International Support: ${gameState.internationalSupport}
    `;
}
// Drug Map
function initMap() {
    document.querySelectorAll('.map-region').forEach(region => {
        region.addEventListener('click', () => {
            gameState.evidenceBonus = true;
            document.getElementById('mapBonus').innerHTML = "✅ Evidence Bonus активирован! Ваше следующее выступление получит дополнительную поддержку.";
            setTimeout(()=> { gameState.evidenceBonus = false; document.getElementById('mapBonus').innerHTML = "Бонус использован. Нажмите на регион для нового evidence."; }, 30000);
        });
    });
}
// Crisis System
const crisisList = [
    "Новый маршрут трафика обнаружен в Центральной Азии.",
    "Резкий рост употребления синтетических наркотиков среди молодежи.",
    "НПО публикует критический доклад о недостаточности prevention.",
    "Спонсор отказывается финансировать преамбулу.",
    "Утечка переговоров вызывает протесты."
];
function triggerCrisis() {
    const crisis = crisisList[Math.floor(Math.random() * crisisList.length)];
    document.getElementById('crisisEventDisplay').innerHTML = `<strong>⚠️ КРИЗИС:</strong> ${crisis}`;
    const responseDiv = document.getElementById('crisisResponse');
    responseDiv.innerHTML = `<button class="action-btn" data-resp="speech">Выступить с речью</button>
                             <button class="action-btn" data-resp="amend">Изменить резолюцию</button>
                             <button class="action-btn" data-resp="public">Публичное заявление</button>`;
    document.querySelectorAll('[data-resp]').forEach(btn => {
        btn.onclick = (e) => {
            const resp = e.target.dataset.resp;
            if(resp === 'speech') gameState.publicImage += 10;
            else if(resp === 'amend') gameState.globalTrustPercent += 5;
            else gameState.mediaPressure -= 5;
            updateGlobalStats();
            responseDiv.innerHTML = `Кризис урегулирован. Последствия: Public Image +${resp==='speech'?10:0}`;
        };
    });
}
// Final Voting
function startFinalVote() {
    switchScene('votingScene');
    let supportCount = gameState.countries.filter(c => c.support >= 60).length;
    let uncertain = gameState.countries.filter(c => c.support >=40 && c.support <60).length;
    let hostile = gameState.countries.filter(c => c.support < 40).length;
    document.getElementById('votingStats').innerHTML = `
        <p>✅ Co-sponsors committed: ${supportCount}</p>
        <p>❓ Uncertain: ${uncertain}</p>
        <p>⚔️ Hostile: ${hostile}</p>
    `;
    window.voteResultCallback = null;
}
function performVote(choice) {
    let finalSupport = gameState.globalSupportPercent;
    let passed = false;
    if(choice === 'for') passed = finalSupport >= 50;
    else if(choice === 'against') passed = false;
    else passed = finalSupport >= 40;
    const resultText = passed ? "РЕЗОЛЮЦИЯ ПРИНЯТА!" : "Резолюция отклонена.";
    let title = "Observer";
    const score = Math.floor((gameState.globalSupportPercent + gameState.publicImage) / 2);
    if(score>80) title="Best Delegate";
    else if(score>65) title="Resolution Architect";
    else if(score>50) title="Skilled Negotiator";
    document.getElementById('voteResult').innerHTML = `<h3>${resultText}</h3><p>Ваш итоговый титул: ${title}</p><button id="backToMenuBtn" class="action-btn">В главное меню</button>`;
    document.getElementById('backToMenuBtn')?.addEventListener('click', ()=> location.reload());
}
// Event Listeners & Tab switching
function setupEventListeners() {
    document.getElementById('startMissionBtn').onclick = () => initGame();
    document.getElementById('howToPlayBtn').onclick = () => document.getElementById('howToModal').classList.remove('hidden');
    document.getElementById('closeModalBtn').onclick = () => document.getElementById('howToModal').classList.add('hidden');
    document.getElementById('acceptBriefingBtn').onclick = () => {
        switchScene('hubScene');
        renderNPCs();
        renderClausePool();
        loadMedia();
        loadPublicSpace();
        initMap();
    };
    document.getElementById('deliverSpeechBtn').onclick = deliverSpeech;
    document.getElementById('raisePlacardBtn').onclick = raisePlacard;
    document.getElementById('pointOfInfoBtn').onclick = pointOfInfo;
    document.getElementById('rightOfReplyBtn').onclick = rightOfReply;
    document.getElementById('sendNoteBtn').onclick = sendNote;
    document.getElementById('modCaucusBtn').onclick = modCaucus;
    document.getElementById('unmodCaucusBtn').onclick = unmodCaucus;
    document.getElementById('supportMapBtn').onclick = supportMap;
    document.getElementById('openDraftBtn').onclick = () => alert("Перейдите во вкладку Drafting Room для составления резолюции.");
    document.getElementById('voteNowBtn').onclick = startFinalVote;
    document.getElementById('saveDraftBtn').onclick = saveDraft;
    document.getElementById('triggerCrisisBtn').onclick = triggerCrisis;
    document.getElementById('voteForBtn').onclick = () => performVote('for');
    document.getElementById('voteAgainstBtn').onclick = () => performVote('against');
    document.getElementById('voteAbstainBtn').onclick = () => performVote('abstain');
    // Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const tabId = btn.dataset.tab;
            document.getElementById(`${tabId}Tab`).classList.add('active');
        });
    });
}
setupEventListeners();
// стартовое меню активно
switchScene('mainMenu');