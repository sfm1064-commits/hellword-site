/**
 * ==========================================================================
 * HELLWORLD REDESIGNED CLIENT APP ENGINE
 * Inspired by image_3.png
 * ==========================================================================
 */

// --- GLOBAL SETTINGS ---
const CONFIG = {
    serverIP: "HUB.HELLWORLD.ME",
    baseCurrency: "EUR",
    rates: {
        EUR: 1.0,
        USD: 1.08,   // 1 EUR = 1.08 USD
        RUB: 100.0,  // 1 EUR = 100 RUB
        UAH: 43.0    // 1 EUR = 43 UAH
    },
    symbols: {
        EUR: "€",
        USD: "$",
        RUB: "₽",
        UAH: "₴"
    }
};

// --- DATA DICTIONARIES BY CATEGORY ---
const STORE_DATA = {
    privileges: [
        { id: "hell_shade", name: "Hell Shade", basePrice: 2.99, perksRu: ["Префикс [Hell Shade]", "Доступ к /fly", "2 привата земли", "Стартовый набор /kit shade"], perksEn: ["Prefix [Hell Shade]", "/fly access", "2 land claims", "Start kit /kit shade"] },
        { id: "infernis", name: "Infernis", basePrice: 9.99, perksRu: ["Префикс [Infernis]", "Доступ к /feed", "4 привата земли", "Набор /kit infernis"], perksEn: ["Prefix [Infernis]", "/feed access", "4 land claims", "Kit /kit infernis"] },
        { id: "doomgift", name: "Doomgift", basePrice: 19.99, perksRu: ["Префикс [Doomgift]", "Доступ к /heal", "6 приватов земли", "Набор /kit doomgift", "Виртуальный верстак /wb"], perksEn: ["Prefix [Doomgift]", "/heal access", "6 land claims", "Kit /kit doomgift", "Virtual workbench /wb"] },
        { id: "abyssend", name: "Abyssend", basePrice: 29.99, perksRu: ["Префикс [Abyssend]", "Полет для друга", "8 приватов земли", "Набор /kit abyssend", "Виртуальный эндерчест /ec"], perksEn: ["Prefix [Abyssend]", "Flight for a friend", "8 land claims", "Kit /kit abyssend", "Virtual enderchest /ec"] },
        { id: "voidtithe", name: "Voidtithe", basePrice: 49.99, perksRu: ["Префикс [Voidtithe]", "Режим невидимки /vanish", "12 приватов земли", "Набор /kit voidtithe"], perksEn: ["Prefix [Voidtithe]", "Invisibility /vanish", "12 land claims", "Kit /kit voidtithe"] },
        { id: "maledictum", name: "Maledictum", basePrice: 99.99, perksRu: ["Префикс [Maledictum]", "Полный набор команд хелпера", "20 приватов земли", "Набор /kit maledictum"], perksEn: ["Prefix [Maledictum]", "Full helper commands", "20 land claims", "Kit /kit maledictum"] },
        { id: "soultribute", name: "Soultribute", basePrice: 199.99, perksRu: ["Префикс [Soultribute]", "Абсолютная власть анарха", "Личный приватный мир", "Эксклюзивный /kit god", "Уникальная аура свечения"], perksEn: ["Prefix [Soultribute]", "Absolute anarch power", "Private server world", "Exclusive /kit god", "Fiery glowing aura"] }
    ],
    cases: [
        { id: "case_common", name: "Драконий Кейс", basePrice: 0.99, perksRu: ["Шанс выиграть Hell Shade", "Случайные полезные зелья", "Привилегии до Voidtithe"], perksEn: ["Chance to win Hell Shade", "Random utility potions", "Ranks up to Voidtithe"] },
        { id: "case_epic", name: "Огненный Кейс", basePrice: 2.49, perksRu: ["Шанс выиграть Infernis+", "Секретные свитки чар", "Особые руны гриферства"], perksEn: ["Chance to win Infernis+", "Secret enchant scrolls", "Special raiding runes"] },
        { id: "case_legendary", name: "Адский Кейс", basePrice: 4.99, perksRu: ["Гарантированный ранг", "Шанс выиграть Soultribute", "Лучший лут на Анархии"], perksEn: ["Guaranteed rank inside", "Chance to win Soultribute", "Best anarchy item loot"] }
    ],
    recovery: [
        { id: "rec_acc", name: "Восстановление аккаунта", basePrice: 3.39, perksRu: ["Полный возврат доната", "Смена привязанной почты", "Сброс пароля защиты"], perksEn: ["Full rank recovery", "Reset linked email", "Secure password reset"] }
    ],
    unban: [
        { id: "unban_voucher", name: "Разбан аккаунта", basePrice: 2.99, perksRu: ["Мгновенный разбан на сервере", "Снятие предупреждений (варнов)", "Полная чистка истории банов"], perksEn: ["Instant server unban", "Remove warning flags", "Clear ban history logs"] }
    ],
    transfer: [
        { id: "trans_donate", name: "Перенос доната", basePrice: 3.39, perksRu: ["Перенос на другой никнейм", "Сохранение статистики клана", "Быстрый перенос за 5 минут"], perksEn: ["Transfer to another nick", "Keep clan records safe", "Fast 5-minute processing"] }
    ],
    hellders: [
        { id: "h100", name: "100 Hellders", basePrice: 1.00, perksRu: ["Базовая премиум-валюта", "Для покупки кейсов в игре", "Для кастомных титулов в чате"], perksEn: ["Standard premium currency", "Spend on ingame cases", "Buy custom chat titles"] },
        { id: "h500", name: "500 Hellders", basePrice: 4.50, perksRu: ["Выгодный набор валюты", "Экономия 10%", "Бонусные ключи в подарок"], perksEn: ["Value currency package", "Save 10% on exchange", "Bonus keys included"] },
        { id: "h1000", name: "1000 Hellders", basePrice: 8.00, perksRu: ["Популярный набор валюты", "Экономия 20%", "Секретный титул 'Адский'"], perksEn: ["Most popular package", "Save 20% on exchange", "Secret 'Hellfire' tag"] },
        { id: "h2500", name: "2500 Hellders", basePrice: 18.00, perksRu: ["Большой набор валюты", "Экономия 28%", "Два легендарных ключа"], perksEn: ["Gamer currency package", "Save 28% on exchange", "Two legendary keys free"] },
        { id: "h5000", name: "5000 Hellders", basePrice: 32.00, perksRu: ["Ультимативный набор валюты", "Экономия 36%", "Элитный статус в табе"], perksEn: ["Ultimate currency suite", "Save 36% on exchange", "Elite tab color status"] }
    ]
};

