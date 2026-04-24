// Баланс жана маалыматтар
let userData = {
    som: 1000,
    points: 100000,
    completedTasks: 0,
    gameScore: 0
};

// Тапшырмалар тизмеси
let tasksData = [
    {
        id: 1,
        icon: "🌳",
        title: "1 дарак отургуз",
        description: "Өзүңүздүн корооңузда же токойдо 1 дарак отургузуңуз. Сүрөткө тартып жүктөңүз.",
        rewardSom: 150,
        rewardPoints: 40,
        completed: false
    },
    {
        id: 2,
        icon: "🗑️",
        title: "Көчөдөгү таштандыларды тазала",
        description: "Көчөдөн 20 таштанды чогултуп, таңгактап сүрөткө тартыңыз.",
        rewardSom: 200,
        rewardPoints: 50,
        completed: false
    },
    {
        id: 3,
        icon: "♻️",
        title: "10 пластик бөтөлкө чогулт",
        description: "10 пластик бөтөлкөнү чогултуп, сүрөтүн жүктөңүз.",
        rewardSom: 100,
        rewardPoints: 30,
        completed: false
    },
    {
        id: 4,
        icon: "💧",
        title: "Сууну үнөмдөө",
        description: "Сууну үнөмдөө боюнча видеотасма тартыңыз (мисалы, кранды жабуу, сугарууну тууралоо).",
        rewardSom: 120,
        rewardPoints: 35,
        completed: false
    },
    {
        id: 5,
        icon: "🌸",
        title: "Гүл отургуз",
        description: "Гүл көчөтүн отургузуп, сүрөтүн жүктөңүз.",
        rewardSom: 80,
        rewardPoints: 25,
        completed: false
    },
    {
        id: 6,
        icon: "📦",
        title: "Кагазды кайра иштетүүгө тапшыр",
        description: "Эски кагаз, картонду чогултуп, кайра иштетүү пунктуна тапшырып, чек же сүрөт жүктөңүз.",
        rewardSom: 180,
        rewardPoints: 45,
        completed: false
    },
    {
        id: 7,
        icon: "🚶",
        title: "Тазалоого катыш",
        description: "Суборботникке катышып, сүрөт же видео отчет жүктөңүз.",
        rewardSom: 250,
        rewardPoints: 60,
        completed: false
    },
    {
        id: 8,
        icon: "🔋",
        title: "Батарейкаларды тапшыр",
        description: "Колдонулган батарейкаларды атайын контейнерге тапшырып, сүрөтүн жүктөңүз.",
        rewardSom: 100,
        rewardPoints: 25,
        completed: false
    }
];

let currentTaskId = null;
let selectedFile = null;

// Тапшырмаларды көрсөтүү
function renderTasks() {
    const container = document.getElementById('tasksContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    tasksData.forEach(task => {
        const taskCard = document.createElement('div');
        taskCard.className = `task-card ${task.completed ? 'completed' : ''}`;
        taskCard.innerHTML = `
            <div class="task-header">
                <div class="task-icon">${task.icon}</div>
                <div class="task-info">
                    <div class="task-title">${task.title}</div>
                    <div class="task-desc">${task.description}</div>
                </div>
                <div class="task-rewards">
                    <span class="reward-badge som"><i class="fas fa-coins"></i> ${task.rewardSom} сом</span>
                    <span class="reward-badge"><i class="fas fa-star"></i> ${task.rewardPoints} упай</span>
                </div>
            </div>
            <div class="task-actions">
                ${!task.completed ? 
                    `<button class="task-btn" data-id="${task.id}"><i class="fas fa-camera"></i> Отчет жүктөө</button>` : 
                    `<div class="completed-badge"><i class="fas fa-check-circle"></i> Аткарылды</div>`
                }
            </div>
        `;
        container.appendChild(taskCard);
    });
    
    document.querySelectorAll('.task-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const taskId = parseInt(btn.dataset.id);
            openReportModal(taskId);
        });
    });
}

// Отчет модалын ачуу
function openReportModal(taskId) {
    currentTaskId = taskId;
    const task = tasksData.find(t => t.id === taskId);
    if (!task) return;
    
    const modalTaskName = document.getElementById('modalTaskName');
    const modalTaskReward = document.getElementById('modalTaskReward');
    if (modalTaskName) modalTaskName.innerHTML = `${task.icon} ${task.title}`;
    if (modalTaskReward) modalTaskReward.innerHTML = `${task.rewardSom} сом + ${task.rewardPoints} упай`;
    
    const reportModal = document.getElementById('reportModal');
    if (reportModal) reportModal.style.display = 'flex';
    
    selectedFile = null;
    const filePreview = document.getElementById('filePreview');
    const reportFile = document.getElementById('reportFile');
    if (filePreview) filePreview.innerHTML = '';
    if (reportFile) reportFile.value = '';
}

