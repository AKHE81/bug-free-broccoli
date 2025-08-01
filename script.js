// Глобальные переменные
let currentUser = null;
let currentDepartment = null;
let tasks = []; // Массив всех заданий
let messages = []; // Массив сообщений
<<<<<<< HEAD
let globalMessages = []; // Глобальные сообщения для всех пользователей
=======
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c

// Этап 4 - Межвселенские возможности
let alternativeVersions = []; // Альтернативные версии пользователей
let contracts = []; // Смарт-контракты и договоры
let aiAssistant = null; // AI-ассистент
let notifications = []; // Уведомления и расписание
let easterEggs = []; // Пасхалки и секретные события
let userInventory = []; // Инвентарь пользователя
let blackMarket = []; // Чёрный рынок
let randomEvents = []; // Случайные события

// Данные отделов
const departments = {
    1: {
        name: "Исполнение решений",
        description: "Обработка и выполнение поручений от других отделов",
        icon: "🚂",
<<<<<<< HEAD
        accessPrice: 0, // Бесплатный доступ
        rewardPerTask: 100, // Награда за выполнение задания
        menu: [
            { id: "tasks", name: "Доступные задания", icon: "📋" },
=======
        accessPrice: 10000, // Стоимость доступа: 10,000 синкойнов
        rewardPerTask: 100, // Награда за выполнение задания
        menu: [
            { id: "tasks", name: "Мои задания", icon: "📋" },
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
            { id: "completed", name: "Выполненные", icon: "✅" },
            { id: "chat", name: "Чат отдела", icon: "💬" }
        ]
    },
    2: {
        name: "Учёт и технологии",
        description: "Создание заданий и управление системой",
        icon: "💻",
        accessPrice: 10000, // Стоимость доступа: 10,000 синкойнов
        rewardPerTask: 100, // Награда за каждое выполненное задание
        menu: [
            { id: "create-task", name: "Создать задание", icon: "➕" },
<<<<<<< HEAD
            { id: "all-tasks", name: "Все задания", icon: "📋" },
=======
            { id: "tasks", name: "Все задания", icon: "📋" },
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
            { id: "analytics", name: "Аналитика", icon: "📊" },
            { id: "chat", name: "Чат отдела", icon: "💬" }
        ]
    },
    3: {
        name: "Рынок",
        description: "Торговля и экономические операции",
        icon: "🛒",
        accessPrice: 10000, // Стоимость доступа: 10,000 синкойнов
<<<<<<< HEAD
        rewardPerTask: 150, // Награда за торговые операции
=======
        rewardPerTask: 100, // Награда за выполнение задания
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
        menu: [
            { id: "shop", name: "Магазин", icon: "🛍️" },
            { id: "inventory", name: "Инвентарь", icon: "🎒" },
            { id: "transactions", name: "Транзакции", icon: "💰" },
<<<<<<< HEAD
            { id: "trade-tasks", name: "Торговые задания", icon: "📊" },
=======
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
            { id: "chat", name: "Чат отдела", icon: "💬" }
        ]
    },
    4: {
        name: "Безопасность",
        description: "Охрана и защита организации",
        icon: "🛡️",
        accessPrice: 10000, // Стоимость доступа: 10,000 синкойнов
<<<<<<< HEAD
        rewardPerTask: 200, // Награда за обеспечение безопасности
=======
        rewardPerTask: 100, // Награда за выполнение задания
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
        menu: [
            { id: "incidents", name: "Инциденты", icon: "🚨" },
            { id: "patrols", name: "Патрули", icon: "👮" },
            { id: "reports", name: "Отчёты", icon: "📄" },
<<<<<<< HEAD
            { id: "security-tasks", name: "Задания безопасности", icon: "🛡️" },
=======
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
            { id: "chat", name: "Чат отдела", icon: "💬" }
        ]
    },
    5: {
        name: "Больница",
        description: "Медицинские услуги и лечение",
        icon: "🏥",
        accessPrice: 10000, // Стоимость доступа: 10,000 синкойнов
<<<<<<< HEAD
        rewardPerTask: 180, // Награда за медицинские услуги
=======
        rewardPerTask: 100, // Награда за выполнение задания
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
        menu: [
            { id: "appointments", name: "Запись на приём", icon: "📅" },
            { id: "services", name: "Услуги", icon: "💊" },
            { id: "patients", name: "Пациенты", icon: "👥" },
<<<<<<< HEAD
            { id: "medical-tasks", name: "Медицинские задания", icon: "🏥" },
=======
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
            { id: "chat", name: "Чат отдела", icon: "💬" }
        ]
    },
    6: {
        name: "Генеральные директоры",
        description: "Управление и стратегическое планирование",
        icon: "👔",
        restricted: true, // Отдел недоступен для обычных пользователей
        accessPrice: 10000000, // Стоимость доступа: 10 миллионов синкойнов
        rewardPerTask: 1000, // Награда за выполнение задания
        menu: [
            { id: "strategy", name: "Стратегия", icon: "🎯" },
            { id: "reports", name: "Отчёты", icon: "📊" },
            { id: "decisions", name: "Решения", icon: "⚖️" },
            { id: "alternatives", name: "Альтернативные версии", icon: "🌌" },
            { id: "contracts", name: "Смарт-контракты", icon: "📜" },
            { id: "ai-assistant", name: "AI-ассистент", icon: "🤖" },
            { id: "notifications", name: "Уведомления", icon: "🔔" },
            { id: "easter-eggs", name: "Пасхалки", icon: "🥚" },
            { id: "chat", name: "Чат отдела", icon: "💬" }
        ]
    },
    7: {
        name: "Суд",
        description: "Разрешение споров и правовые вопросы",
        icon: "⚖️",
        accessPrice: 10000, // Стоимость доступа: 10,000 синкойнов
        rewardPerTask: 1000, // Награда за выполнение задания
        menu: [
            { id: "cases", name: "Дела", icon: "📚" },
            { id: "hearings", name: "Заседания", icon: "🏛️" },
            { id: "verdicts", name: "Приговоры", icon: "🔨" },
            { id: "chat", name: "Чат отдела", icon: "💬" }
        ]
    }
};

<<<<<<< HEAD
// Функция для получения IP адреса пользователя
async function getUserIP() {
    try {
        const response = await fetch('https://api.ipify.org?format=json');
        const data = await response.json();
        return data.ip;
    } catch (error) {
        console.error('Ошибка получения IP:', error);
        return 'unknown';
    }
}

// Функция для сохранения IP адреса
async function saveUserIP(userId, username) {
    try {
        const ip = await getUserIP();
        const userData = {
            userId: userId,
            username: username,
            ip: ip,
            timestamp: new Date().toISOString()
        };
        
        // Сохраняем в localStorage для демонстрации
        // В реальном приложении это должно отправляться на сервер
        const existingIPs = JSON.parse(localStorage.getItem('sinklit_ips') || '[]');
        existingIPs.push(userData);
        localStorage.setItem('sinklit_ips', JSON.stringify(existingIPs));
        
        console.log('IP адрес сохранен:', userData);
    } catch (error) {
        console.error('Ошибка сохранения IP:', error);
    }
}

// Функция проверки автологина
function checkAutoLogin() {
    const savedUser = localStorage.getItem('sinklit_user');
    const savedIP = localStorage.getItem('sinklit_user_ip');
    
    if (savedUser && savedIP) {
        try {
            const user = JSON.parse(savedUser);
            const userIP = JSON.parse(savedIP);
            
            // Проверяем, что IP совпадает
            getUserIP().then(currentIP => {
                if (userIP.ip === currentIP) {
                    currentUser = user;
                    showDepartmentScreen();
                    return true;
                }
            });
        } catch (error) {
            console.error('Ошибка автологина:', error);
        }
    }
    return false;
}

=======
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
// Инициализация приложения
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
<<<<<<< HEAD
    // Загружаем сохраненные данные
    const savedUser = localStorage.getItem('sinklit_user');
    const savedMessages = localStorage.getItem('sinklit_messages');
    const savedGlobalMessages = localStorage.getItem('sinklit_global_messages');
    const savedTasks = localStorage.getItem('sinklit_tasks');
    
    if (savedMessages) {
        messages = JSON.parse(savedMessages);
    }
    
    if (savedGlobalMessages) {
        globalMessages = JSON.parse(savedGlobalMessages);
=======
    // Регистрируем Service Worker для PWA
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js')
                .then((registration) => {
                    console.log('SW registered: ', registration);
                })
                .catch((registrationError) => {
                    console.log('SW registration failed: ', registrationError);
                });
        });
    }
    
    // Загружаем сохранённые данные
    const savedUser = localStorage.getItem('sinklit_user');
    const savedTasks = localStorage.getItem('sinklit_tasks');
    const savedMessages = localStorage.getItem('sinklit_messages');
    
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showDepartmentScreen();
        updateUserInfo();
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
    }
    
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
    
<<<<<<< HEAD
    // Проверяем автологин
    if (savedUser) {
        try {
            currentUser = JSON.parse(savedUser);
            
            // Проверяем IP для автологина
            const savedIP = localStorage.getItem('sinklit_user_ip');
            if (savedIP) {
                const userIP = JSON.parse(savedIP);
                getUserIP().then(currentIP => {
                    if (userIP.ip === currentIP) {
                        // Автологин успешен
                        showDepartmentScreen();
                        showNotification(`Добро пожаловать обратно, ${currentUser.username}!`, 'success');
                    } else {
                        // IP изменился, показываем экран регистрации
                        showRegistrationScreen();
                        showNotification('IP адрес изменился. Пожалуйста, войдите снова.', 'warning');
                    }
                });
            } else {
                // Нет сохраненного IP, показываем экран регистрации
                showRegistrationScreen();
            }
        } catch (error) {
            console.error('Ошибка загрузки пользователя:', error);
            showRegistrationScreen();
        }
    } else {
        // Нет сохраненного пользователя
        showRegistrationScreen();
    }
    
    // Настройка обработчиков событий
    setupEventListeners();
    
    // Инициализация AI ассистента
    initializeAIAssistant();
    
    // Инициализация случайных событий
    initializeRandomEvents();
    
    console.log('Sinklit инициализирован');
}

function setupEventListeners() {
    // Регистрация
    document.getElementById('registration-form').addEventListener('submit', handleRegistration);
    
    // Выбор отдела
    document.querySelectorAll('.department-card').forEach(card => {
        card.addEventListener('click', () => {
            const departmentId = parseInt(card.dataset.department);
            selectDepartment(departmentId);
        });
    });
    
    // Кнопка выхода
    document.getElementById('logout-btn').addEventListener('click', handleLogout);
    
    // Кнопка "Назад к отделам"
    document.getElementById('back-to-departments').addEventListener('click', () => {
        showDepartmentScreen();
    });
    
    // Кнопка профиля
    document.getElementById('profile-btn').addEventListener('click', () => {
        showProfileScreen();
    });
    
    // Кнопка смены аватара
    document.getElementById('change-avatar-btn').addEventListener('click', () => {
        changeAvatar();
    });
    
    // Переключение истории
    document.getElementById('toggle-story').addEventListener('click', toggleStory);
    
    // Ввод в чате
    document.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && e.target.id === 'chat-message-input') {
            sendMessage();
        }
    });
    
    // Режим разработчика (консольная команда)
    window.enableDeveloperMode = enableDeveloperMode;
    window.createUser75 = createUser75;