const TRANSLATIONS = {
    РУС: {
        navTelegram: "Наш телеграм",
        navSupport: "Поддержка",
        navTops: "Топы",
        navFaq: "FAQ",
        onlineText: "Онлайн {0} / 15000",
        heroTagline: "ТВОЙ ЛЮБИМЫЙ<br>РЕЖИМ НА<br><span>НОВОМ УРОВНЕ</span>",
        heroTitleAnarchy: "АНАРХИЯ",
        heroTitleSubBadge: "ЯНАРХИЯ",
        heroBtn: "Купить от 2.99 €",
        statOnline: "ИГРОКОВ ОНЛАЙН",
        statUptime: "АПТАЙМ СЕРВЕРА",
        statVersion: "ВЕРСИЯ MINECRAFT",
        chooseServerLabel: "Выберите сервер",
        serverName: "Анархия",
        categoriesLabel: "Категории",
        catPrivileges: "Привилегии",
        catCases: "Кейсы",
        catRecovery: "Восстановление",
        catUnban: "Разбан",
        catTransfer: "Перенос доната",
        catHellders: "HELLDERS",
        shopTitle: "ПОКУПКА ТОВАРОВ И ПРИВИЛЕГИЙ",
        formUsernameLabel: "Никнейм игрока",
        formUsernamePlaceholder: "введите ваш ник в игре",
        formItemLabel: "Выберите товар",
        formSubmitBtn: "Купить",
        cardBuyBtn: "Купить",
        faqTitle: "ЧАСТО ЗАДАВАЕМЫЕ ВОПРОСЫ",
        faqQ1: "Как быстро выдается купленная привилегия?",
        faqA1: "Донат зачисляется на ваш аккаунт автоматически в течение 1–5 минут после успешного завершения оплаты. Перезаходить на сервер необязательно.",
        faqQ2: "Что делать, если платеж прошел, а доната на сервере все еще нет?",
        faqA2: "Проверьте правильность ввода вашего никнейма в игре. Если все верно, подождите до 15 минут. Если донат не пришел, обратитесь в нашу поддержку Telegram с чеком об оплате.",
        faqQ3: "Какие валюты и методы оплаты вы принимают?",
        faqA3: "Мы принимаем EUR, USD, RUB, UAH. Оплатить можно банковскими картами (Мир, Visa, Mastercard), СБП, кошельками QIWI, WebMoney и криптовалютой.",
        footerDesc: "HellWorld — ведущий игровой проект Анархии в Minecraft. Уникальные сражения, сбалансированная экономика, постоянные топы и отзывчивая техподдержка.",
        footerTitleMonitoring: "Мониторинг",
        footerTitleContacts: "Наши контакты",
        footerTitleAccept: "Мы принимаем",
        footerCopyright: "2025-2026 HellWorld. Все права защищены.",
        modalTitle: "Оформление заказа",
        modalSelectedLabel: "Выбранный товар",
        modalPaymentLabel: "Выберите платежную систему",
        modalPayBtn: "Оплатить заказ",
        alertSuccessTitle: "Заказ создан!",
        alertSuccessDesc: "Перенаправление к шлюзу...",
        alertErrorTitle: "Ошибка",
        alertErrorUsername: "Введите никнейм игрока!",
        alertErrorSelect: "Выберите товар из списка!"
    },
    ENG: {
        navTelegram: "Telegram Channel",
        navSupport: "Support",
        navTops: "Leaderboards",
        navFaq: "FAQ",
        onlineText: "Online {0} / 15000",
        heroTagline: "YOUR FAVORITE<br>MODE ON A<br><span>NEW LEVEL</span>",
        heroTitleAnarchy: "ANARCHY",
        heroTitleSubBadge: "ANARCHY",
        heroBtn: "Buy from 2.99 €",
        statOnline: "PLAYERS ONLINE",
        statUptime: "SERVER UPTIME",
        statVersion: "MINECRAFT VERSION",
        chooseServerLabel: "Choose Server",
        serverName: "Anarchy",
        categoriesLabel: "Categories",
        catPrivileges: "Ranks / Privileges",
        catCases: "Cases / Chests",
        catRecovery: "Recovery",
        catUnban: "Unban",
        catTransfer: "Transfer Donate",
        catHellders: "HELLDERS",
        shopTitle: "PURCHASE OF GOODS & RANKS",
        formUsernameLabel: "Player Nickname",
        formUsernamePlaceholder: "enter your nick in game",
        formItemLabel: "Select Item",
        formSubmitBtn: "Buy Now",
        cardBuyBtn: "Buy",
        faqTitle: "FREQUENTLY ASKED QUESTIONS",
        faqQ1: "How fast do I get my purchased privilege?",
        faqA1: "Donations are credited automatically to your account within 1–5 minutes after successful payment. Relogging is not required.",
        faqQ2: "What if the payment went through but the donation is missing?",
        faqA2: "Ensure you entered your correct ingame nickname. If correct, wait up to 15 minutes. If still missing, open a support ticket in Telegram with your payment receipt.",
        faqQ3: "Which currencies and payment methods do you accept?",
        faqA3: "We accept EUR, USD, RUB, UAH. You can pay via credit cards (Visa, Mastercard, MIR), FPS, QIWI, WebMoney, and cryptocurrencies.",
        footerDesc: "HellWorld is a premier Minecraft Anarchy gaming server. Unique battles, balanced economy, competitive leaderboards, and responsive support.",
        footerTitleMonitoring: "Monitoring",
        footerTitleContacts: "Our Contacts",
        footerTitleAccept: "We Accept",
        footerCopyright: "2025-2026 HellWorld. All rights reserved.",
        modalTitle: "Order Checkout",
        modalSelectedLabel: "Selected Product",
        modalPaymentLabel: "Choose Payment Processor",
        modalPayBtn: "Proceed to Payment",
        alertSuccessTitle: "Order Created!",
        alertSuccessDesc: "Redirecting to payment processor secure link...",
        alertErrorTitle: "Validation Error",
        alertErrorUsername: "Please enter your ingame nickname!",
        alertErrorSelect: "Please select an item from list!"
    }
};