// Отчетту жүктөө жана тапшырманы бүтүрүү
function submitReport() {
    if (!currentTaskId) return;
    
    const fileInput = document.getElementById('reportFile');
    if (!fileInput || !fileInput.files || fileInput.files.length === 0) {
        alert('Сураныч, сүрөт же видео тандаңыз!');
        return;
    }
    
    const task = tasksData.find(t => t.id === currentTaskId);
    if (!task || task.completed) {
        alert('Бул тапшырма буга чейин аткарылган!');
        return;
    }
    
    task.completed = true;
    userData.som = (userData.som || 0) + task.rewardSom;
    userData.points = (userData.points || 0) + task.rewardPoints;
    userData.completedTasks = (userData.completedTasks || 0) + 1;
    
    if (typeof updateUI === 'function') {
        updateUI();
    } else {
        const balanceSom = document.getElementById('balanceSom');
        const balancePoints = document.getElementById('balancePoints');
        if (balanceSom) balanceSom.innerText = userData.som;
        if (balancePoints) balancePoints.innerText = userData.points;
    }
    
    const reportModal = document.getElementById('reportModal');
    if (reportModal) reportModal.style.display = 'none';
    
    showToast(`✅ "${task.title}" тапшырмасы аткарылды! +${task.rewardSom} сом, +${task.rewardPoints} упай`);
    renderTasks();
    
    localStorage.setItem('ecopay_tasks', JSON.stringify(tasksData));
    localStorage.setItem('ecopay_user', JSON.stringify(userData));
}

function showToast(message) {
    const toast = document.getElementById('successToast');
    if (!toast) return;
    const toastSpan = toast.querySelector('span');
    if (toastSpan) toastSpan.innerText = message;
    toast.style.display = 'flex';
    setTimeout(() => {
        toast.style.display = 'none';
    }, 3000);
}

function setupFileUpload() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('reportFile');
    
    if (!uploadArea) return;
    
    uploadArea.addEventListener('click', () => {
        if (fileInput) fileInput.click();
    });
    
    if (fileInput) {
        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                selectedFile = file;
                const preview = document.getElementById('filePreview');
                if (preview) {
                    preview.innerHTML = '';
                    if (file.type.startsWith('image/')) {
                        const img = document.createElement('img');
                        img.src = URL.createObjectURL(file);
                        img.style.maxWidth = '100%';
                        img.style.maxHeight = '150px';
                        img.style.borderRadius = '12px';
                        preview.appendChild(img);
                    } else if (file.type.startsWith('video/')) {
                        const video = document.createElement('video');
                        video.src = URL.createObjectURL(file);
                        video.controls = true;
                        video.style.maxWidth = '100%';
                        video.style.maxHeight = '150px';
                        preview.appendChild(video);
                    }
                    preview.innerHTML += `<p style="margin-top: 8px; font-size: 0.8rem;">📁 ${file.name}</p>`;
                }
            }
        });
    }
}

function closeModal() {
    const reportModal = document.getElementById('reportModal');
    if (reportModal) reportModal.style.display = 'none';
    selectedFile = null;
    const filePreview = document.getElementById('filePreview');
    const reportFile = document.getElementById('reportFile');
    if (filePreview) filePreview.innerHTML = '';
    if (reportFile) reportFile.value = '';
}

function loadSavedTasks() {
    const savedTasks = localStorage.getItem('ecopay_tasks');
    if (savedTasks) {
        const parsed = JSON.parse(savedTasks);
        parsed.forEach((savedTask, index) => {
            if (savedTask.completed && tasksData[index]) {
                tasksData[index].completed = savedTask.completed;
            }
        });
    }
    
    const savedUser = localStorage.getItem('ecopay_user');
    if (savedUser) {
        const parsedUser = JSON.parse(savedUser);
        userData.som = parsedUser.som || userData.som;
        userData.points = parsedUser.points || userData.points;
        userData.completedTasks = parsedUser.completedTasks || userData.completedTasks;
    }
}

