/* =========================================================================
   ========================= ЛАБОРАТОРНАЯ РАБОТА №6 =========================
   ========================================================================= */
console.log("Страница About: JavaScript для ЛР №6 подключён!");

// --- Задание 1. Базовые примитивные типы данных ---
const myName = "Феликс"; // Учебное имя студента
const myProfession = "Веб-разработчик";
let myCity = "Бишкек"; 
let myAge = 20;
const isStudentStatus = true;

// Вывод примитивных данных в DOM-структуру страницы
document.querySelector('#student-name').textContent = myName;
document.querySelector('#student-role').textContent = myProfession;
document.querySelector('#student-city').textContent = "Город: " + myCity;

// --- Задание 2. Арифметические операции и присваивание ---
let completedProjects = 4;
let newProjects = 2;
let monthsOfLearning = 6;

// Применение всех 5 арифметических операторов (+, -, *, /, %)
let totalProjects = completedProjects + newProjects;       // Сложение (6)
let projectsLeft = totalProjects - 1;                      // Вычитание (5)
let doubledExperience = monthsOfLearning * 2;               // Умножение (12)
let learningSpeed = monthsOfLearning / completedProjects;   // Деление (1.5)
let remainder = totalProjects % 2;                          // Остаток от деления (0)

// Последовательное применение операторов присваивания (=, +=, -=, ++, --)
let targetVariable = 5; // Значение: 5
targetVariable += 2;    // Значение после += 2: 7
targetVariable -= 1;    // Значение после -= 1: 6
targetVariable++;       // Значение после ++: 7
targetVariable--;       // Значение после --: 6

// Преобразование числовых строк и явное приведение типов
const standardString = "5";
let convertedNumber = Number(standardString);
let convertedString = String(myAge);

// Отражение расчетных данных в HTML
document.querySelector('#stat-total-projects').textContent = "Всего проектов: " + totalProjects;
document.querySelector('#stat-average-speed').textContent = "Средняя скорость обучения: " + learningSpeed.toFixed(1) + " мес./проект";
document.querySelector('#stat-type-cast').textContent = "Преобразование типов: Number('5') + 2 = " + (convertedNumber + 2);

// --- Задание 3. Методы работы со строками ---
const projectName = "Growing Landing";
let nameLength = myName.length;
let upperProject = projectName.toUpperCase();
let lowerProfession = myProfession.toLowerCase();

// Конкатенация (+) и Современные шаблонные строки (${})
const sentence1 = "Меня зовут " + myName + ", и моя будущая профессия — " + lowerProfession + ".";
const sentence2 = `Я разрабатываю проект ${upperProject}. В моем имени ${nameLength} букв.`;

document.querySelector('#concat-string').textContent = sentence1;
document.querySelector('#template-string').textContent = sentence2;
document.querySelector('#student-desc').textContent = "Рада приветствовать вас на странице моего учебного портфолио!";

// --- Задание 4. Проверка типов данных в консоли ---
console.log("typeof имени:", typeof myName);
console.log("typeof возраста:", typeof myAge);
console.log("'5' + 2 (строка + число):", "5" + 2); // Результат: "52"
console.log("Number('5') + 2:", Number("5") + 2); // Результат: 7