// --- APP CLIENT STATE ---
const STATE = {
    lang: "РУС",
    currency: "EUR",
    activeCategory: "privileges", // privileges, cases, recovery, unban, transfer, hellders
    selectedItem: null,
    onlinePlayers: 4574
};

// --- DOM ELEMENTS ---
let DOM = {};

function cacheDOM() {
    DOM = {
        langSelect: document.getElementById("lang-select"),
        curSelect: document.getElementById("cur-select"),
        ipBtn: document.getElementById("ip-btn"),
        ipTooltip: document.getElementById("ip-tooltip"),
        onlineCountText: document.getElementById("online-count-text"),
        onlineProgress: document.getElementById("online-progress-bar"),
        usernameInput: document.getElementById("username-input"),
        itemSelect: document.getElementById("item-select"),
        checkoutForm: document.getElementById("checkout-panel"),
        goodsGrid: document.getElementById("goods-grid"),
        categoryItems: document.querySelectorAll(".category-item"),
        
        // Modal
        modal: document.getElementById("modal-overlay"),
        modalClose: document.getElementById("modal-close"),
        modalItemTitle: document.getElementById("modal-item-title"),
        modalItemPrice: document.getElementById("modal-item-price"),
        modalPayBtn: document.getElementById("modal-pay-btn"),
        modalPaymentCards: document.querySelectorAll(".modal-pay-card"),
        
        // Alerts
        alertContainer: document.getElementById("notification-container")
    };
}