// Дарак баалары
const plantCategories = [
    {
        name: "🌲 Ийне жалбырактуулар",
        items: [
            { name: "Карагай", price: 250 },
            { name: "Туя Смарагд (кичинекей)", price: 500 },
            { name: "Арча", price: 800 },
            { name: "Көгүш карагай", price: 3000 }
        ]
    },
    {
        name: "🍎 Мөмө-жемиш дарактары (Стандарттык көчөттөр)",
        items: [
            { name: "Алма (Превосход, Голден, Старкримсон)", price: "150-250" },
            { name: "Алмурут (Лесная красавица, Талгарка)", price: "200-300" },
            { name: "Өрүк (Ак-өрүк, Королевский)", price: "200-350" },
            { name: "Шабдалы (Чемпион, Нектарин)", price: "250-400" },
            { name: "Алча(Черешня, Вишня)", price: "250-450" },
            { name: "Кара өрүк (Слива)", price: "200-300" },
            { name: "Айва (Бий алма)", price: "250-400" }
        ]
    },
    {
        name: "🌰 Экзотика жана Жаңгак түрлөрү",
        items: [
            { name: "Жаңгак (Жергиликтүү)", price: "200-500" },
            { name: "Чандлер жаңгагы (Турция)", price: "600-1000" },
            { name: "Бадам (Миндаль)", price: "350-600" },
            { name: "Мисте (Фисташка)", price: "400-800"},
            { name: "Хурма / Королек", price: "400-700" },
            { name: "Инжир", price: "300-600" },
            { name: "Анар", price: "300-500" }
        ]
    },
    {
        name: "🍓 Мөмөлүү бадалдар (Ягоды)",
        items: [
            { name: "Малина (жөнөкөй)", price: 40 },
            { name: "Малина (Ремонтантная)", price: 100 },
            { name: "Смородина (Кара)", price: 180 },
            { name: "Крыжовник", price: 220 },
            { name: "Кулпунай (Альбион, ж.б сорттору)", price: "15-30" },
            { name: "Жүзүм (Дамский пальчик, Тайфи ж.б.)", price: "150-500" },
            { name: "Чычырканак(Облепиха)", price: "200-400" }
        ]
    },
    {
        name: "🌸 Гүлдөр",
        items: [
            { name: "Роза (ар кандай сорттор)", price: 200 },
            { name: "Гортензия", price: 1000 },
            { name: "Сирень (Сорттук)", price: 700 },
            { name: "Спирея", price: 450 },
            { name: "Самшит", price: 280 },
            { name: "Байчечекей", price: 90 },
            { name: "Кызгалдак", price: 50 },
            { name: "Наргиз", price: 80 }
        ]
    },
    {
        name: "🌳 Декоративдүү дарактар",
        items: [
            { name: "Кайың", price: 1000 },
            { name: "Клён", price: 2500 },
            { name: "Каштан", price: 1500 },
            { name: "Павловния", price: 500 },
            { name: "Тал (Ива плакучая)", price: 1000 },
            { name: "Липа", price: 2000 }
        ]
    }
];

// Компаниялар
const companies = [
    { name: "Эко-Пластик", address: "Бишкек, Ахунбаева 45", phone: "+996 700 123 456", wasteType: "Пластик, кагаз", priceKg: "Пластик 15 сом/кг, кагаз 8 сом/кг" }
];

function updateUI() {
    const elBalanceSom = document.getElementById("balanceSom");
    if (elBalanceSom) elBalanceSom.innerText = userData.som;
    const elBalancePoints = document.getElementById("balancePoints");
    if (elBalancePoints) elBalancePoints.innerText = userData.points;

    const elProfileSom = document.getElementById("profileSom") || document.getElementById("profileSomStat");
    if (elProfileSom) elProfileSom.innerText = userData.som;
    const elProfilePoints = document.getElementById("profilePoints") || document.getElementById("profilePointsStat");
    if (elProfilePoints) elProfilePoints.innerText = userData.points;
    const elCompletedCount = document.getElementById("completedTasksCount") || document.getElementById("completedTasksStat");
    if (elCompletedCount) elCompletedCount.innerText = userData.completedTasks;
    
    localStorage.setItem("ecopay_user", JSON.stringify(userData));
    if (typeof renderTasks === 'function') renderTasks();
}