=======
    if (savedMessages) {
        messages = JSON.parse(savedMessages);
    }
    
    // Этап 4 - Загружаем данные
    const savedAlternatives = localStorage.getItem('sinklit_alternatives');
    if (savedAlternatives) {
        alternativeVersions = JSON.parse(savedAlternatives);
    }
    
    const savedContracts = localStorage.getItem('sinklit_contracts');
    if (savedContracts) {
        contracts = JSON.parse(savedContracts);
    }
    
    const savedNotifications = localStorage.getItem('sinklit_notifications');
    if (savedNotifications) {
        notifications = JSON.parse(savedNotifications);
    }
    
    const savedEasterEggs = localStorage.getItem('sinklit_easter_eggs');
    if (savedEasterEggs) {
        easterEggs = JSON.parse(savedEasterEggs);
    }
    
    const savedUserInventory = localStorage.getItem('sinklit_user_inventory');
    if (savedUserInventory) {
        userInventory = JSON.parse(savedUserInventory);
    }
    
    // Инициализируем AI-ассистента
    initializeAIAssistant();
    
    // Инициализируем случайные события
    initializeRandomEvents();
    
    // Обработчики событий
    setupEventListeners();
}

function setupEventListeners() {
    // Форма регистрации
    const registrationForm = document.getElementById('registration-form');
    if (registrationForm) {
        registrationForm.addEventListener('submit', handleRegistration);
    }

    // Кнопка выхода
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }

    // Кнопка возврата к отделам
    const backBtn = document.getElementById('back-to-departments');
    if (backBtn) {
        backBtn.addEventListener('click', showDepartmentScreen);
    }

    // Кнопка переключения истории
    const toggleStoryBtn = document.getElementById('toggle-story');
    if (toggleStoryBtn) {
        toggleStoryBtn.addEventListener('click', toggleStory);
    }

    // Карточки отделов
    const departmentCards = document.querySelectorAll('.department-card');
    departmentCards.forEach(card => {
        card.addEventListener('click', () => {
            const departmentId = card.getAttribute('data-department');
            const department = departments[departmentId];
            
            // Проверяем, был ли уже выбран какой-либо отдел
            const hasVisitedAnyDepartment = currentUser.departments && currentUser.departments.length > 0;
            const isFirstTime = !currentUser.departments || !currentUser.departments.includes(departmentId);
            
            // Если это первый выбор любого отдела - бесплатно
            if (!hasVisitedAnyDepartment) {
                selectDepartment(departmentId);
                return;
            }
            
            // Если уже был в каком-то отделе - проверяем платный доступ
            const currentBalance = currentUser ? currentUser.balance : 0;
            const accessPrice = department.accessPrice || 10000; // По умолчанию 10,000
            const remaining = accessPrice - currentBalance;
            
            if (currentBalance >= accessPrice) {
                // Показываем диалог подтверждения покупки
                showAccessConfirmation(departmentId, department);
            } else {
                showNotification(`🚫 Этот вагон вам закрыт! Необходимо ${accessPrice.toLocaleString()} синкойнов. У вас: ${currentBalance.toLocaleString()}. Не хватает: ${remaining.toLocaleString()} синкойнов.`, 'warning');
            }
        });
    });
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
}

// Обработка регистрации
async function handleRegistration(event) {
    event.preventDefault();
    
<<<<<<< HEAD
    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    
    if (!username || !email || !password) {
        showNotification('Пожалуйста, заполните все поля', 'error');
        return;
    }
    
    if (username.length < 3) {
        showNotification('Имя пользователя должно содержать минимум 3 символа', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Пароль должен содержать минимум 6 символов', 'error');
        return;
    }
    
    try {
        // Создаем нового пользователя
        const userId = generateUserId();
        
        // Проверяем специальный email
        const isSpecialEmail = email === 'akhe1311@gmail.com';
        const initialBalance = isSpecialEmail ? 50000 : 0; // 50,000 для специального email, 0 для остальных
        
        const newUser = {
            id: userId,
            username: username,
            email: email,
            balance: initialBalance, // Начальный баланс
            department: null,
            departments: [], // Массив доступных отделов
            accessHistory: [], // История покупок доступа
            profile: {
                avatar: null,
                bio: '',
                joinDate: new Date().toISOString()
            },
            inventory: [], // Инвентарь пользователя
            achievements: [], // Достижения
            vipStatus: false, // VIP статус
            createdAt: new Date().toISOString()
        };
        
        // Сохраняем пользователя
        currentUser = newUser;
        localStorage.setItem('sinklit_user', JSON.stringify(newUser));
        
        // Сохраняем IP адрес
        const ip = await getUserIP();
        const userIP = { ip: ip, timestamp: new Date().toISOString() };
        localStorage.setItem('sinklit_user_ip', JSON.stringify(userIP));
        
        // Сохраняем IP в общий список
        await saveUserIP(userId, username);
        
        // Показываем уведомление об успешной регистрации
        if (isSpecialEmail) {
            showNotification(`🎉 Добро пожаловать в Синклит, ${username}! У вас 50,000 синкойнов!`, 'success');
        } else {
            showNotification(`🎉 Добро пожаловать в Синклит, ${username}! Начните с отдела "Исполнение решений"!`, 'success');
        }
        
        // Переходим к выбору отдела
        setTimeout(() => {
            showDepartmentScreen();
        }, 1500);
        
    } catch (error) {
        console.error('Ошибка регистрации:', error);
        showNotification('Произошла ошибка при регистрации', 'error');
=======
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        // Генерируем уникальный двухзначный ID
        const userId = generateUserId();
        
        // Проверяем специальные условия
        const isVIP = userId === '75';
        const isSpecialEmail = email === 'akhe1311@gmail.com';
        
        // Определяем начальный баланс
        let initialBalance = 0;
        if (isVIP) {
            initialBalance = 20000000; // 20 миллионов для ID 75
        } else if (isSpecialEmail) {
            initialBalance = 50000; // 50 тысяч для специального email
        }
        
        // Создаём пользователя
        currentUser = {
            id: userId,
            username: username,
            email: email,
            balance: initialBalance,
            department: null,
            departments: [], // Массив выбранных отделов
            createdAt: new Date().toISOString()
        };

        // Сохраняем в localStorage (в реальном приложении - в базу данных)
        localStorage.setItem('sinklit_user', JSON.stringify(currentUser));
        
        // Показываем экран выбора отдела
        showDepartmentScreen();
        updateUserInfo();
        
        // Показываем уведомление об успешной регистрации
        if (isVIP) {
            showNotification(`🎉 Добро пожаловать в Sinklit! Ваш ID: ${userId}. У вас 20,000,000 синкойнов!`, 'success');
            console.log('VIP пользователь создан с балансом:', currentUser.balance);
        } else if (isSpecialEmail) {
            showNotification(`🎉 Добро пожаловать в Sinklit! Ваш ID: ${userId}. У вас 50,000 синкойнов!`, 'success');
            console.log('Специальный пользователь создан с балансом:', currentUser.balance);
        } else {
            showNotification(`Добро пожаловать в Sinklit! Ваш ID: ${userId}`, 'success');
        }
        
    } catch (error) {
        showNotification('Ошибка при регистрации', 'error');
        console.error('Registration error:', error);
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
    }
}

// Генерация уникального двухзначного ID
function generateUserId() {
    const usedIds = JSON.parse(localStorage.getItem('used_ids') || '[]');
    let userId;
    
    do {
        userId = Math.floor(Math.random() * 90) + 10; // 10-99
    } while (usedIds.includes(userId));
    
    usedIds.push(userId);
    localStorage.setItem('used_ids', JSON.stringify(usedIds));
    
    return userId.toString();
}

// Функция для создания пользователя с ID 75 (для тестирования)
function createUser75() {
    const user75 = {
        id: '75',
        username: 'VIP_User_75',
        email: 'vip75@sinklit.com',
        balance: 20000000, // 20 миллионов синкойнов
        department: null,
        departments: [],
        createdAt: new Date().toISOString()
    };
    
    localStorage.setItem('sinklit_user', JSON.stringify(user75));
    currentUser = user75;
    
    showDepartmentScreen();
    updateUserInfo();
    showNotification('🎉 VIP пользователь с ID 75 создан! У вас 20,000,000 синкойнов!', 'success');
}

// Добавляем функции в глобальную область для тестирования
window.createUser75 = createUser75;

// Функция для активации режима разработчика
function enableDeveloperMode() {
    localStorage.setItem('sinklit_developer', 'true');
    showVIPButtonForDeveloper();
    showNotification('🔧 Режим разработчика активирован!', 'success');
}

// Добавляем в глобальную область
window.enableDeveloperMode = enableDeveloperMode;

// Выбор отдела
function selectDepartment(departmentId) {
<<<<<<< HEAD
    const department = departments[departmentId];
    
    // Проверяем, есть ли у пользователя доступ к отделу
    if (!currentUser.departments.includes(departmentId)) {
        // Отдел "Исполнение решений" - бесплатный
        if (departmentId === 1) {
            currentUser.departments.push(departmentId);
            showNotification(`🎉 Добро пожаловать в отдел "${department.name}"!`, 'success');
        }
        // Отдел гендиректоров - всегда платный
        else if (departmentId === 6) {
            showAccessConfirmation(departmentId, department);
            return;
        }
        // Остальные отделы - платные
        else {
            if (currentUser.balance < department.accessPrice) {
                showNotification(`Недостаточно синкойнов для входа в отдел "${department.name}". Нужно: ${department.accessPrice.toLocaleString()} синкойнов`, 'error');
                return;
            }
            
            // Покупаем доступ
            currentUser.balance -= department.accessPrice;
            currentUser.departments.push(departmentId);
            
            // Сохраняем историю покупок
            if (!currentUser.accessHistory) {
                currentUser.accessHistory = [];
            }
            currentUser.accessHistory.push({
                departmentId: departmentId,
                departmentName: department.name,
                price: department.accessPrice,
                timestamp: new Date().toISOString()
            });
            
            localStorage.setItem('sinklit_user', JSON.stringify(currentUser));
            showNotification(`🎉 Доступ к отделу "${department.name}" оплачен!`, 'success');
        }
    }
    
    currentDepartment = departmentId;
    currentUser.department = departmentId;
    
=======
    currentDepartment = departmentId;
    currentUser.department = departmentId;
    
    // Добавляем отдел в список выбранных, если его там нет
    if (!currentUser.departments) {
        currentUser.departments = [];
    }
    if (!currentUser.departments.includes(departmentId)) {
        currentUser.departments.push(departmentId);
    }
    
    localStorage.setItem('sinklit_user', JSON.stringify(currentUser));
    
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
    // Показываем анимацию перехода
    showTransitionAnimation(() => {
        showDepartmentView(departmentId);
    });
}

// Показ анимации перехода
function showTransitionAnimation(callback) {
    const overlay = document.getElementById('transition-overlay');
    overlay.classList.add('active');
    
    setTimeout(() => {
        overlay.classList.remove('active');
        if (callback) callback();
    }, 2000);
}

<<<<<<< HEAD
// Функция "Назад"
function goBack() {
    if (currentDepartment) {
        // Если мы в отделе, возвращаемся к выбору отделов
        showDepartmentScreen();
    } else {
        // Если мы на экране выбора отделов, возвращаемся к регистрации
        showRegistrationScreen();
    }
}

=======
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
// Показ экрана выбора отдела
function showDepartmentScreen() {
    hideAllScreens();
    document.getElementById('department-screen').classList.add('active');
<<<<<<< HEAD
    
    // Показываем кнопку "Назад"
    document.getElementById('back-button').style.display = 'block';
    
=======
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
    updateUserInfo();
    
    // Показываем VIP кнопку только разработчику
    showVIPButtonForDeveloper();
}

<<<<<<< HEAD
=======
// Показ VIP кнопки только для разработчика
function showVIPButtonForDeveloper() {
    const vipContainer = document.getElementById('vip-button-container');
    
    // Проверяем, является ли пользователь разработчиком
    // Можно использовать различные способы:
    // 1. По IP адресу (в реальном приложении)
    // 2. По специальному ключу в localStorage
    // 3. По консольной команде
    
    const isDeveloper = localStorage.getItem('sinklit_developer') === 'true' || 
                       window.location.hostname === 'localhost' ||
                       window.location.hostname === '127.0.0.1';
    
    if (isDeveloper) {
        vipContainer.style.display = 'block';
    } else {
        vipContainer.style.display = 'none';
    }
}

>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
// Показ экрана отдела
function showDepartmentView(departmentId) {
    hideAllScreens();
    document.getElementById('department-view').classList.add('active');
    
<<<<<<< HEAD
    // Показываем кнопку "Назад"
    document.getElementById('back-button').style.display = 'block';
    
=======
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
    const department = departments[departmentId];
    if (department) {
        document.getElementById('department-title').textContent = department.name;
        document.getElementById('department-description').textContent = department.description;
        
        // Заполняем меню отдела
        const menuContainer = document.querySelector('.department-menu');
        menuContainer.innerHTML = '';
        
        department.menu.forEach(item => {
            const menuItem = createMenuItem(item);
            menuContainer.appendChild(menuItem);
        });
    }
    
    updateUserInfo();
}

// Создание элемента меню
function createMenuItem(item) {
    const menuItem = document.createElement('div');
    menuItem.className = 'department-card';
    menuItem.innerHTML = `
        <div class="department-icon">${item.icon}</div>
        <h3>${item.name}</h3>
    `;
    
    menuItem.addEventListener('click', () => {
        handleMenuItemClick(item.id);
    });
    
    return menuItem;
}

// Обработка клика по элементу меню
function handleMenuItemClick(itemId) {
    switch(itemId) {
        case 'create-task':
            showCreateTaskForm();
            break;
        case 'tasks':
            showTasksList();
            break;
<<<<<<< HEAD
        case 'all-tasks':
            showAllTasks();
            break;
=======
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
        case 'completed':
            showCompletedTasks();
            break;
        case 'chat':
            showDepartmentChat();
            break;
        case 'analytics':
            showAnalytics();
            break;
        case 'shop':
            showShop();
            break;
        case 'inventory':
            showInventory();
            break;
        case 'transactions':
            showTransactions();
            break;
<<<<<<< HEAD
        case 'trade-tasks':
            showTradeTasks();
            break;
        case 'security-tasks':
            showSecurityTasks();
            break;
        case 'medical-tasks':
            showMedicalTasks();
            break;
=======
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
        case 'incidents':
            showIncidents();
            break;
        case 'patrols':
            showPatrols();
            break;
        case 'reports':
            showReports();
            break;
        case 'appointments':
            showAppointments();
            break;
        case 'services':
            showServices();
            break;
        case 'patients':
            showPatients();
            break;
        case 'strategy':
            showStrategy();
            break;
        case 'decisions':
            showDecisions();
            break;
        case 'alternatives':
            showAlternatives();
            break;
        case 'contracts':
            showContracts();
            break;
        case 'ai-assistant':
            showAIAssistant();
            break;
        case 'notifications':
            showNotifications();
            break;
        case 'easter-eggs':
            showEasterEggs();
            break;
        case 'cases':
            showCases();
            break;
        case 'hearings':
            showHearings();
            break;
        case 'verdicts':
            showVerdicts();
            break;
        default:
            showNotification(`Функция "${itemId}" будет доступна в следующих этапах`, 'info');
    }
}

// Обновление информации о пользователе
function updateUserInfo() {
    if (currentUser) {
        const userIdElements = document.querySelectorAll('#user-id, #current-user-id');
        const balanceElements = document.querySelectorAll('#user-balance, #current-user-balance');
        
        userIdElements.forEach(el => {
            el.textContent = `ID: ${currentUser.id}`;
        });
        
        balanceElements.forEach(el => {
            el.textContent = `Баланс: ${currentUser.balance} синкойнов`;
        });
    }
}

// Выход из системы
function handleLogout() {
    currentUser = null;
    currentDepartment = null;
    localStorage.removeItem('sinklit_user');
<<<<<<< HEAD
    localStorage.removeItem('sinklit_user_ip');
=======
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
    
    hideAllScreens();
    document.getElementById('registration-screen').classList.add('active');
    
    // Очищаем форму
    document.getElementById('registration-form').reset();
<<<<<<< HEAD
    
    showNotification('Вы вышли из системы. Для повторного входа потребуется регистрация с того же IP адреса.', 'info');
=======
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
}

// Скрытие всех экранов
function hideAllScreens() {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
    });
}