// --- STATE ACTIONS ---

// Calculates converted price based on selected currency
function getFormattedPrice(basePriceEur) {
    const rate = CONFIG.rates[STATE.currency] || 1.0;
    const converted = basePriceEur * rate;
    
    if (STATE.currency === "EUR") {
        return `${converted.toFixed(2)} €`;
    } else if (STATE.currency === "USD") {
        return `$${converted.toFixed(2)}`;
    } else if (STATE.currency === "RUB") {
        return `${converted.toFixed(0)} ₽`;
    } else if (STATE.currency === "UAH") {
        return `${converted.toFixed(0)} ₴`;
    } else {
        return `${converted.toFixed(2)} €`;
    }
}

// Render dynamic goods grid inside right area
function renderGoodsGrid() {
    if (!DOM.goodsGrid) return;
    
    DOM.goodsGrid.innerHTML = "";
    const items = STORE_DATA[STATE.activeCategory] || [];
    
    items.forEach(item => {
        const itemPrice = getFormattedPrice(item.basePrice);
        
        const cardHtml = `
            <div class="good-card" data-id="${item.id}">
                <div class="good-placeholder-wrapper">
                    <div class="placeholder-box good-placeholder-box">
                        <span class="placeholder-text">[Иконка ${item.name}]</span>
                    </div>
                </div>
                <h3 class="good-title">${item.name}</h3>
                <div class="good-footer-row">
                    <span class="good-price">${itemPrice}</span>
                    <button class="good-buy-btn buy-now-trigger" data-id="${item.id}">
                        ${TRANSLATIONS[STATE.lang].cardBuyBtn}
                    </button>
                </div>
            </div>
        `;
        DOM.goodsGrid.insertAdjacentHTML("beforeend", cardHtml);
    });
    
    // Bind checkout hooks to buttons inside dynamically generated grid
    document.querySelectorAll(".buy-now-trigger").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const itemId = btn.getAttribute("data-id");
            selectItem(itemId);
            
            // Scroll to checkout form
            DOM.checkoutForm.scrollIntoView({ behavior: "smooth", block: "center" });
            
            // Glow highlights checkout border
            DOM.checkoutForm.style.borderColor = "var(--color-red-bright)";
            setTimeout(() => {
                DOM.checkoutForm.style.borderColor = "rgba(255, 28, 28, 0.15)";
            }, 1000);
        });
    });
}