function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(sec => sec.classList.remove('active-section'));
    const targetSection = document.getElementById(`${sectionId}-section`);
    if (targetSection) targetSection.classList.add('active-section');
    
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.querySelector(`.nav-btn[data-section="${sectionId}"]`);
    if (activeBtn) activeBtn.classList.add('active');
    
    if (sectionId === 'tasks') renderTasks();
    if (sectionId === 'prices') renderPrices();
    if (sectionId === 'recycle') renderCompanies();
}

function renderPrices() {
    const container = document.getElementById("pricesTable");
    if (!container) return;
    container.innerHTML = plantCategories.map(cat => {
        return `<div class="price-category"><h3 class="category-title">${cat.name}</h3><div class="price-list">` +
            cat.items.map((it, idx) => `<div class="price-item"><span class="number">${idx+1}.</span><span class="name">${it.name}</span><span class="price">${typeof it.price === 'number' ? it.price + ' сом' : it.price}</span></div>`).join('') +
            `</div></div>`;
    }).join('');
}

function renderCompanies() {
    const container = document.getElementById("companiesContainer");
    if (!container) return;
    container.innerHTML = companies.map(c => `<div class="company-card"><strong>🏢 ${c.name}</strong><br>📍 ${c.address}<br>📞 ${c.phone}<br>♻️ ${c.wasteType}<br>💵 ${c.priceKg}</div>`).join('');
}

// Сатуу системасы
const sellWasteBtn = document.getElementById("sellWasteBtn");
if (sellWasteBtn) {
    sellWasteBtn.addEventListener('click', () => {
        let type = document.getElementById("wasteType").value;
        let kg = parseFloat(document.getElementById("kgAmount").value);
        if (isNaN(kg) || kg <= 0) { alert("Килограмм туура эмес"); return; }
        let pricePerKg = type === 'plastic' ? 15 : (type === 'paper' ? 8 : 5);
        let total = kg * pricePerKg;
        userData.som += total;
        updateUI();
        const sellMessage = document.getElementById("sellMessage");
        if (sellMessage) sellMessage.innerText = `Сиз ${kg} кг саттыңыз, +${total} сом!`;
        const kgAmount = document.getElementById("kgAmount");
        if (kgAmount) kgAmount.value = '';
    });
}

// Оюн Drag & Drop
let sortGameScore = 0;
const garbageItems = [
    { text: '🍾 Пластик бөтөлкө', type: 'plastic' },
    { text: '📰 Кагаз', type: 'paper' },
    { text: '🥃 Айнек банка', type: 'glass' },
    { text: '🍎 Алма калдыгы', type: 'organic' },
    { text: '🥤 Пластик стакан', type: 'plastic' },
    { text: '📦 Картон куту', type: 'paper' }
];

function updateSortGame() {
    const sortScoreSpan = document.getElementById('sortScore');
    if (sortScoreSpan) sortScoreSpan.innerText = sortGameScore;
}

function setupSortGame() {
    const dragItem = document.getElementById('dragItem');
    const bins = document.querySelectorAll('.bin');
    
    function loadNewItem() {
        if (!dragItem) return;
        let item = garbageItems[Math.floor(Math.random() * garbageItems.length)];
        dragItem.innerText = item.text;
        dragItem.dataset.type = item.type;
    }
    
    if (dragItem) {
        dragItem.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', dragItem.dataset.type);
            e.dataTransfer.effectAllowed = 'copy';
        });
    }
    
    bins.forEach(bin => {
        bin.addEventListener('dragover', (e) => e.preventDefault());
        bin.addEventListener('dragenter', (e) => {
            e.preventDefault();
            bin.classList.add('drag-over');
        });
        bin.addEventListener('dragleave', () => {
            bin.classList.remove('drag-over');
        });
        bin.addEventListener('drop', (e) => {
            e.preventDefault();
            bin.classList.remove('drag-over');
            const wasteType = e.dataTransfer.getData('text/plain');
            const binType = bin.dataset.bin;
            
            if (wasteType === binType) {
                sortGameScore += 5;
                updateSortGame();
                alert('✅ Туура! +5 упай');
                loadNewItem();
            } else {
                alert('❌ Ката! Бул баштык туура эмес.');
            }
        });
    });
    
    loadNewItem();
}

const resetSortGameBtn = document.getElementById('resetSortGameBtn');
if (resetSortGameBtn) {
    resetSortGameBtn.addEventListener('click', () => {
        sortGameScore = 0;
        updateSortGame();
        alert('Оюн кайра башталды!');
    });
}

// ========== 2-ОЮН: ЭКО ВИКТОРИНА ==========
let quizScore = 0;
let currentQuizLocked = false;