/*

/!* =========================================================================
   ========================= ЛАБОРАТОРНАЯ РАБОТА №7 =========================
   ========================================================================= *!/
console.log("Страница About: Раздел ЛР №7 успешно запущен!");

// Динамическое добавление разметки результатов ЛР №7 в блок <main>
const mainContainer = document.querySelector('main');
if (mainContainer) {
    mainContainer.insertAdjacentHTML('beforeend', `
        <div class="about-panel">
            <h2>Задание 1. Мой уровень разработчика (Лаба 7)</h2>
            <p id="dev-level">Уровень: </p>
            <p id="dev-age-status">Возрастной статус: </p>
            <p id="dev-junior-status">Статус Junior: </p>
        </div>
        <div class="about-panel">
            <h2>Задание 2. Доступ и стоимость услуг (Лаба 7)</h2>
            <p id="access-status-text">Статус доступа: </p>
            <p id="price-calculation">Расчет стоимости: </p>
        </div>
        <div class="about-panel">
            <h2>Задание 3. Выбор категории проекта (Лаба 7)</h2>
            <select id="projectType">
                <option value="web">Веб-сайт</option>
                <option value="mobile">Мобильное приложение</option>
                <option value="game" selected>Игра</option>
                <option value="design">UX/UI дизайн</option>
            </select>
            <div style="background: var(--soft); padding: 1rem; border-radius: 0.5rem;">
                <p id="select-category-name">Категория: </p>
                <p id="select-category-desc">Описание: </p>
                <p id="select-category-example">Пример: </p>
            </div>
        </div>
        <div class="about-panel" style="border: 2px solid var(--accent);">
            <h2>Задание 4. Итоговая карточка разработчика (Лаба 7)</h2>
            <div id="final-developer-card" style="line-height: 1.8;"></div>
        </div>
    `);

    // --- Задание №1. Алгоритм ступенчатого ветвления if...else if ---
    let lr7Projects = 5; 
    let lr7Age = 20; 
    let lr7Experience = 8;      

    let developerLevel = "";
    if (lr7Projects < 0) {
        developerLevel = "Ошибка: отрицательное количество проектов";
    } else if (lr7Projects === 0) {
        developerLevel = "Нет проектов";
    } else if (lr7Projects >= 1 && lr7Projects <= 2) {
        developerLevel = "Новичок";
    } else if (lr7Projects >= 3 && lr7Projects <= 5) {
        developerLevel = "Начинающий разработчик";
    } else if (lr7Projects >= 6 && lr7Projects <= 10) {
        developerLevel = "Продвинутый разработчик";
    } else {
        developerLevel = "Опытный разработчик";
    }

    let ageStatus = (lr7Age >= 18) ? "Совершеннолетний" : "Несовершеннолетний";
    let canBeJunior = (lr7Age >= 18 && lr7Experience >= 6 && lr7Projects >= 3);
    let juniorStatusText = canBeJunior ? "Может претендовать на Junior" : "Не может";

    document.querySelector('#dev-level').textContent = "Уровень: " + developerLevel;
    document.querySelector('#dev-age-status').textContent = "Возрастной статус: " + ageStatus;
    document.querySelector('#dev-junior-status').textContent = "Статус Junior: " + juniorStatusText;

    // --- Задание №2. Проверка доступа и комбинированные операторы ---
    let userRole = "student"; 
    let isRegistered = true; 
    let basePrice = 10000;        
    let accessMessage = "";

    // Приоритеты условий через круглые скобки
    if (isRegistered && lr7Age >= 18 && (userRole === "student" || userRole === "teacher")) {
        accessMessage = "Доступ разрешен";
    } else if (!isRegistered) {
        accessMessage = "Доступ запрещен: пользователь не зарегистрирован";
    } else if (lr7Age < 18) {
        accessMessage = "Доступ запрещен: пользователь несовершеннолетний";
    } else {
        accessMessage = "Доступ запрещен: у роли нет прав";
    }

    let discountPercent = (userRole === "student") ? 30 : (userRole === "teacher" ? 20 : 0);
    document.querySelector('#access-status-text').textContent = "Статус доступа: " + accessMessage;

    if (basePrice < 0) {
        document.querySelector('#price-calculation').textContent = "Ошибка: Исходная цена отрицательная!";
    } else {
        let discountAmount = (basePrice * discountPercent) / 100;
        let finalPrice = basePrice - discountAmount;
        document.querySelector('#price-calculation').textContent = `Исходная цена: ${basePrice} сом | Скидка: ${discountPercent}% | Итого: ${finalPrice} сом`;
    }

    // --- Задание №3. Кейсы выбора через switch ---
    let selectedTypeValue = document.querySelector("#projectType").value;
    let categoryName = "", categoryDesc = "", categoryExample = "";
    
    switch (selectedTypeValue) {
        case "web":
            categoryName = "Веб-сайт"; categoryDesc = "Создание интерфейсов."; categoryExample = "Интернет-магазин"; break;
        case "mobile":
            categoryName = "Мобильное приложение"; categoryDesc = "Разработка под iOS/Android."; categoryExample = "Приложение доставки"; break;
        case "game":
            categoryName = "Игра"; categoryDesc = "Программирование игровой логики."; categoryExample = "2D-платформер"; break;
        case "design":
            categoryName = "UX/UI дизайн"; categoryDesc = "Проектирование макетов."; categoryExample = "Макет в Figma"; break;
        default:
            categoryName = "Категория не найдена"; categoryDesc = "Неизвестно"; categoryExample = "Нет";
    }

    document.querySelector('#select-category-name').textContent = "Категория: " + categoryName;
    document.querySelector('#select-category-desc').textContent = "Описание: " + categoryDesc;
    document.querySelector('#select-category-example').textContent = "Пример: " + categoryExample;

    // --- Задание №4. Единая результирующая карточка ---
    let isProjectFinished = true; 
    let projectStatusLabel = isProjectFinished ? "Завершён" : "В разработке";
    let currentDiscountAmount = (basePrice * discountPercent) / 100;
    let currentFinalPrice = basePrice - currentDiscountAmount;

    document.querySelector('#final-developer-card').textContent = `Разработчик: ${myName}, Возраст: ${lr7Age}. Проектов: ${lr7Projects} (Уровень: ${developerLevel}). Направление: ${categoryName}. Статус проекта: [${projectStatusLabel}]. Стоимость: ${currentFinalPrice} сом.`;
}
*/