// Populate product selection dropdown inside checkout form
function populateSelectDropdown() {
    if (!DOM.itemSelect) return;
    
    DOM.itemSelect.innerHTML = `<option value="" disabled selected>${TRANSLATIONS[STATE.lang].formItemLabel}</option>`;
    
    // Render categories as option groups
    Object.keys(STORE_DATA).forEach(catKey => {
        // Localize Category Group titles
        let groupTitle = "";
        if (catKey === "privileges") groupTitle = TRANSLATIONS[STATE.lang].catPrivileges;
        else if (catKey === "cases") groupTitle = TRANSLATIONS[STATE.lang].catCases;
        else if (catKey === "recovery") groupTitle = TRANSLATIONS[STATE.lang].catRecovery;
        else if (catKey === "unban") groupTitle = TRANSLATIONS[STATE.lang].catUnban;
        else if (catKey === "transfer") groupTitle = TRANSLATIONS[STATE.lang].catTransfer;
        else if (catKey === "hellders") groupTitle = TRANSLATIONS[STATE.lang].catHellders;
        
        const group = document.createElement("optgroup");
        group.label = groupTitle;
        
        STORE_DATA[catKey].forEach(item => {
            const opt = document.createElement("option");
            opt.value = item.id;
            opt.textContent = `${item.name} (${getFormattedPrice(item.basePrice)})`;
            group.appendChild(opt);
        });
        
        DOM.itemSelect.appendChild(group);
    });
    
    if (STATE.selectedItem) {
        DOM.itemSelect.value = STATE.selectedItem;
    }
}

function selectItem(itemId) {
    STATE.selectedItem = itemId;
    DOM.itemSelect.value = itemId;
}