const quizQuestions = [
    { question: 'Планетаны кызыткан негизги газ кайсы?', options: ['Кислород', 'Азот', 'Көмүр кычкыл газы', 'Суутек'], correct: 2 },
    { question: 'Кайсы материал эң көп убакыт бою табиятта ажырайт?', options: ['Кагаз', 'Пластик', 'Алма калдыгы', 'Жүгөрү'], correct: 1 },
    { question: 'Дарактар кайсы газды сиңирип алат?', options: ['Кислород', 'Көмүр кычкыл газы', 'Азот', 'Водород'], correct: 1 },
    { question: 'Кайра иштетүүнүн символу кайсы түс?', options: ['Кызыл', 'Жашыл', 'Сары', 'Көк'], correct: 1 },
    { question: '1 тонна кагазды кайра иштетүү канча даракты сактап калат?', options: ['5 дарак', '10 дарак', '17 дарак', '25 дарак'], correct: 2 },
    { question: 'Энергияны үнөмдөө үчүн кайсы лампаны колдонуу керек?', options: ['Лампа накаливания', 'LED лампа', 'Люминесценттик', 'Галоген'], correct: 1 }
];

let currentQuestion = 0;

function loadQuizQuestion() {
    const q = quizQuestions[currentQuestion];
    const quizQuestionEl = document.getElementById('quizQuestion');
    if (quizQuestionEl) quizQuestionEl.innerText = q.question;
    
    const optionsContainer = document.getElementById('quizOptions');
    if (!optionsContainer) return;
    optionsContainer.innerHTML = '';
    q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-opt';
        btn.innerText = opt;
        btn.dataset.correct = (idx === q.correct).toString();
        btn.addEventListener('click', () => checkQuizAnswer(btn, idx === q.correct));
        optionsContainer.appendChild(btn);
    });
    
    const quizFeedback = document.getElementById('quizFeedback');
    if (quizFeedback) quizFeedback.innerHTML = '';
    currentQuizLocked = false;
}

function checkQuizAnswer(btn, isCorrect) {
    if (currentQuizLocked) return;
    currentQuizLocked = true;
    
    const quizFeedback = document.getElementById('quizFeedback');
    if (isCorrect) {
        quizScore += 10;
        const quizScoreSpan = document.getElementById('quizScore');
        if (quizScoreSpan) quizScoreSpan.innerText = quizScore;
        if (quizFeedback) {
            quizFeedback.innerHTML = '✅ Туура жооп! +10 упай';
            quizFeedback.style.color = '#2e7d32';
        }
    } else {
        if (quizFeedback) {
            quizFeedback.innerHTML = '❌ Туура эмес. Туура жоопту тапканга аракет кыл!';
            quizFeedback.style.color = '#e53935';
        }
    }
    
    const allOpts = document.querySelectorAll('.quiz-opt');
    allOpts.forEach(opt => opt.classList.add('disabled'));
}

function nextQuestion() {
    currentQuestion = (currentQuestion + 1) % quizQuestions.length;
    loadQuizQuestion();
}

const nextQuizBtn = document.getElementById('nextQuizBtn');
if (nextQuizBtn) {
    nextQuizBtn.addEventListener('click', () => {
        nextQuestion();
    });
}

// ========== 3-ОЮН: ДАРАК ӨСТҮРҮҮ ==========
let treeGameScore = 0;
let treeGrowth = 0;
let treeActive = false;

const treeStages = [
    { emoji: '🌱', name: 'Үрөн', min: 0, max: 20 },
    { emoji: '🌿', name: 'Өсүмдүк', min: 20, max: 50 },
    { emoji: '🌳', name: 'Жаш дарак', min: 50, max: 80 },
    { emoji: '🌲', name: 'Чоң дарак', min: 80, max: 99 },
    { emoji: '🏆', name: 'Толук өскөн! 🎉', min: 100, max: 100 }
];