// Показ уведомлений
function showNotification(message, type = 'info') {
    // Создаём элемент уведомления
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Добавляем стили
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 10px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    // Цвета для разных типов уведомлений
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        info: '#3b82f6',
        warning: '#f59e0b'
    };
    
    notification.style.backgroundColor = colors[type] || colors.info;
    
    // Добавляем на страницу
    document.body.appendChild(notification);
    
    // Показываем анимацию
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Скрываем через 3 секунды
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Утилиты для работы с временем/расстоянием
const timeUtils = {
    // Конвертация времени в расстояние
    timeToDistance: {
        km: 1, // 1 км = 1 день
        m: 1/24, // 1 м = 1 час
        dm: 1/1440, // 1 дм = 1 минута
        cm: 1/86400 // 1 см = 1 секунда
    },
    
    // Конвертация расстояния во время
    distanceToTime: {
        km: 24 * 60 * 60 * 1000, // 1 км = 1 день в миллисекундах
        m: 60 * 60 * 1000, // 1 м = 1 час в миллисекундах
        dm: 60 * 1000, // 1 дм = 1 минута в миллисекундах
        cm: 1000 // 1 см = 1 секунда в миллисекундах
    },
    
    // Форматирование времени
    formatTime: function(ms) {
        const days = Math.floor(ms / this.distanceToTime.km);
        const hours = Math.floor((ms % this.distanceToTime.km) / this.distanceToTime.m);
        const minutes = Math.floor((ms % this.distanceToTime.m) / this.distanceToTime.dm);
        const seconds = Math.floor((ms % this.distanceToTime.dm) / this.distanceToTime.cm);
        
        return `${days}км ${hours}м ${minutes}дм ${seconds}см`;
    }
};

// Показ диалога подтверждения покупки доступа
function showAccessConfirmation(departmentId, department) {
    const accessPrice = department.accessPrice || 10000; // По умолчанию 10,000
    const modal = document.createElement('div');
    modal.className = 'access-modal';
    modal.innerHTML = `
        <div class="access-modal-content">
            <div class="access-modal-header">
                <h3>🎯 Доступ к отделу "${department.name}"</h3>
                <button class="close-modal">✕</button>
            </div>
            <div class="access-modal-body">
                <div class="access-info">
                    <div class="access-icon">${department.icon}</div>
                    <p>Для входа в отдел нужно потратить <strong>${accessPrice.toLocaleString()} синкойнов</strong>.</p>
                    <p>Ваш текущий баланс: <strong>${currentUser.balance.toLocaleString()} синкойнов</strong></p>
                    <p>Баланс после покупки: <strong>${(currentUser.balance - accessPrice).toLocaleString()} синкойнов</strong></p>
                </div>
                <div class="access-warning">
                    <p>⚠️ Это действие нельзя отменить!</p>
                </div>
            </div>
            <div class="access-modal-footer">
                <button class="btn-secondary cancel-access">Отмена</button>
                <button class="btn-primary confirm-access">Купить доступ за ${accessPrice.toLocaleString()} синкойнов</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Обработчики событий
    modal.querySelector('.close-modal').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.querySelector('.cancel-access').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.querySelector('.confirm-access').addEventListener('click', () => {
        // Списываем синкойны
        currentUser.balance -= accessPrice;
        localStorage.setItem('sinklit_user', JSON.stringify(currentUser));
        
        // Закрываем модальное окно
        document.body.removeChild(modal);
        
        // Показываем уведомление об успешной покупке
        showNotification(`🎉 Доступ к отделу "${department.name}" оплачен!`, 'success');
        
        // Обновляем информацию о пользователе
        updateUserInfo();
        
        // Переходим в отдел
        selectDepartment(departmentId);
    });
    
    // Закрытие по клику вне модального окна
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

// Переключение истории
function toggleStory() {
    const storyText = document.getElementById('story-text');
    const toggleBtn = document.getElementById('toggle-story');
    
    if (storyText.classList.contains('collapsed')) {
        storyText.classList.remove('collapsed');
        storyText.style.maxHeight = storyText.scrollHeight + 'px';
        toggleBtn.textContent = '📖';
    } else {
        storyText.classList.add('collapsed');
        storyText.style.maxHeight = '0';
        toggleBtn.textContent = '📚';
    }
}

// ===== ЭТАП 2: СИСТЕМА ЗАДАНИЙ И КОММУНИКАЦИИ =====

// Создание задания
function showCreateTaskForm() {
    const menuContainer = document.querySelector('.department-menu');
    menuContainer.innerHTML = `
        <div class="task-form-container">
            <h3>📝 Создать новое задание</h3>
            <form id="create-task-form">
                <div class="form-group">
                    <label for="task-title">Название задания</label>
                    <input type="text" id="task-title" required>
                </div>
                <div class="form-group">
                    <label for="task-description">Описание</label>
                    <textarea id="task-description" rows="4" required></textarea>
                </div>
<<<<<<< HEAD
                <div class="form-group">
                    <label for="task-reward">Награда за выполнение (синкойны)</label>
                    <input type="number" id="task-reward" min="10" value="100" required>
                </div>
=======
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
                <div class="form-row">
                    <div class="form-group">
                        <label for="task-time-km">Время (км)</label>
                        <input type="number" id="task-time-km" min="0" value="0">
                    </div>
                    <div class="form-group">
                        <label for="task-time-m">Время (м)</label>
                        <input type="number" id="task-time-m" min="0" value="0">
                    </div>
                    <div class="form-group">
                        <label for="task-time-dm">Время (дм)</label>
                        <input type="number" id="task-time-dm" min="0" value="0">
                    </div>
                    <div class="form-group">
                        <label for="task-time-cm">Время (см)</label>
                        <input type="number" id="task-time-cm" min="0" value="0">
                    </div>
                </div>
                <div class="form-group">
                    <label for="task-department">Отдел-исполнитель</label>
                    <select id="task-department" required>
                        <option value="">Выберите отдел</option>
                        <option value="1">Исполнение решений</option>
                        <option value="3">Рынок</option>
                        <option value="4">Безопасность</option>
                        <option value="5">Больница</option>
                        <option value="7">Суд</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="task-location">Место выполнения</label>
                    <input type="text" id="task-location" required>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn-secondary" onclick="showDepartmentView(${currentDepartment})">Отмена</button>
                    <button type="submit" class="btn-primary">Создать задание</button>
                </div>
            </form>
        </div>
    `;
    
    // Обработчик создания задания
    document.getElementById('create-task-form').addEventListener('submit', handleCreateTask);
}

// Обработка создания задания
function handleCreateTask(event) {
    event.preventDefault();
    
<<<<<<< HEAD
    const reward = parseInt(document.getElementById('task-reward').value);
    
    // Проверяем, есть ли у пользователя достаточно синкойнов для награды
    if (currentUser.balance < reward) {
        showNotification('❌ Недостаточно синкойнов для установки такой награды!', 'error');
        return;
    }
    
    // Списываем синкойны за создание задания
    currentUser.balance -= reward;
    localStorage.setItem('sinklit_user', JSON.stringify(currentUser));
    
=======
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
    const task = {
        id: Date.now(),
        title: document.getElementById('task-title').value,
        description: document.getElementById('task-description').value,
<<<<<<< HEAD
        reward: reward, // Награда за выполнение
=======
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
        time: {
            km: parseInt(document.getElementById('task-time-km').value) || 0,
            m: parseInt(document.getElementById('task-time-m').value) || 0,
            dm: parseInt(document.getElementById('task-time-dm').value) || 0,
            cm: parseInt(document.getElementById('task-time-cm').value) || 0
        },
        department: parseInt(document.getElementById('task-department').value),
        location: document.getElementById('task-location').value,
        status: 'active',
        createdBy: currentUser.id,
        createdByDepartment: currentDepartment,
        createdAt: new Date().toISOString(),
        completedBy: null,
        completedAt: null
    };
    
    tasks.push(task);
    localStorage.setItem('sinklit_tasks', JSON.stringify(tasks));
    
<<<<<<< HEAD
    showNotification(`✅ Задание создано! Награда: ${reward} синкойнов. Синкойны заблокированы до выполнения задания.`, 'success');
    updateUserInfo();
    showDepartmentView(currentDepartment);
}

// Показать список заданий для отдела
=======
    showNotification('✅ Задание успешно создано и отправлено в отдел-исполнитель!', 'success');
    showDepartmentView(currentDepartment);
}

// Показать список заданий
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
function showTasksList() {
    const menuContainer = document.querySelector('.department-menu');
    const departmentTasks = tasks.filter(task => 
        task.department == currentDepartment && task.status === 'active'
    );
    
    if (departmentTasks.length === 0) {
        menuContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📋</div>
                <h3>Нет активных заданий</h3>
<<<<<<< HEAD
                <p>В данный момент нет заданий для выполнения в отделе "${departments[currentDepartment].name}".</p>
                <p>Задания создаются в отделе "Учёт и технологии".</p>
=======
                <p>В данный момент нет заданий для выполнения в этом отделе.</p>
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
            </div>
        `;
        return;
    }
    
    menuContainer.innerHTML = `
        <div class="tasks-container">
<<<<<<< HEAD
            <h3>📋 Доступные задания (${departmentTasks.length})</h3>
=======
            <h3>📋 Активные задания (${departmentTasks.length})</h3>
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
            <div class="tasks-list">
                ${departmentTasks.map(task => `
                    <div class="task-card" data-task-id="${task.id}">
                        <div class="task-header">
                            <h4>${task.title}</h4>
                            <span class="task-status active">Активно</span>
                        </div>
                        <p class="task-description">${task.description}</p>
                        <div class="task-details">
                            <span class="task-time">⏰ ${formatTaskTime(task.time)}</span>
                            <span class="task-location">📍 ${task.location}</span>