// Render dynamic localization mappings
function renderLocalization() {
    const dict = TRANSLATIONS[STATE.lang];
    
    // Header Links
    document.querySelector('[data-localize="navTelegram"]').textContent = dict.navTelegram;
    document.querySelector('[data-localize="navSupport"]').textContent = dict.navSupport;
    document.querySelector('[data-localize="navTops"]').textContent = dict.navTops;
    document.querySelector('[data-localize="navFaq"]').textContent = dict.navFaq;
    
    // Online Counter progress updates
    DOM.onlineCountText.innerHTML = dict.onlineText.replace("{0}", `<span>${STATE.onlinePlayers}</span>`);
    const progressPercent = (STATE.onlinePlayers / 15000) * 100;
    DOM.onlineProgress.style.width = `${progressPercent}%`;
    document.getElementById("stat-online-val").textContent = STATE.onlinePlayers;
    
    // Hero Banner
    document.querySelector('[data-localize="heroTagline"]').innerHTML = dict.heroTagline;
    document.querySelector('[data-localize="heroTitleAnarchy"]').textContent = dict.heroTitleAnarchy;
    document.querySelector('[data-localize="heroTitleSubBadge"]').textContent = dict.heroTitleSubBadge;
    document.querySelector('[data-localize="heroBtn"]').textContent = dict.heroBtn;
    
    // Stats frame
    document.querySelector('[data-localize="statOnline"]').textContent = dict.statOnline;
    document.querySelector('[data-localize="statUptime"]').textContent = dict.statUptime;
    document.querySelector('[data-localize="statVersion"]').textContent = dict.statVersion;
    
    // Sidebar Labels
    document.querySelector('[data-localize="chooseServerLabel"]').textContent = dict.chooseServerLabel;
    document.querySelector('[data-localize="serverName"]').textContent = dict.serverName;
    document.querySelector('[data-localize="categoriesLabel"]').textContent = dict.categoriesLabel;
    
    document.querySelector('[data-localize="catPrivileges"]').textContent = dict.catPrivileges;
    document.querySelector('[data-localize="catCases"]').textContent = dict.catCases;
    document.querySelector('[data-localize="catRecovery"]').textContent = dict.catRecovery;
    document.querySelector('[data-localize="catUnban"]').textContent = dict.catUnban;
    document.querySelector('[data-localize="catTransfer"]').textContent = dict.catTransfer;
    document.querySelector('[data-localize="catHellders"]').textContent = dict.catHellders;
    
    // Shop Panel Form Labels
    document.querySelector('[data-localize="shopTitle"]').textContent = dict.shopTitle;
    document.querySelector('[data-localize="formUsernameLabel"]').textContent = dict.formUsernameLabel;
    DOM.usernameInput.placeholder = dict.formUsernamePlaceholder;
    DOM.itemSelect.innerHTML = `<option value="" disabled selected>${dict.formItemLabel}</option>`;
    DOM.submitBtn.textContent = dict.formSubmitBtn;
    
    // FAQ header titles
    document.querySelector('[data-localize="faqTitle"]').textContent = dict.faqTitle;
    document.querySelector('[data-localize="faqQ1"]').textContent = dict.faqQ1;
    document.querySelector('[data-localize="faqA1"]').textContent = dict.faqA1;
    document.querySelector('[data-localize="faqQ2"]').textContent = dict.faqQ2;
    document.querySelector('[data-localize="faqA2"]').textContent = dict.faqA2;
    document.querySelector('[data-localize="faqQ3"]').textContent = dict.faqQ3;
    document.querySelector('[data-localize="faqA3"]').textContent = dict.faqA3;
    
    // Footer Blocks
    document.querySelector('[data-localize="footerDesc"]').textContent = dict.footerDesc;
    document.querySelector('[data-localize="footerTitleMonitoring"]').textContent = dict.footerTitleMonitoring;
    document.querySelector('[data-localize="footerTitleContacts"]').textContent = dict.footerTitleContacts;
    document.querySelector('[data-localize="footerTitleAccept"]').textContent = dict.footerTitleAccept;
    document.querySelector('[data-localize="footerCopyright"]').textContent = dict.footerCopyright;
    
    // Modal
    document.querySelector('[data-localize="modalTitle"]').textContent = dict.modalTitle;
    document.querySelector('[data-localize="modalSelectedLabel"]').textContent = dict.modalSelectedLabel;
    document.querySelector('[data-localize="modalPaymentLabel"]').textContent = dict.modalPaymentLabel;
    DOM.modalPayBtn.textContent = dict.modalPayBtn;

    // Sync active currency dropdown value
    if (DOM.curSelect) {
        DOM.curSelect.value = STATE.currency;
    }

    // Refresh dynamic content structures
    populateSelectDropdown();
    renderGoodsGrid();
}