function updateTreeDisplay() {
    const percent = Math.min(100, Math.max(0, treeGrowth));
    const progressFill = document.getElementById('treeProgressFill');
    if (progressFill) progressFill.style.width = percent + '%';
    
    const treePercent = document.getElementById('treePercent');
    if (treePercent) treePercent.innerText = Math.floor(percent) + '%';
    
    const treeGameScoreSpan = document.getElementById('treeGameScore');
    if (treeGameScoreSpan) treeGameScoreSpan.innerText = treeGameScore;
    
    let currentStage = treeStages[0];
    for (let stage of treeStages) {
        if (percent >= stage.min && percent < stage.max) {
            currentStage = stage;
            break;
        }
        if (percent === 100) {
            currentStage = treeStages[treeStages.length - 1];
            break;
        }
    }
    
    const treeEmoji = document.getElementById('treeEmoji');
    const treeStageText = document.getElementById('treeStageText');
    if (treeEmoji) treeEmoji.innerText = currentStage.emoji;
    if (treeStageText) treeStageText.innerText = currentStage.name;
    
    const waterBtn = document.getElementById('waterTreeBtn');
    const fertilizeBtn = document.getElementById('fertilizeTreeBtn');
    
    if (percent >= 100) {
        if (waterBtn) waterBtn.disabled = true;
        if (fertilizeBtn) fertilizeBtn.disabled = true;
    } else if (treeActive) {
        if (waterBtn) waterBtn.disabled = false;
        if (fertilizeBtn) fertilizeBtn.disabled = false;
    } else {
        if (waterBtn) waterBtn.disabled = true;
        if (fertilizeBtn) fertilizeBtn.disabled = true;
    }
}

function waterTree() {
    if (!treeActive) return;
    if (treeGrowth >= 100) {
        alert('Дарак толук өскөн! Жаңы дарак отургузуңуз.');
        return;
    }
    let increase = 10 + Math.floor(Math.random() * 5);
    let newGrowth = Math.min(100, treeGrowth + increase);
    let gained = newGrowth - treeGrowth;
    treeGrowth = newGrowth;
    treeGameScore += 5;
    updateTreeDisplay();
    alert(`💧 Сугардыңыз! Дарак ${gained}% өстү. +5 упай`);
    
    if (treeGrowth >= 100) {
        treeGameScore += 50;
        updateTreeDisplay();
        alert('🎉 КУТТУКТАЙМ! Дарагыңыз толук өстү! +50 упай бонус!');
    }
}

function fertilizeTree() {
    if (!treeActive) return;
    if (treeGrowth >= 100) {
        alert('Дарак толук өскөн! Жаңы дарак отургузуңуз.');
        return;
    }
    let increase = 15 + Math.floor(Math.random() * 10);
    let newGrowth = Math.min(100, treeGrowth + increase);
    let gained = newGrowth - treeGrowth;
    treeGrowth = newGrowth;
    treeGameScore += 10;
    updateTreeDisplay();
    alert(`🌿 Жер семирттиңиз! Дарак ${gained}% өстү. +10 упай`);
    
    if (treeGrowth >= 100) {
        treeGameScore += 50;
        updateTreeDisplay();
        alert('🎉 КУТТУКТАЙМ! Дарагыңыз толук өстү! +50 упай бонус!');
    }
}

function plantNewTree() {
    treeGrowth = 0;
    treeActive = true;
    updateTreeDisplay();
    alert('🌱 Жаңы дарак отургузулду! Аны сугарып, жер семиртип өстүрүңүз.');
}

const waterTreeBtn = document.getElementById('waterTreeBtn');
const fertilizeTreeBtn = document.getElementById('fertilizeTreeBtn');
const plantNewTreeBtn = document.getElementById('plantNewTreeBtn');

if (waterTreeBtn) waterTreeBtn.addEventListener('click', waterTree);
if (fertilizeTreeBtn) fertilizeTreeBtn.addEventListener('click', fertilizeTree);
if (plantNewTreeBtn) plantNewTreeBtn.addEventListener('click', plantNewTree);

// Чатбот бөлүмү
let currentChatTask = "Бүгүн 1 дарак отургузуп, сүрөткө тарт.";

const getTaskBtn = document.getElementById("getTaskBtn");
if (getTaskBtn) {
    getTaskBtn.addEventListener('click', () => {
        const tasksArr = ["1 дарак отургуз (сүрөт)", "Көчөдөгү таштандыларды тазала (видео)", "2 пластик бөтөлкө чогулт", "Бакчага гүл отургуз"];
        let randomTask = tasksArr[Math.floor(Math.random() * tasksArr.length)];
        currentChatTask = randomTask;
        const chatDiv = document.getElementById("chatMessages");
        if (chatDiv) {
            chatDiv.innerHTML += `<div class="bot-msg">🤖 Жаңы тапшырма: ${randomTask}. Аткарып, видео отчет жүктөңүз!</div>`;
            chatDiv.scrollTop = chatDiv.scrollHeight;
        }
    });
}