<<<<<<< HEAD
                            <span class="task-reward">💰 ${task.reward || departments[task.department].rewardPerTask} синкойнов</span>
                        </div>
                        <div class="task-creator">
                            <small>👤 Создатель: ID ${task.createdBy}</small>
=======
                            <span class="task-reward">💰 ${departments[task.department].rewardPerTask} синкойнов</span>
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
                        </div>
                        <div class="task-actions">
                            <button class="btn-primary" onclick="completeTask(${task.id})">Выполнить</button>
                            <button class="btn-secondary" onclick="viewTaskDetails(${task.id})">Подробнее</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// Показать выполненные задания
function showCompletedTasks() {
    const menuContainer = document.querySelector('.department-menu');
    const completedTasks = tasks.filter(task => 
        task.department == currentDepartment && task.status === 'completed'
    );
    
    if (completedTasks.length === 0) {
        menuContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">✅</div>
                <h3>Нет выполненных заданий</h3>
                <p>Выполненные задания появятся здесь.</p>
            </div>
        `;
        return;
    }
    
    menuContainer.innerHTML = `
        <div class="tasks-container">
            <h3>✅ Выполненные задания (${completedTasks.length})</h3>
            <div class="tasks-list">
                ${completedTasks.map(task => `
                    <div class="task-card completed" data-task-id="${task.id}">
                        <div class="task-header">
                            <h4>${task.title}</h4>
                            <span class="task-status completed">Выполнено</span>
                        </div>
                        <p class="task-description">${task.description}</p>
                        <div class="task-details">
                            <span class="task-time">⏰ ${formatTaskTime(task.time)}</span>
                            <span class="task-location">📍 ${task.location}</span>
                            <span class="task-reward">💰 +${departments[task.department].rewardPerTask} синкойнов</span>
                        </div>
                        <div class="task-completion">
                            <small>Выполнено: ${new Date(task.completedAt).toLocaleString()}</small>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// Выполнение задания
function completeTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;
    
    task.status = 'completed';
    task.completedBy = currentUser.id;
    task.completedAt = new Date().toISOString();
    
<<<<<<< HEAD
    // Начисляем награду (используем награду из задания или стандартную)
    const reward = task.reward || departments[task.department].rewardPerTask;
    currentUser.balance += reward;
    
    // Добавляем в историю транзакций
    if (!currentUser.transactions) {
        currentUser.transactions = [];
    }
    currentUser.transactions.push({
        type: 'income',
        amount: reward,
        description: `Выполнение задания: ${task.title}`,
        timestamp: new Date().toISOString()
    });
    
=======
    // Начисляем награду
    const reward = departments[task.department].rewardPerTask;
    currentUser.balance += reward;
    
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
    // Сохраняем данные
    localStorage.setItem('sinklit_tasks', JSON.stringify(tasks));
    localStorage.setItem('sinklit_user', JSON.stringify(currentUser));
    
<<<<<<< HEAD
    showNotification(`✅ Задание "${task.title}" выполнено! Получено ${reward} синкойнов.`, 'success');
=======
    showNotification(`🎉 Задание выполнено! Получено ${reward} синкойнов!`, 'success');
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
    updateUserInfo();
    showTasksList();
}

// Форматирование времени задания
function formatTaskTime(time) {
    const parts = [];
    if (time.km > 0) parts.push(`${time.km}км`);
    if (time.m > 0) parts.push(`${time.m}м`);
    if (time.dm > 0) parts.push(`${time.dm}дм`);
    if (time.cm > 0) parts.push(`${time.cm}см`);
    return parts.length > 0 ? parts.join(' ') : 'Без ограничений';
}

// Показать чат отдела
function showDepartmentChat() {
    const menuContainer = document.querySelector('.department-menu');
    const departmentMessages = messages.filter(msg => msg.department == currentDepartment);
    
<<<<<<< HEAD
    // Показываем как отдельные сообщения отдела, так и глобальные
    const allMessages = [...departmentMessages, ...globalMessages];
    
    // Реклама Абдулхамида видна во всех отделах
    const abdulhamidAd = `
=======
    // Специальная реклама для отдела суда
    const courtAd = currentDepartment == 7 ? `
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
        <div class="court-advertisement">
            <div class="ad-content">
                <div class="ad-icon">📞</div>
                <div class="ad-text">
                    <h4>ЕСЛИ У ВАС ПРОБЛЕМЫ - ЛУЧШЕ ЗВОНИТЕ АБДУЛХАМИДУ!</h4>
                    <p>Самый крутой юрист и доктор в Синклите! 🏛️⚖️💊</p>
                    <div class="ad-contact">
                        <span>📱 Телефон: +7-XXX-XXX-XXXX</span>
                        <span>🌐 Сайт: abdulhamid-sinklit.ru</span>
                    </div>
                </div>
            </div>
        </div>
<<<<<<< HEAD
    `;
    
    menuContainer.innerHTML = `
        ${abdulhamidAd}
        <div class="chat-container">
            <h3>💬 Чат отдела "${departments[currentDepartment].name}"</h3>
            <div class="chat-tabs">
                <button class="chat-tab active" onclick="switchChatTab('department')">Отдел</button>
                <button class="chat-tab" onclick="switchChatTab('global')">Глобальный</button>
            </div>
            <div class="chat-messages" id="chat-messages">
                ${allMessages.map(msg => `
                    <div class="message ${msg.userId == currentUser.id ? 'own' : 'other'} ${msg.isGlobal ? 'global-message' : ''}">
                        <div class="message-header">
                            <span class="message-user">ID: ${msg.userId}</span>
                            <span class="message-time">${new Date(msg.timestamp).toLocaleTimeString()}</span>
                            ${msg.isGlobal ? '<span class="global-badge">🌍</span>' : ''}
=======
    ` : '';
    
    menuContainer.innerHTML = `
        ${courtAd}
        <div class="chat-container">
            <h3>💬 Чат отдела "${departments[currentDepartment].name}"</h3>
            <div class="chat-messages" id="chat-messages">
                ${departmentMessages.map(msg => `
                    <div class="message ${msg.userId == currentUser.id ? 'own' : 'other'}">
                        <div class="message-header">
                            <span class="message-user">ID: ${msg.userId}</span>
                            <span class="message-time">${new Date(msg.timestamp).toLocaleTimeString()}</span>
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
                        </div>
                        <div class="message-content">${msg.content}</div>
                    </div>
                `).join('')}
            </div>
            <div class="chat-input">
                <input type="text" id="chat-message-input" placeholder="Введите сообщение...">
                <button class="btn-primary" onclick="sendMessage()">Отправить</button>
<<<<<<< HEAD
                <button class="btn-secondary" onclick="sendGlobalMessage()">🌍 Глобально</button>
=======
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
            </div>
        </div>
    `;
    
    // Автофокус на поле ввода
    document.getElementById('chat-message-input').focus();
    
    // Прокрутка к последнему сообщению
    const chatMessages = document.getElementById('chat-messages');
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

<<<<<<< HEAD
// Переключение вкладок чата
function switchChatTab(tab) {
    const tabs = document.querySelectorAll('.chat-tab');
    const messages = document.querySelectorAll('.message');
    
    tabs.forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');
    
    if (tab === 'department') {
        messages.forEach(msg => {
            if (msg.classList.contains('global-message')) {
                msg.style.display = 'none';
            } else {
                msg.style.display = 'block';
            }
        });
    } else {
        messages.forEach(msg => {
            if (msg.classList.contains('global-message')) {
                msg.style.display = 'block';
            } else {
                msg.style.display = 'none';
            }
        });
    }
}

// Отправка глобального сообщения
function sendGlobalMessage() {
    const input = document.getElementById('chat-message-input');
    const content = input.value.trim();
    
    if (!content) return;
    
    const message = {
        id: Date.now(),
        content: content,
        userId: currentUser.id,
        department: currentDepartment,
        timestamp: new Date().toISOString(),
        isGlobal: true
    };
    
    globalMessages.push(message);
    localStorage.setItem('sinklit_global_messages', JSON.stringify(globalMessages));
    
    input.value = '';
    showDepartmentChat();
    showNotification('🌍 Сообщение отправлено глобально!', 'success');
}

// Отправка сообщения в отдел
=======
// Отправка сообщения
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
function sendMessage() {
    const input = document.getElementById('chat-message-input');
    const content = input.value.trim();
    
    if (!content) return;
    
    const message = {
        id: Date.now(),
        content: content,
        userId: currentUser.id,
        department: currentDepartment,
<<<<<<< HEAD
        timestamp: new Date().toISOString(),
        isGlobal: false
=======
        timestamp: new Date().toISOString()
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
    };
    
    messages.push(message);
    localStorage.setItem('sinklit_messages', JSON.stringify(messages));
    
    input.value = '';
    showDepartmentChat();
}

// Заглушки для остальных функций
function showAnalytics() { showNotification('📊 Аналитика будет доступна в Этапе 3', 'info'); }
function showShop() { showNotification('🛍️ Магазин будет доступен в Этапе 3', 'info'); }
function showInventory() { showNotification('🎒 Инвентарь будет доступен в Этапе 3', 'info'); }
function showTransactions() { showNotification('💰 Транзакции будут доступны в Этапе 3', 'info'); }
function showIncidents() { showNotification('🚨 Инциденты будут доступны в Этапе 3', 'info'); }
function showPatrols() { showNotification('👮 Патрули будут доступны в Этапе 3', 'info'); }
function showReports() { showNotification('📄 Отчёты будут доступны в Этапе 3', 'info'); }
function showAppointments() { showNotification('📅 Записи на приём будут доступны в Этапе 3', 'info'); }
function showServices() { showNotification('💊 Услуги будут доступны в Этапе 3', 'info'); }
function showPatients() { showNotification('👥 Пациенты будут доступны в Этапе 3', 'info'); }
function showStrategy() { showStrategyPanel(); }
function showDecisions() { showDecisionsPanel(); }
function showAlternatives() { showAlternativesPanel(); }
function showContracts() { showContractsPanel(); }
function showAIAssistant() { showAIAssistantPanel(); }
function showNotifications() { showNotificationsPanel(); }
function showEasterEggs() { showEasterEggsPanel(); }
function showCases() { showNotification('📚 Дела будут доступны в Этапе 3', 'info'); }
<<<<<<< HEAD
function showHearings() { 
    const menuContainer = document.querySelector('.department-menu');
    menuContainer.innerHTML = `
        <div class="court-hearings">
            <h3>🏛️ Судебные заседания</h3>
            <div class="abdulhamid-ad">
                <div class="ad-content">
                    <h4>📞 РЕКЛАМА</h4>
                    <p><strong>Если у вас проблемы - лучше звоните Абдулхамиду!</strong></p>
                    <p>Самый крутой юрист и доктор в Синклите!</p>
                    <div class="ad-contact">📱 Телефон: +7-XXX-XXX-XXXX</div>
                    <div class="ad-slogan">"Правда и здоровье - мои приоритеты!"</div>
                </div>
            </div>
            <div class="hearings-list">
                <div class="hearing-item">
                    <h4>Заседание №001</h4>
                    <p>Рассмотрение дела о нарушении правил в отделе "Рынок"</p>
                    <div class="hearing-status">В процессе</div>
                </div>
                <div class="hearing-item">
                    <h4>Заседание №002</h4>
                    <p>Спор между отделами "Безопасность" и "Больница"</p>
                    <div class="hearing-status">Запланировано</div>
                </div>
            </div>
        </div>
    `;
}

function showVerdicts() { 
    const menuContainer = document.querySelector('.department-menu');
    menuContainer.innerHTML = `
        <div class="court-verdicts">
            <h3>🔨 Судебные приговоры</h3>
            <div class="abdulhamid-ad">
                <div class="ad-content">
                    <h4>📞 РЕКЛАМА</h4>
                    <p><strong>Если у вас проблемы - лучше звоните Абдулхамиду!</strong></p>
                    <p>Самый крутой юрист и доктор в Синклите!</p>
                    <div class="ad-contact">📱 Телефон: +7-XXX-XXX-XXXX</div>
                    <div class="ad-slogan">"Правда и здоровье - мои приоритеты!"</div>
                </div>
            </div>
            <div class="verdicts-list">
                <div class="verdict-item">
                    <h4>Приговор №001</h4>
                    <p>Нарушитель правил в отделе "Рынок" приговорен к штрафу в 5,000 синкойнов</p>
                    <div class="verdict-date">Дата: 2024-01-15</div>
                </div>
                <div class="verdict-item">
                    <h4>Приговор №002</h4>
                    <p>Спор между отделами разрешен в пользу "Безопасности"</p>
                    <div class="verdict-date">Дата: 2024-01-14</div>
                </div>
            </div>
        </div>
    `;
}
=======
function showHearings() { showNotification('🏛️ Заседания будут доступны в Этапе 3', 'info'); }
function showVerdicts() { showNotification('🔨 Приговоры будут доступны в Этапе 3', 'info'); }
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c

// ===== ЭТАП 3: ЭКОНОМИКА И СЕРВИСЫ =====

// Показать магазин в отделе "Рынок"
function showShop() {
    const menuContainer = document.querySelector('.department-menu');
    menuContainer.innerHTML = `
        <div class="shop-container">
            <h3>🛍️ Магазин Синклита</h3>
            <div class="shop-items">
                <div class="shop-item" data-item="talisman">
                    <div class="item-icon">🔮</div>
                    <h4>Талисман удачи</h4>
                    <p>Увеличивает шанс успешного выполнения заданий</p>
                    <div class="item-price">💰 5,000 синкойнов</div>
                    <button class="btn-primary" onclick="buyItem('talisman', 5000)">Купить</button>
                </div>
                <div class="shop-item" data-item="infinity_stone">
                    <div class="item-icon">💎</div>
                    <h4>Камень бесконечности</h4>
                    <p>Даёт доступ к скрытым функциям системы</p>
                    <div class="item-price">💰 50,000 синкойнов</div>
                    <button class="btn-primary" onclick="buyItem('infinity_stone', 50000)">Купить</button>
                </div>
                <div class="shop-item" data-item="ladybug">
                    <div class="item-icon">🐞</div>
                    <h4>Ледибаг</h4>
                    <p>Редкий питомец, приносит удачу</p>
                    <div class="item-price">💰 100,000 синкойнов</div>
                    <button class="btn-primary" onclick="buyItem('ladybug', 100000)">Купить</button>
                </div>
                <div class="shop-item" data-item="super_cat">
                    <div class="item-icon">🐱</div>
                    <h4>Супер кот</h4>
                    <p>Легендарный питомец, защищает от неудач</p>
                    <div class="item-price">💰 500,000 синкойнов</div>
                    <button class="btn-primary" onclick="buyItem('super_cat', 500000)">Купить</button>
                </div>
            </div>
        </div>
    `;
}

// Показать инвентарь
function showInventory() {
    const menuContainer = document.querySelector('.department-menu');
    const inventory = currentUser.inventory || [];
    
    if (inventory.length === 0) {
        menuContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🎒</div>
                <h3>Инвентарь пуст</h3>
                <p>Купите товары в магазине, чтобы они появились здесь.</p>
            </div>
        `;
        return;
    }
    
    menuContainer.innerHTML = `
        <div class="inventory-container">
            <h3>🎒 Ваш инвентарь</h3>
            <div class="inventory-items">
                ${inventory.map(item => `
                    <div class="inventory-item">
                        <div class="item-icon">${getItemIcon(item.type)}</div>
                        <div class="item-info">
                            <h4>${getItemName(item.type)}</h4>
                            <p>${getItemDescription(item.type)}</p>
                            <small>Куплено: ${new Date(item.purchasedAt).toLocaleDateString()}</small>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// Показать транзакции
function showTransactions() {
    const menuContainer = document.querySelector('.department-menu');
    const transactions = currentUser.transactions || [];
    
    if (transactions.length === 0) {
        menuContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">💰</div>
                <h3>Нет транзакций</h3>
                <p>История транзакций появится здесь.</p>
            </div>
        `;
        return;
    }
    
    menuContainer.innerHTML = `
        <div class="transactions-container">
            <h3>💰 История транзакций</h3>
            <div class="transactions-list">
                ${transactions.map(transaction => `
                    <div class="transaction-item ${transaction.type}">
                        <div class="transaction-icon">${transaction.type === 'income' ? '➕' : '➖'}</div>
                        <div class="transaction-info">
                            <h4>${transaction.description}</h4>
                            <p>${transaction.amount > 0 ? '+' : ''}${transaction.amount.toLocaleString()} синкойнов</p>
                            <small>${new Date(transaction.timestamp).toLocaleString()}</small>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// Показать услуги больницы
function showServices() {
    const menuContainer = document.querySelector('.department-menu');
    menuContainer.innerHTML = `
        <div class="hospital-services">
            <h3>💊 Медицинские услуги</h3>
            <div class="services-list">
                <div class="service-item">
                    <div class="service-icon">🩺</div>
                    <h4>Консультация врача</h4>
                    <p>Общий осмотр и консультация</p>
                    <div class="service-price">💰 1,000 синкойнов</div>
                    <button class="btn-primary" onclick="useService('consultation', 1000)">Записаться</button>
                </div>
                <div class="service-item">
                    <div class="service-icon">💉</div>
                    <h4>Лечение</h4>
                    <p>Полный курс лечения</p>
                    <div class="service-price">💰 5,000 синкойнов</div>
                    <button class="btn-primary" onclick="useService('treatment', 5000)">Записаться</button>
                </div>
                <div class="service-item">
                    <div class="service-icon">🧬</div>
                    <h4>Генетическая терапия</h4>
                    <p>Продвинутое лечение будущего</p>
                    <div class="service-price">💰 25,000 синкойнов</div>
                    <button class="btn-primary" onclick="useService('genetic', 25000)">Записаться</button>
                </div>
            </div>
        </div>
    `;
}

// Показать дела в суде
function showCases() {
    const menuContainer = document.querySelector('.department-menu');
    menuContainer.innerHTML = `
        <div class="court-cases">
            <h3>📚 Судебные дела</h3>
            <div class="abdulhamid-ad">
                <div class="ad-content">
                    <h4>📞 РЕКЛАМА</h4>
                    <p><strong>Если у вас проблемы - лучше звоните Абдулхамиду!</strong></p>
                    <p>Самый крутой юрист и доктор в Синклите!</p>
                    <div class="ad-contact">📱 Телефон: +7-XXX-XXX-XXXX</div>
                    <div class="ad-slogan">"Правда и здоровье - мои приоритеты!"</div>
                </div>
            </div>
            <div class="cases-list">
                <div class="case-item">
                    <h4>Дело №001</h4>
                    <p>Спор между отделами "Рынок" и "Безопасность"</p>
                    <div class="case-status">В процессе</div>
                </div>
                <div class="case-item">
                    <h4>Дело №002</h4>
                    <p>Нарушение правил в отделе "Больница"</p>
                    <div class="case-status">Рассматривается</div>
                </div>
            </div>
        </div>
    `;
}

// Вспомогательные функции
function buyItem(itemType, price) {
    if (currentUser.balance < price) {
        showNotification('❌ Недостаточно синкойнов для покупки!', 'error');
        return;
    }
    
    // Инициализируем массивы, если их нет
    if (!currentUser.inventory) currentUser.inventory = [];
    if (!currentUser.transactions) currentUser.transactions = [];
    
    // Добавляем предмет в инвентарь
<<<<<<< HEAD
    const existingItem = currentUser.inventory.find(item => item.type === itemType);
    if (existingItem) {
        existingItem.count = (existingItem.count || 1) + 1;
    } else {
        currentUser.inventory.push({
            type: itemType,
            count: 1,
            purchasedAt: new Date().toISOString()
        });
    }
=======
    currentUser.inventory.push({
        type: itemType,
        purchasedAt: new Date().toISOString()
    });
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
    
    // Списываем синкойны
    currentUser.balance -= price;
    
    // Добавляем транзакцию
    currentUser.transactions.push({
        type: 'expense',
        amount: -price,
        description: `Покупка: ${getItemName(itemType)}`,
        timestamp: new Date().toISOString()
    });
    
<<<<<<< HEAD
    // Проверяем эксклюзивные возможности
    checkExclusiveBenefits(itemType);
    
=======
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
    // Сохраняем данные
    localStorage.setItem('sinklit_user', JSON.stringify(currentUser));
    
    showNotification(`✅ ${getItemName(itemType)} успешно куплен!`, 'success');
    updateUserInfo();
    showShop();
}

<<<<<<< HEAD
// Проверка эксклюзивных возможностей
function checkExclusiveBenefits(itemType) {
    const exclusiveItems = {
        'ladybug': {
            name: 'Божья коровка',
            benefits: ['VIP статус', 'Доступ к VIP чату', 'Специальные уведомления']
        },
        'supercat': {
            name: 'Супер кот',
            benefits: ['Доступ к секретным отделам', 'Увеличенная награда за задания', 'Эксклюзивные анимации']
        },
        'infinity_stone': {
            name: 'Камень бесконечности',
            benefits: ['Бесконечные синкойны', 'Доступ ко всем отделам', 'Административные права']
        }
    };
    
    const item = exclusiveItems[itemType];
    if (item) {
        // Активируем VIP статус
        currentUser.vipStatus = true;
        
        // Добавляем достижение
        if (!currentUser.achievements) {
            currentUser.achievements = [];
        }
        
        const achievement = {
            name: `Владелец ${item.name}`,
            description: `Купил эксклюзивный предмет: ${item.name}`,
            date: new Date().toISOString(),
            type: 'exclusive'
        };
        
        currentUser.achievements.push(achievement);
        
        // Показываем уведомление об эксклюзивах
        showNotification(`🌟 Активированы эксклюзивные возможности: ${item.benefits.join(', ')}`, 'success');
        
        // Специальные эффекты для камня бесконечности
        if (itemType === 'infinity_stone') {
            currentUser.balance = 999999999;
            showNotification('💎 Камень бесконечности активирован! У вас теперь бесконечные синкойны!', 'success');
        }
    }
}

=======
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
function useService(serviceType, price) {
    if (currentUser.balance < price) {
        showNotification('❌ Недостаточно синкойнов для услуги!', 'error');
        return;
    }
    
    // Инициализируем массив транзакций, если его нет
    if (!currentUser.transactions) currentUser.transactions = [];
    
    // Списываем синкойны
    currentUser.balance -= price;
    
    // Добавляем транзакцию
    currentUser.transactions.push({
        type: 'expense',
        amount: -price,
        description: `Услуга: ${getServiceName(serviceType)}`,
        timestamp: new Date().toISOString()
    });
    
    // Сохраняем данные
    localStorage.setItem('sinklit_user', JSON.stringify(currentUser));
    
    showNotification(`✅ Услуга "${getServiceName(serviceType)}" оказана!`, 'success');
    updateUserInfo();
    showServices();
}

function getItemIcon(itemType) {
    const icons = {
        talisman: '🔮',
        infinity_stone: '💎',
        ladybug: '🐞',
        super_cat: '🐱'
    };
    return icons[itemType] || '📦';
}

function getItemName(itemType) {
    const names = {
        talisman: 'Талисман удачи',
        infinity_stone: 'Камень бесконечности',
        ladybug: 'Ледибаг',
        super_cat: 'Супер кот'
    };
    return names[itemType] || 'Неизвестный предмет';
}

function getItemDescription(itemType) {
    const descriptions = {
        talisman: 'Увеличивает шанс успешного выполнения заданий',
        infinity_stone: 'Даёт доступ к скрытым функциям системы',
        ladybug: 'Редкий питомец, приносит удачу',
        super_cat: 'Легендарный питомец, защищает от неудач'
    };
    return descriptions[itemType] || 'Описание недоступно';
}

function getServiceName(serviceType) {
    const names = {
        consultation: 'Консультация врача',
        treatment: 'Лечение',
        genetic: 'Генетическая терапия'
    };
    return names[serviceType] || 'Неизвестная услуга';
}

// Экспорт для использования в других модулях
window.SinklitApp = {
    currentUser,
    currentDepartment,
    departments,
    timeUtils,
    showNotification
};

// ===== ЭТАП 4: МЕЖВСЕЛЕНСКИЕ И РАСШИРЕННЫЕ ВОЗМОЖНОСТИ =====

// Инициализация AI-ассистента
function initializeAIAssistant() {
    aiAssistant = {
        name: "Sinklit AI",
        personality: "helpful",
        knowledge: ["bureaucracy", "train_operations", "sinklit_lore"],
        responses: {
            greeting: "Привет! Я AI-ассистент Синклита. Чем могу помочь?",
            strategy: "Для стратегического планирования рекомендую проанализировать текущие показатели отделов.",
            contract: "При составлении контракта важно учесть все временные рамки и ответственности сторон.",
            task: "Для эффективного выполнения задания рекомендую разбить его на подзадачи.",
            emergency: "В случае чрезвычайной ситуации немедленно обратитесь в отдел безопасности."
        }
    };
}

// Инициализация случайных событий
function initializeRandomEvents() {
    randomEvents = [
        {
            id: "black_market",
            name: "Чёрный рынок",
            description: "Появился доступ к чёрному рынку с редкими товарами",
            probability: 0.05,
            reward: 5000,
            penalty: -2000
        },
        {
            id: "train_accident",
            name: "Авария в поезде",
            description: "Небольшая авария в вагоне требует немедленного вмешательства",
            probability: 0.03,
            reward: 1000,
            penalty: -5000
        },
        {
            id: "rebellion",
            name: "Бунт сотрудников",
            description: "Сотрудники требуют повышения зарплаты",
            probability: 0.02,
            reward: 2000,
            penalty: -10000
        },
        {
            id: "time_anomaly",
            name: "Временная аномалия",
            description: "Время в поезде течёт по-другому",
            probability: 0.01,
            reward: 10000,
            penalty: -5000
        }
    ];
}

// ===== ПАНЕЛИ ЭТАПА 4 =====

// Панель стратегии
function showStrategyPanel() {
    const content = `
        <div class="strategy-panel">
            <h3>🎯 Стратегическое планирование</h3>
            <div class="strategy-stats">
                <div class="stat-card">
                    <h4>Общая статистика</h4>
                    <p>Всего отделов: 7</p>
                    <p>Активных заданий: ${tasks.filter(t => t.status === 'active').length}</p>
                    <p>Выполнено заданий: ${tasks.filter(t => t.status === 'completed').length}</p>
                    <p>Общий баланс: ${currentUser.balance.toLocaleString()} синкойнов</p>
                </div>
                <div class="stat-card">
                    <h4>Эффективность отделов</h4>
                    <p>Учёт и технологии: ${tasks.filter(t => t.department === '2' && t.status === 'completed').length} выполнено</p>
                    <p>Исполнение решений: ${tasks.filter(t => t.department === '1' && t.status === 'completed').length} выполнено</p>
                    <p>Безопасность: ${tasks.filter(t => t.department === '4' && t.status === 'completed').length} выполнено</p>
                </div>
            </div>
            <div class="strategy-actions">
                <button class="btn-primary" onclick="generateStrategicReport()">📊 Создать отчёт</button>
                <button class="btn-secondary" onclick="optimizeDepartments()">⚡ Оптимизировать</button>
                <button class="btn-secondary" onclick="predictTrends()">🔮 Прогнозы</button>
            </div>
        </div>
    `;
    
    showModal('Стратегия', content);
}

// Панель решений
function showDecisionsPanel() {
    const content = `
        <div class="decisions-panel">
            <h3>⚖️ Принятие решений</h3>
            <div class="decisions-list">
                <div class="decision-item">
                    <h4>🎯 Критические решения</h4>
                    <div class="decision-options">
                        <button class="btn-decision" onclick="makeDecision('budget_increase')">Увеличить бюджет отделов</button>
                        <button class="btn-decision" onclick="makeDecision('hire_staff')">Нанять новых сотрудников</button>
                        <button class="btn-decision" onclick="makeDecision('upgrade_system')">Обновить систему</button>
                    </div>
                </div>
                <div class="decision-item">
                    <h4>📋 Текущие решения</h4>
                    <div class="pending-decisions">
                        <p>Нет ожидающих решений</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    showModal('Решения', content);
}

// Панель альтернативных версий
function showAlternativesPanel() {
    const content = `
        <div class="alternatives-panel">
            <h3>🌌 Альтернативные версии</h3>
            <div class="alternatives-info">
                <p>Создавайте альтернативные версии себя в параллельных вселенных Синклита.</p>
                <div class="alternatives-list">
                    ${alternativeVersions.map(version => `
                        <div class="alternative-version">
                            <h4>${version.name}</h4>
                            <p>Вселенная: ${version.universe}</p>
                            <p>Роль: ${version.role}</p>
                            <p>Баланс: ${version.balance.toLocaleString()} синкойнов</p>
                            <button class="btn-secondary" onclick="switchToVersion('${version.id}')">Переключиться</button>
                        </div>
                    `).join('') || '<p>Нет созданных версий</p>'}
                </div>
                <div class="create-alternative">
                    <button class="btn-primary" onclick="createAlternativeVersion()">🌌 Создать новую версию</button>
                </div>
            </div>
        </div>
    `;
    
    showModal('Альтернативные версии', content);
}

// Панель смарт-контрактов
function showContractsPanel() {
    const content = `
        <div class="contracts-panel">
            <h3>📜 Смарт-контракты и договоры</h3>
            <div class="contracts-actions">
                <button class="btn-primary" onclick="createNewContract()">📝 Создать контракт</button>
                <button class="btn-secondary" onclick="showContractTemplates()">📋 Шаблоны</button>
            </div>
            <div class="contracts-list">
                <h4>Активные контракты</h4>
                ${contracts.filter(c => c.status === 'active').map(contract => `
                    <div class="contract-item">
                        <h5>${contract.title}</h5>
                        <p>Стороны: ${contract.parties.join(', ')}</p>
                        <p>Статус: ${contract.status}</p>
                        <p>Срок: ${contract.deadline}</p>
                        <button class="btn-secondary" onclick="viewContract('${contract.id}')">Просмотр</button>
                        <button class="btn-secondary" onclick="signContract('${contract.id}')">Подписать</button>
                    </div>
                `).join('') || '<p>Нет активных контрактов</p>'}
            </div>
        </div>
    `;
    
    showModal('Смарт-контракты', content);
}

// Панель AI-ассистента
function showAIAssistantPanel() {
    const content = `
        <div class="ai-assistant-panel">
            <h3>🤖 AI-ассистент Синклита</h3>
            <div class="ai-chat">
                <div class="ai-messages" id="ai-messages">
                    <div class="ai-message">
                        <span class="ai-name">${aiAssistant.name}:</span>
                        <span class="ai-text">${aiAssistant.responses.greeting}</span>
                    </div>
                </div>
                <div class="ai-input">
                    <input type="text" id="ai-input" placeholder="Задайте вопрос AI-ассистенту...">
                    <button class="btn-primary" onclick="askAI()">Отправить</button>
                </div>
            </div>
            <div class="ai-suggestions">
                <h4>Быстрые вопросы:</h4>
                <button class="btn-suggestion" onclick="askAIQuestion('strategy')">Стратегия</button>
                <button class="btn-suggestion" onclick="askAIQuestion('contract')">Контракты</button>
                <button class="btn-suggestion" onclick="askAIQuestion('task')">Задания</button>
                <button class="btn-suggestion" onclick="askAIQuestion('emergency')">ЧП</button>
            </div>
        </div>
    `;
    
    showModal('AI-ассистент', content);
}

// Панель уведомлений
function showNotificationsPanel() {
    const content = `
        <div class="notifications-panel">
            <h3>🔔 Уведомления и расписание</h3>
            <div class="notifications-settings">
                <h4>Настройки уведомлений</h4>
                <label><input type="checkbox" checked> Email уведомления</label>
                <label><input type="checkbox" checked> Push уведомления</label>
                <label><input type="checkbox"> SMS уведомления</label>
            </div>
            <div class="notifications-list">
                <h4>Активные уведомления</h4>
                ${notifications.filter(n => n.active).map(notification => `
                    <div class="notification-item">
                        <span class="notification-icon">${notification.icon}</span>
                        <span class="notification-text">${notification.text}</span>
                        <span class="notification-time">${notification.time}</span>
                        <button class="btn-small" onclick="dismissNotification('${notification.id}')">✕</button>
                    </div>
                `).join('') || '<p>Нет активных уведомлений</p>'}
            </div>
            <div class="schedule-section">
                <h4>Расписание</h4>
                <button class="btn-primary" onclick="createReminder()">📅 Создать напоминание</button>
                <button class="btn-secondary" onclick="showSchedule()">📋 Показать расписание</button>
            </div>
        </div>
    `;
    
    showModal('Уведомления', content);
}

// Панель пасхалок
function showEasterEggsPanel() {
    const content = `
        <div class="easter-eggs-panel">
            <h3>🥚 Пасхалки и секретные события</h3>
            <div class="easter-eggs-info">
                <p>Откройте секретные возможности и случайные события в Синклите!</p>
                <div class="easter-eggs-stats">
                    <p>Найдено пасхалок: ${easterEggs.length}</p>
                    <p>Секретных событий: ${randomEvents.length}</p>
                </div>
            </div>
            <div class="easter-eggs-actions">
                <button class="btn-primary" onclick="triggerRandomEvent()">🎲 Случайное событие</button>
                <button class="btn-secondary" onclick="searchEasterEggs()">🔍 Искать пасхалки</button>
                <button class="btn-secondary" onclick="showBlackMarket()">🖤 Чёрный рынок</button>
            </div>
            <div class="easter-eggs-list">
                <h4>Найденные пасхалки:</h4>
                ${easterEggs.map(egg => `
                    <div class="easter-egg-item">
                        <span class="egg-icon">${egg.icon}</span>
                        <span class="egg-name">${egg.name}</span>
                        <span class="egg-description">${egg.description}</span>
                    </div>
                `).join('') || '<p>Пасхалки не найдены</p>'}
            </div>
        </div>
    `;
    
    showModal('Пасхалки', content);
}

// ===== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ЭТАПА 4 =====

// Создание модального окна
function showModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${title}</h3>
                <button class="close-modal" onclick="closeModal(this)">✕</button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Закрытие по клику вне модального окна
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

// Закрытие модального окна
function closeModal(button) {
    const modal = button.closest('.modal-overlay');
    document.body.removeChild(modal);
}

// Функции стратегии
function generateStrategicReport() {
    showNotification('📊 Стратегический отчёт создан!', 'success');
}

function optimizeDepartments() {
    showNotification('⚡ Оптимизация отделов выполнена!', 'success');
}

function predictTrends() {
    showNotification('🔮 Прогнозы сгенерированы!', 'success');
}

// Функции решений
function makeDecision(decisionType) {
    const decisions = {
        budget_increase: { message: '💰 Бюджет отделов увеличен!', cost: 50000 },
        hire_staff: { message: '👥 Новые сотрудники наняты!', cost: 30000 },
        upgrade_system: { message: '🔄 Система обновлена!', cost: 100000 }
    };
    
    const decision = decisions[decisionType];
    if (currentUser.balance >= decision.cost) {
        currentUser.balance -= decision.cost;
        localStorage.setItem('sinklit_user', JSON.stringify(currentUser));
        updateUserInfo();
        showNotification(decision.message, 'success');
    } else {
        showNotification('❌ Недостаточно синкойнов для принятия решения!', 'error');
    }
}

// Функции альтернативных версий
function createAlternativeVersion() {
    const universes = ['Альфа', 'Бета', 'Гамма', 'Дельта', 'Эпсилон'];
    const roles = ['Директор', 'Аналитик', 'Инженер', 'Юрист', 'Врач'];
    
    const newVersion = {
        id: Date.now().toString(),
        name: `Версия ${alternativeVersions.length + 1}`,
        universe: universes[Math.floor(Math.random() * universes.length)],
        role: roles[Math.floor(Math.random() * roles.length)],
        balance: Math.floor(Math.random() * 100000) + 10000,
        createdAt: new Date().toISOString()
    };
    
    alternativeVersions.push(newVersion);
    localStorage.setItem('sinklit_alternatives', JSON.stringify(alternativeVersions));
    
    showNotification(`🌌 Создана новая версия в вселенной ${newVersion.universe}!`, 'success');
    showAlternativesPanel(); // Обновляем панель
}

function switchToVersion(versionId) {
    const version = alternativeVersions.find(v => v.id === versionId);
    if (version) {
        showNotification(`🌌 Переключение на версию: ${version.name}`, 'success');
    }
}

// Функции контрактов
function createNewContract() {
    const contract = {
        id: Date.now().toString(),
        title: 'Новый контракт',
        parties: ['Синклит', 'Контрагент'],
        status: 'draft',
        deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        content: 'Содержание контракта...',
        createdAt: new Date().toISOString()
    };
    
    contracts.push(contract);
    localStorage.setItem('sinklit_contracts', JSON.stringify(contracts));
    
    showNotification('📜 Новый контракт создан!', 'success');
    showContractsPanel(); // Обновляем панель
}

function viewContract(contractId) {
    const contract = contracts.find(c => c.id === contractId);
    if (contract) {
        showNotification(`📜 Просмотр контракта: ${contract.title}`, 'info');
    }
}

function signContract(contractId) {
    const contract = contracts.find(c => c.id === contractId);
    if (contract) {
        contract.status = 'signed';
        contract.signedAt = new Date().toISOString();
        localStorage.setItem('sinklit_contracts', JSON.stringify(contracts));
        showNotification('✍️ Контракт подписан!', 'success');
        showContractsPanel(); // Обновляем панель
    }
}

function showContractTemplates() {
    showNotification('📋 Шаблоны контрактов загружены!', 'info');
}

// Функции AI-ассистента
function askAI() {
    const input = document.getElementById('ai-input');
    const question = input.value.trim();
    
    if (question) {
        addAIMessage('Пользователь', question);
        
        // Простая логика ответов AI
        const response = generateAIResponse(question);
        addAIMessage(aiAssistant.name, response);
        
        input.value = '';
    }
}

function askAIQuestion(type) {
    const question = aiAssistant.responses[type] || 'Извините, я не понимаю этот вопрос.';
    addAIMessage(aiAssistant.name, question);
}

function addAIMessage(sender, text) {
    const messagesContainer = document.getElementById('ai-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'ai-message';
    messageDiv.innerHTML = `
        <span class="ai-name">${sender}:</span>
        <span class="ai-text">${text}</span>
    `;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function generateAIResponse(question) {
    const responses = [
        'Интересный вопрос! Давайте разберём это подробнее.',
        'Для решения этой задачи рекомендую обратиться к соответствующему отделу.',
        'Это требует дополнительного анализа. Могу помочь составить план действий.',
        'Отличная идея! Это может значительно улучшить эффективность работы.',
        'Согласно протоколам Синклита, рекомендую следующий подход...'
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
}

// Функции уведомлений
function createReminder() {
    const reminder = {
        id: Date.now().toString(),
        text: 'Новое напоминание',
        time: new Date().toLocaleString(),
        active: true,
        icon: '📅'
    };
    
    notifications.push(reminder);
    localStorage.setItem('sinklit_notifications', JSON.stringify(notifications));
    
    showNotification('📅 Напоминание создано!', 'success');
    showNotificationsPanel(); // Обновляем панель
}

function dismissNotification(notificationId) {
    const notification = notifications.find(n => n.id === notificationId);
    if (notification) {
        notification.active = false;
        localStorage.setItem('sinklit_notifications', JSON.stringify(notifications));
        showNotificationsPanel(); // Обновляем панель
    }
}

function showSchedule() {
    showNotification('📋 Расписание загружено!', 'info');
}

// Функции пасхалок
function triggerRandomEvent() {
    const event = randomEvents[Math.floor(Math.random() * randomEvents.length)];
    const isPositive = Math.random() > 0.5;
    
    if (isPositive) {
        currentUser.balance += event.reward;
        showNotification(`🎉 ${event.name}: ${event.description} +${event.reward} синкойнов!`, 'success');
    } else {
        currentUser.balance += event.penalty;
        showNotification(`⚠️ ${event.name}: ${event.description} ${event.penalty} синкойнов!`, 'warning');
    }
    
    localStorage.setItem('sinklit_user', JSON.stringify(currentUser));
    updateUserInfo();
}

function searchEasterEggs() {
    const newEgg = {
        id: Date.now().toString(),
        name: 'Секретная пасхалка',
        description: 'Вы нашли скрытую функцию!',
        icon: '🥚',
        foundAt: new Date().toISOString()
    };
    
    easterEggs.push(newEgg);
    localStorage.setItem('sinklit_easter_eggs', JSON.stringify(easterEggs));
    
    showNotification('🥚 Новая пасхалка найдена!', 'success');
    showEasterEggsPanel(); // Обновляем панель
}

function showBlackMarket() {
    showNotification('🖤 Чёрный рынок временно недоступен...', 'info');
}

// Добавляем функции в глобальную область
window.showStrategyPanel = showStrategyPanel;
window.showDecisionsPanel = showDecisionsPanel;
window.showAlternativesPanel = showAlternativesPanel;
window.showContractsPanel = showContractsPanel;
window.showAIAssistantPanel = showAIAssistantPanel;
window.showNotificationsPanel = showNotificationsPanel;
<<<<<<< HEAD
window.showEasterEggsPanel = showEasterEggsPanel;

// Показ экрана регистрации
function showRegistrationScreen() {
    hideAllScreens();
    document.getElementById('registration-screen').classList.add('active');
    
    // Скрываем кнопку "Назад" на экране регистрации
    document.getElementById('back-button').style.display = 'none';
}

// Показ экрана профиля
function showProfileScreen() {
    hideAllScreens();
    document.getElementById('profile-screen').classList.add('active');
    
    // Показываем кнопку "Назад"
    document.getElementById('back-button').style.display = 'block';
    
    // Заполняем информацию профиля
    document.getElementById('profile-user-id-value').textContent = currentUser.id;
    document.getElementById('profile-username').textContent = currentUser.username;
    document.getElementById('profile-email').textContent = currentUser.email;
    document.getElementById('profile-balance').textContent = currentUser.balance.toLocaleString();
    
    const joinDate = new Date(currentUser.createdAt);
    document.getElementById('profile-join-date').textContent = joinDate.toLocaleDateString('ru-RU');
    
    // Заполняем список отделов
    const departmentsList = document.getElementById('profile-departments');
    departmentsList.innerHTML = '';
    
    if (currentUser.departments && currentUser.departments.length > 0) {
        currentUser.departments.forEach(deptId => {
            const dept = departments[deptId];
            if (dept) {
                const deptItem = document.createElement('div');
                deptItem.className = 'department-item';
                deptItem.innerHTML = `
                    <span class="dept-icon">${dept.icon}</span>
                    <span class="dept-name">${dept.name}</span>
                `;
                departmentsList.appendChild(deptItem);
            }
        });
    } else {
        departmentsList.innerHTML = '<p>Нет доступных отделов</p>';
    }
    
    // Заполняем историю покупок
    const accessHistory = document.getElementById('profile-access-history');
    accessHistory.innerHTML = '';
    
    if (currentUser.accessHistory && currentUser.accessHistory.length > 0) {
        currentUser.accessHistory.forEach(access => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            const accessDate = new Date(access.timestamp);
            historyItem.innerHTML = `
                <span class="history-dept">${access.departmentName}</span>
                <span class="history-price">-${access.price.toLocaleString()} синкойнов</span>
                <span class="history-date">${accessDate.toLocaleDateString('ru-RU')}</span>
            `;
            accessHistory.appendChild(historyItem);
        });
    } else {
        accessHistory.innerHTML = '<p>История покупок пуста</p>';
    }
    
    // Заполняем инвентарь
    const inventoryList = document.getElementById('profile-inventory');
    inventoryList.innerHTML = '';
    
    if (currentUser.inventory && currentUser.inventory.length > 0) {
        currentUser.inventory.forEach(item => {
            const inventoryItem = document.createElement('div');
            inventoryItem.className = 'inventory-item';
            inventoryItem.innerHTML = `
                <span class="item-icon">${getItemIcon(item.type)}</span>
                <span class="item-name">${getItemName(item.type)}</span>
                <span class="item-count">x${item.count}</span>
            `;
            inventoryList.appendChild(inventoryItem);
        });
    } else {
        inventoryList.innerHTML = '<p>Инвентарь пуст</p>';
    }
    
    // Заполняем достижения
    const achievementsList = document.getElementById('profile-achievements');
    achievementsList.innerHTML = '';
    
    if (currentUser.achievements && currentUser.achievements.length > 0) {
        currentUser.achievements.forEach(achievement => {
            const achievementItem = document.createElement('div');
            achievementItem.className = 'achievement-item';
            achievementItem.innerHTML = `
                <span class="achievement-icon">🏆</span>
                <span class="achievement-name">${achievement.name}</span>
                <span class="achievement-date">${new Date(achievement.date).toLocaleDateString('ru-RU')}</span>
            `;
            achievementsList.appendChild(achievementItem);
        });
    } else {
        achievementsList.innerHTML = '<p>Достижений пока нет</p>';
    }
    
    // Обновляем информацию в заголовке
    document.getElementById('profile-user-id').textContent = `ID: ${currentUser.id}`;
    document.getElementById('profile-user-balance').textContent = `${currentUser.balance.toLocaleString()} синкойнов`;
}

// Смена аватара
function changeAvatar() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    
    input.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const avatar = document.getElementById('profile-avatar');
                avatar.src = e.target.result;
                
                // Сохраняем аватар в профиле пользователя
                if (!currentUser.profile) {
                    currentUser.profile = {};
                }
                currentUser.profile.avatar = e.target.result;
                localStorage.setItem('sinklit_user', JSON.stringify(currentUser));
                
                showNotification('📷 Аватар успешно обновлен!', 'success');
            };
            reader.readAsDataURL(file);
        }
    };
    
    input.click();
}

// Показать все задания (для отдела учёта)
function showAllTasks() {
    const menuContainer = document.querySelector('.department-menu');
    const allTasks = tasks.filter(task => task.status === 'active');
    
    if (allTasks.length === 0) {
        menuContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📋</div>
                <h3>Нет активных заданий</h3>
                <p>В данный момент нет активных заданий в системе.</p>
                <p>Создайте новое задание для других отделов.</p>
            </div>
        `;
        return;
    }
    
    menuContainer.innerHTML = `
        <div class="tasks-container">
            <h3>📋 Все активные задания (${allTasks.length})</h3>
            <div class="tasks-list">
                ${allTasks.map(task => `
                    <div class="task-card" data-task-id="${task.id}">
                        <div class="task-header">
                            <h4>${task.title}</h4>
                            <span class="task-status active">Активно</span>
                        </div>
                        <p class="task-description">${task.description}</p>
                        <div class="task-details">
                            <span class="task-time">⏰ ${formatTaskTime(task.time)}</span>
                            <span class="task-location">📍 ${task.location}</span>
                            <span class="task-reward">💰 ${task.reward || departments[task.department].rewardPerTask} синкойнов</span>
                            <span class="task-department">🏢 ${departments[task.department].name}</span>
                        </div>
                        <div class="task-creator">
                            <small>👤 Создатель: ID ${task.createdBy}</small>
                        </div>
                        <div class="task-actions">
                            <button class="btn-secondary" onclick="viewTaskDetails(${task.id})">Подробнее</button>
                            <button class="btn-danger" onclick="deleteTask(${task.id})">Удалить</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// Удаление задания (только создатель может удалить)
function deleteTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;
    
    if (task.createdBy !== currentUser.id) {
        showNotification('❌ Вы можете удалить только свои задания!', 'error');
        return;
    }
    
    if (confirm(`Вы уверены, что хотите удалить задание "${task.title}"?`)) {
        const taskIndex = tasks.findIndex(t => t.id === taskId);
        if (taskIndex !== -1) {
            // Возвращаем синкойны создателю
            currentUser.balance += task.reward || departments[task.department].rewardPerTask;
            localStorage.setItem('sinklit_user', JSON.stringify(currentUser));
            
            tasks.splice(taskIndex, 1);
            localStorage.setItem('sinklit_tasks', JSON.stringify(tasks));
            
            showNotification('✅ Задание удалено! Синкойны возвращены.', 'success');
            updateUserInfo();
            showAllTasks();
        }
    }
}

// Функции заработка для других отделов

// Торговые задания (Рынок)
function showTradeTasks() {
    const menuContainer = document.querySelector('.department-menu');
    menuContainer.innerHTML = `
        <div class="trade-tasks-container">
            <h3>📊 Торговые задания</h3>
            <div class="trade-options">
                <div class="trade-task">
                    <h4>🛒 Продажа товаров</h4>
                    <p>Продайте товары из инвентаря другим игрокам</p>
                    <div class="task-reward">💰 150 синкойнов</div>
                    <button class="btn-primary" onclick="completeTradeTask('sell')">Выполнить</button>
                </div>
                <div class="trade-task">
                    <h4>📈 Анализ рынка</h4>
                    <p>Проведите анализ цен и спроса</p>
                    <div class="task-reward">💰 200 синкойнов</div>
                    <button class="btn-primary" onclick="completeTradeTask('analyze')">Выполнить</button>
                </div>
                <div class="trade-task">
                    <h4>🤝 Посредничество</h4>
                    <p>Помогите в сделке между отделами</p>
                    <div class="task-reward">💰 300 синкойнов</div>
                    <button class="btn-primary" onclick="completeTradeTask('mediate')">Выполнить</button>
                </div>
            </div>
        </div>
    `;
}

// Задания безопасности (Безопасность)
function showSecurityTasks() {
    const menuContainer = document.querySelector('.department-menu');
    menuContainer.innerHTML = `
        <div class="security-tasks-container">
            <h3>🛡️ Задания безопасности</h3>
            <div class="security-options">
                <div class="security-task">
                    <h4>👮 Патрулирование</h4>
                    <p>Проведите патруль по территории</p>
                    <div class="task-reward">💰 200 синкойнов</div>
                    <button class="btn-primary" onclick="completeSecurityTask('patrol')">Выполнить</button>
                </div>
                <div class="security-task">
                    <h4>🚨 Расследование инцидента</h4>
                    <p>Расследуйте подозрительную активность</p>
                    <div class="task-reward">💰 350 синкойнов</div>
                    <button class="btn-primary" onclick="completeSecurityTask('investigate')">Выполнить</button>
                </div>
                <div class="security-task">
                    <h4>🔒 Охрана объекта</h4>
                    <p>Обеспечьте безопасность важного объекта</p>
                    <div class="task-reward">💰 400 синкойнов</div>
                    <button class="btn-primary" onclick="completeSecurityTask('guard')">Выполнить</button>
                </div>
            </div>
        </div>
    `;
}

// Медицинские задания (Больница)
function showMedicalTasks() {
    const menuContainer = document.querySelector('.department-menu');
    menuContainer.innerHTML = `
        <div class="medical-tasks-container">
            <h3>🏥 Медицинские задания</h3>
            <div class="medical-options">
                <div class="medical-task">
                    <h4>💊 Консультация</h4>
                    <p>Проведите медицинскую консультацию</p>
                    <div class="task-reward">💰 180 синкойнов</div>
                    <button class="btn-primary" onclick="completeMedicalTask('consult')">Выполнить</button>
                </div>
                <div class="medical-task">
                    <h4>🏥 Лечение пациента</h4>
                    <p>Проведите лечение пациента</p>
                    <div class="task-reward">💰 250 синкойнов</div>
                    <button class="btn-primary" onclick="completeMedicalTask('treat')">Выполнить</button>
                </div>
                <div class="medical-task">
                    <h4>🧬 Исследования</h4>
                    <p>Проведите медицинские исследования</p>
                    <div class="task-reward">💰 320 синкойнов</div>
                    <button class="btn-primary" onclick="completeMedicalTask('research')">Выполнить</button>
                </div>
            </div>
        </div>
    `;
}

// Выполнение торговых заданий
function completeTradeTask(type) {
    const rewards = {
        'sell': 150,
        'analyze': 200,
        'mediate': 300
    };
    
    const reward = rewards[type];
    currentUser.balance += reward;
    
    // Добавляем в историю транзакций
    if (!currentUser.transactions) {
        currentUser.transactions = [];
    }
    currentUser.transactions.push({
        type: 'income',
        amount: reward,
        description: `Торговое задание: ${type}`,
        timestamp: new Date().toISOString()
    });
    
    localStorage.setItem('sinklit_user', JSON.stringify(currentUser));
    showNotification(`✅ Торговое задание выполнено! Получено ${reward} синкойнов.`, 'success');
    updateUserInfo();
}

// Выполнение заданий безопасности
function completeSecurityTask(type) {
    const rewards = {
        'patrol': 200,
        'investigate': 350,
        'guard': 400
    };
    
    const reward = rewards[type];
    currentUser.balance += reward;
    
    // Добавляем в историю транзакций
    if (!currentUser.transactions) {
        currentUser.transactions = [];
    }
    currentUser.transactions.push({
        type: 'income',
        amount: reward,
        description: `Задание безопасности: ${type}`,
        timestamp: new Date().toISOString()
    });
    
    localStorage.setItem('sinklit_user', JSON.stringify(currentUser));
    showNotification(`✅ Задание безопасности выполнено! Получено ${reward} синкойнов.`, 'success');
    updateUserInfo();
}

// Выполнение медицинских заданий
function completeMedicalTask(type) {
    const rewards = {
        'consult': 180,
        'treat': 250,
        'research': 320
    };
    
    const reward = rewards[type];
    currentUser.balance += reward;
    
    // Добавляем в историю транзакций
    if (!currentUser.transactions) {
        currentUser.transactions = [];
    }
    currentUser.transactions.push({
        type: 'income',
        amount: reward,
        description: `Медицинское задание: ${type}`,
        timestamp: new Date().toISOString()
    });
    
    localStorage.setItem('sinklit_user', JSON.stringify(currentUser));
    showNotification(`✅ Медицинское задание выполнено! Получено ${reward} синкойнов.`, 'success');
    updateUserInfo();
}

// Добавляем функции в глобальную область для тестирования
window.saveIPToFile = saveIPToFile;
window.getIPStatistics = getIPStatistics;
window.switchChatTab = switchChatTab;
window.sendGlobalMessage = sendGlobalMessage;
window.showAllTasks = showAllTasks;
window.deleteTask = deleteTask;
window.showTradeTasks = showTradeTasks;
window.showSecurityTasks = showSecurityTasks;
window.showMedicalTasks = showMedicalTasks;
window.completeTradeTask = completeTradeTask;
window.completeSecurityTask = completeSecurityTask;
window.completeMedicalTask = completeMedicalTask;
window.goBack = goBack;
=======
window.showEasterEggsPanel = showEasterEggsPanel; 
>>>>>>> b16ff3b84113a7659e0c530b23274abbce3a6f0c