// Show premium custom alerts (success/error alerts)
function triggerAlert(type, messageTitle, messageDesc) {
    const alertId = `alert-${Date.now()}`;
    const alertClass = type === "success" ? "toast-success" : "";
    const svgIcon = type === "success" ? 
        `<svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>` : 
        `<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>`;
        
    const alertHtml = `
        <div class="toast ${alertClass}" id="${alertId}">
            ${svgIcon}
            <div>
                <strong style="display:block; font-family:var(--font-gothic); font-size: 0.85rem; margin-bottom:2px;">${messageTitle}</strong>
                <span style="font-size:0.75rem; color:var(--text-gray);">${messageDesc}</span>
            </div>
        </div>
    `;
    
    DOM.alertContainer.insertAdjacentHTML("beforeend", alertHtml);
    
    const alertEl = document.getElementById(alertId);
    // Slide in
    setTimeout(() => alertEl.classList.add("show"), 50);
    
    // Auto dismiss after 4 seconds
    setTimeout(() => {
        alertEl.classList.remove("show");
        setTimeout(() => alertEl.remove(), 400);
    }, 4000);
}

// Open checkout payment modal
function processCheckout(username, itemId) {
    let itemName = "";
    let basePrice = 0;
    
    // Find item across all store categories
    Object.keys(STORE_DATA).forEach(cat => {
        const found = STORE_DATA[cat].find(i => i.id === itemId);
        if (found) {
            itemName = found.name;
            basePrice = found.basePrice;
        }
    });
    
    // Open checkout detail Modal
    DOM.modalItemTitle.textContent = `${itemName} (User: ${username})`;
    DOM.modalItemPrice.textContent = getFormattedPrice(basePrice);
    
    DOM.modal.classList.add("show");
}


// --- INTERACTION EVENT BINDINGS ---
function bindEvents() {
    // 1. Language switcherGlobe
    DOM.langSelect.addEventListener("change", (e) => {
        STATE.lang = e.target.value;
        renderLocalization();
    });

    // 2. Currency recalculator selector
    DOM.curSelect.addEventListener("change", (e) => {
        STATE.currency = e.target.value;
        populateSelectDropdown();
        renderGoodsGrid();
    });

    // 3. Clipboard copy action on Server IP Button Click
    DOM.ipBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(CONFIG.serverIP).then(() => {
            const tooltip = DOM.ipTooltip;
            tooltip.textContent = STATE.lang === "РУС" ? "Скопировано!" : "Copied!";
            tooltip.classList.add("show");
            
            // Soft glow pulse animation on copy
            DOM.ipBtn.style.boxShadow = "0 0 25px rgba(255, 28, 28, 0.4)";
            
            setTimeout(() => {
                tooltip.classList.remove("show");
                DOM.ipBtn.style.boxShadow = "";
            }, 2000);
        }).catch(err => {
            console.error("Could not copy: ", err);
        });
    });

    // 4. Sidebar Category selection tabs
    DOM.categoryItems.forEach(item => {
        item.addEventListener("click", () => {
            DOM.categoryItems.forEach(c => c.classList.remove("active"));
            item.classList.add("active");
            STATE.activeCategory = item.getAttribute("data-category");
            renderGoodsGrid();
        });
    });

    // 5. Checkout select input synchronization
    DOM.itemSelect.addEventListener("change", (e) => {
        STATE.selectedItem = e.target.value;
    });

    // 6. Direct fast banner scroll
    document.getElementById("hero-buy-btn").addEventListener("click", (e) => {
        e.preventDefault();
        DOM.checkoutForm.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    // 7. Form submission verification checkout trigger
    DOM.checkoutForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const username = DOM.usernameInput.value.trim();
        const itemId = DOM.itemSelect.value;
        
        const dict = TRANSLATIONS[STATE.lang];
        
        if (!username) {
            triggerAlert("error", dict.alertErrorTitle, dict.alertErrorUsername);
            DOM.usernameInput.focus();
            return;
        }
        if (!itemId) {
            triggerAlert("error", dict.alertErrorTitle, dict.alertErrorSelect);
            DOM.itemSelect.focus();
            return;
        }
        
        processCheckout(username, itemId);
    });

    // 8. Payment option selector cards
    DOM.modalPaymentCards.forEach(card => {
        card.addEventListener("click", () => {
            DOM.modalPaymentCards.forEach(c => c.classList.remove("active"));
            card.classList.add("active");
        });
    });

    // 9. Modal closing interactions
    DOM.modalClose.addEventListener("click", () => {
        DOM.modal.classList.remove("show");
    });
    
    DOM.modal.addEventListener("click", (e) => {
        if (e.target === DOM.modal) {
            DOM.modal.classList.remove("show");
        }
    });

    // 10. Pay Trigger simulation
    DOM.modalPayBtn.addEventListener("click", () => {
        const dict = TRANSLATIONS[STATE.lang];
        DOM.modal.classList.remove("show");
        
        // Trigger checkmark success toast
        triggerAlert("success", dict.alertSuccessTitle, dict.alertSuccessDesc);
        
        // Reset fields
        DOM.usernameInput.value = "";
        selectItem("");
    });
}