const uploadTaskVideoBtn = document.getElementById("uploadTaskVideoBtn");
if (uploadTaskVideoBtn) {
    uploadTaskVideoBtn.addEventListener('click', () => {
        const currentTaskDesc = document.getElementById("currentTaskDesc");
        if (currentTaskDesc) currentTaskDesc.innerText = currentChatTask;
        const chatbotVideoModal = document.getElementById("chatbotVideoModal");
        if (chatbotVideoModal) chatbotVideoModal.style.display = "flex";
    });
}

const closeChatModal = document.querySelector(".close-chat-modal");
if (closeChatModal) {
    closeChatModal.addEventListener('click', () => {
        const chatbotVideoModal = document.getElementById("chatbotVideoModal");
        if (chatbotVideoModal) chatbotVideoModal.style.display = "none";
    });
}

const submitChatReportBtn = document.getElementById("submitChatReportBtn");
if (submitChatReportBtn) {
    submitChatReportBtn.addEventListener('click', () => {
        const chatVideoInput = document.getElementById("chatVideoInput");
        if (!chatVideoInput || !chatVideoInput.files || chatVideoInput.files.length === 0) {
            alert("Файл тандаңыз!");
            return;
        }
        userData.som += 80;
        userData.points += 25;
        userData.completedTasks++;
        updateUI();
        const chatMessages = document.getElementById("chatMessages");
        if (chatMessages) {
            chatMessages.innerHTML += `<div class="user-msg">✅ Отчет жүктөлдү! +80 сом, +25 упай</div>`;
        }
        const chatbotVideoModal = document.getElementById("chatbotVideoModal");
        if (chatbotVideoModal) chatbotVideoModal.style.display = "none";
        if (chatVideoInput) chatVideoInput.value = "";
    });
}

const resetProgressBtn = document.getElementById("resetProgressBtn");
if (resetProgressBtn) {
    resetProgressBtn.addEventListener('click', () => {
        userData = { som: 100, points: 50, completedTasks: 0, gameScore: 0 };
        tasksData.forEach(t => t.completed = false);
        updateUI();
        const gameScore = document.getElementById("gameScore");
        if (gameScore) gameScore.innerText = "0";
        alert("Прогресс башталды! Баштапкы 100 сом, 50 упай берилди.");
    });
}

// ========== POPOLIFE СТИЛИНДЕГИ ПРОФИЛЬ ФУНКЦИЯЛАРЫ ==========
function updateProfileUI() {
    const profileSomStat = document.getElementById("profileSomStat");
    if (profileSomStat) profileSomStat.innerText = userData.som;
    const profilePointsStat = document.getElementById("profilePointsStat");
    if (profilePointsStat) profilePointsStat.innerText = userData.points;
    const completedTasksStat = document.getElementById("completedTasksStat");
    if (completedTasksStat) completedTasksStat.innerText = userData.completedTasks;
    
    let treesCount = tasksData.filter(t => (t.title || '').includes("дарак") && t.completed).length;
    const treesPlantedStat = document.getElementById("treesPlantedStat");
    if (treesPlantedStat) treesPlantedStat.innerText = treesCount;
    
    let monthlyTarget = 10;
    let completedThisMonth = Math.min(userData.completedTasks, monthlyTarget);
    const completedThisMonthSpan = document.getElementById("completedThisMonth");
    if (completedThisMonthSpan) completedThisMonthSpan.innerText = completedThisMonth;
    let percent = (completedThisMonth / monthlyTarget) * 100;
    const monthlyProgress = document.getElementById("monthlyProgress");
    if (monthlyProgress) monthlyProgress.style.width = percent + "%";
}

const editProfileBtn = document.getElementById("editProfileBtn");
if (editProfileBtn) {
    editProfileBtn.addEventListener("click", () => {
        const editUserName = document.getElementById("editUserName");
        const editUserBio = document.getElementById("editUserBio");
        const editUserLocation = document.getElementById("editUserLocation");
        const userName = document.getElementById("userName");
        const userBio = document.getElementById("userBio");
        const userLocation = document.getElementById("userLocation");
        
        if (editUserName) editUserName.value = userName ? userName.innerText : "";
        if (editUserBio) editUserBio.value = userBio ? userBio.innerText : "";
        if (editUserLocation) editUserLocation.value = userLocation ? userLocation.innerText : "";
        
        const editProfileModal = document.getElementById("editProfileModal");
        if (editProfileModal) editProfileModal.style.display = "flex";
    });
}

const closeEditModal = document.querySelector(".close-edit-modal");
if (closeEditModal) {
    closeEditModal.addEventListener("click", () => {
        const editProfileModal = document.getElementById("editProfileModal");
        if (editProfileModal) editProfileModal.style.display = "none";
    });
}

const saveProfileBtn = document.getElementById("saveProfileBtn");
if (saveProfileBtn) {
    saveProfileBtn.addEventListener("click", () => {
        const editUserName = document.getElementById("editUserName");
        const editUserBio = document.getElementById("editUserBio");
        const editUserLocation = document.getElementById("editUserLocation");
        const userName = document.getElementById("userName");
        const userBio = document.getElementById("userBio");
        const userLocation = document.getElementById("userLocation");
        
        if (editUserName && userName) userName.innerText = editUserName.value;
        if (editUserBio && userBio) userBio.innerText = editUserBio.value;
        if (editUserLocation && userLocation) userLocation.innerText = editUserLocation.value;
        
        let profileData = { 
            name: editUserName ? editUserName.value : "", 
            bio: editUserBio ? editUserBio.value : "", 
            location: editUserLocation ? editUserLocation.value : "" 
        };
        localStorage.setItem("treePay_profile", JSON.stringify(profileData));
        
        const editProfileModal = document.getElementById("editProfileModal");
        if (editProfileModal) editProfileModal.style.display = "none";
        alert("Профиль жаңыртылды! 🌿");
    });
}

const avatarEdit = document.querySelector(".avatar-edit");
if (avatarEdit) {
    avatarEdit.addEventListener("click", () => {
        const avatarUpload = document.getElementById("avatarUpload");
        if (avatarUpload) avatarUpload.click();
    });
}

const avatarUpload = document.getElementById("avatarUpload");
if (avatarUpload) {
    avatarUpload.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                const avatarImg = document.getElementById("avatarImg");
                if (avatarImg) avatarImg.src = event.target.result;
                localStorage.setItem("treePay_avatar", event.target.result);
            }
            reader.readAsDataURL(file);
        }
    });
}

function loadSavedProfile() {
    let savedProfile = localStorage.getItem("treePay_profile");
    if (savedProfile) {
        let profile = JSON.parse(savedProfile);
        const userName = document.getElementById("userName");
        const userBio = document.getElementById("userBio");
        const userLocation = document.getElementById("userLocation");
        if (userName && profile.name) userName.innerText = profile.name;
        if (userBio && profile.bio) userBio.innerText = profile.bio;
        if (userLocation && profile.location) userLocation.innerText = profile.location;
    }
    let savedAvatar = localStorage.getItem("treePay_avatar");
    if (savedAvatar) {
        const avatarImg = document.getElementById("avatarImg");
        if (avatarImg) avatarImg.src = savedAvatar;
    }
}

const originalUpdateUI = updateUI;
window.updateUI = function() {
    originalUpdateUI();
    updateProfileUI();
};
updateUI = window.updateUI;

// Баштоо
function loadUser() {
    const saved = localStorage.getItem("ecopay_user");
    if(saved) userData = JSON.parse(saved);
    updateUI();
    renderPrices();
    renderCompanies();
    setupSortGame();
}

const navBtns = document.querySelectorAll('.nav-btn');
navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        showSection(btn.dataset.section);
    });
});

window.showSection = showSection;

// DOM толук жүктөлгөндө
document.addEventListener('DOMContentLoaded', () => {
    loadSavedTasks();
    renderTasks();
    setupFileUpload();
    loadSavedProfile();
    updateProfileUI();
    loadUser();
    loadQuizQuestion();
    plantNewTree();
    updateSortGame();
    
    const closeModalBtn = document.getElementById('closeModalBtn');
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
    
    const cancelReportBtn = document.getElementById('cancelReportBtn');
    if (cancelReportBtn) cancelReportBtn.addEventListener('click', closeModal);
    
    const submitReportBtn = document.getElementById('submitReportBtn');
    if (submitReportBtn) submitReportBtn.addEventListener('click', submitReport);
    
    window.addEventListener('click', (e) => {
        const reportModal = document.getElementById('reportModal');
        if (e.target === reportModal) closeModal();
    });
    
    if (document.getElementById('balanceSom')) {
        document.getElementById('balanceSom').innerText = userData.som;
        document.getElementById('balancePoints').innerText = userData.points;
    }
});