// --- FLOATING EMBER PARTICLE CANVAS SYSTEM ---
function initFlameSparks() {
    const canvas = document.getElementById("particle-canvas");
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    let particles = [];
    let animationId = null;
    
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    class EmberSpark {
        constructor() {
            this.reset();
        }
        
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + Math.random() * 50;
            this.vx = (Math.random() - 0.5) * 0.6;
            this.vy = -(Math.random() * 1.2 + 0.4);
            this.size = Math.random() * 2.8 + 0.6;
            const seed = Math.random();
            if (seed < 0.65) {
                this.color = `rgba(139, 0, 0, ${Math.random() * 0.35 + 0.15})`; // Dark Crimson
            } else if (seed < 0.9) {
                this.color = `rgba(255, 28, 28, ${Math.random() * 0.4 + 0.2})`;  // Vibrant Red
            } else {
                this.color = `rgba(255, 170, 0, ${Math.random() * 0.3 + 0.15})`; // Golden Sparks
            }
            this.life = Math.random() * 150 + 100;
            this.currentLife = this.life;
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.currentLife--;
            
            if (this.currentLife <= 0 || this.x < 0 || this.x > canvas.width || this.y < 0) {
                this.reset();
            }
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.shadowColor = this.color;
            ctx.shadowBlur = this.size * 2;
            ctx.fill();
            ctx.shadowBlur = 0; // reset
        }
    }
    
    function setup() {
        const count = Math.min(50, Math.floor(window.innerWidth / 25));
        particles = [];
        for(let i=0; i<count; i++) {
            particles.push(new EmberSpark());
        }
    }
    
    function loop() {
        ctx.clearRect(0,0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        animationId = requestAnimationFrame(loop);
    }
    
    window.addEventListener("resize", () => {
        resize();
        setup();
    });
    
    resize();
    setup();
    loop();
    
    // Simulate real-time online players changing subtly every few seconds around mockup's ~4574 range
    setInterval(() => {
        const diff = Math.floor(Math.random() * 15) - 7; // -7 to +7
        STATE.onlinePlayers = Math.max(4000, Math.min(4999, STATE.onlinePlayers + diff));
        
        const dict = TRANSLATIONS[STATE.lang];
        DOM.onlineCountText.innerHTML = dict.onlineText.replace("{0}", `<span>${STATE.onlinePlayers}</span>`);
        const progressPercent = (STATE.onlinePlayers / 15000) * 100;
        DOM.onlineProgress.style.width = `${progressPercent}%`;
        document.getElementById("stat-online-val").textContent = STATE.onlinePlayers;
    }, 4500);
}


// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
    cacheDOM();
    bindEvents();
    renderLocalization();
    initFlameSparks();
});
