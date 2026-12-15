console.log("Growing Landing: JavaScript подключён");

// =========================================================
// ЗАДАНИЕ 1. Переменные профиля (string, number, boolean)
// =========================================================
const studentName = "Коробовцев Феликс";      // string
let studentRole = "Frontend-разработчик";     // string
const studentCity = "Бишкек";                 // string
const studentEmail = "felix.dev@example.com"; // string
let studentAge = 18;                          // number
const isStudent = true;                       // boolean

document.getElementById("developer-name").textContent = "Привет! Я " + studentName + " 👋";
document.getElementById("developer-position").textContent = "Специализация: " + studentRole;
document.getElementById("developer-city").innerHTML = '<span class="info-icon">📍</span> Город: ' + studentCity;
document.getElementById("developer-email").innerHTML = '<span class="info-icon">✉️</span> Email: ' + studentEmail;

console.log("Имя:", studentName);
console.log("Профессия:", studentRole);
console.log("Возраст:", studentAge);
console.log("Студент:", isStudent);


// =========================================================
// ЗАДАНИЕ 2. Статистика и вычисления
// =========================================================
const completedProjects = 4;
const newProjects = 2;
const studyMonths = 6;
const skillsTotal = 5;

// 5 арифметических операторов: +, -, *, /, %
const totalProjects = completedProjects + newProjects; // 6 (+)
const remainingGoal = 10 - totalProjects;              // 4 (-)
const estimatedTasks = totalProjects * 5;              // 30 (*)
const avgPerMonth = totalProjects / studyMonths;       // 1 (/)
const oddCheck = totalProjects % 2;                    // 0 (%)

console.log("Всего проектов (+):", totalProjects);
console.log("Осталось до цели (-):", remainingGoal);
console.log("Оценка задач (*):", estimatedTasks);
console.log("Среднее за 6 месяцев (/):", avgPerMonth);
console.log("Остаток от деления на 2 (%):", oddCheck);

// 5 операторов присваивания: =, +=, -=, ++, --
let currentProjects = completedProjects; // 4 (=)
currentProjects += newProjects;          // 6 (+=)
console.log("После += 2:", currentProjects);

currentProjects -= 1;                    // 5 (-=)
console.log("После -= 1:", currentProjects);

currentProjects++;                       // 6 (++)
console.log("После ++:", currentProjects);

currentProjects--;                       // 5 (--)
console.log("После --:", currentProjects);

// Преобразование типов Number() и String()
const bonusProjects = Number("3") + 2; // 5
console.log("Number('3') + 2:", bonusProjects);

// Вывод в блок #statistics
document.getElementById("stat-projects").textContent = String(totalProjects);
document.getElementById("stat-experience").textContent = String(studyMonths);
document.getElementById("skills-count").textContent = String(skillsTotal);


// =========================================================
// ЗАДАНИЕ 3. Строки и описание профиля
// =========================================================
const devName = "Феликс";
const devRole = "Веб-разработчик";
const projectName = "Growing Landing";

console.log("Длина имени:", devName.length);                 // 6
console.log("Название проекта:", projectName.toUpperCase()); // GROWING LANDING
console.log("Профессия:", devRole.toLowerCase());            // веб-разработчик

// 1. Конкатенация через +
const introConcat = "Меня зовут " + devName + ", я " + devRole.toLowerCase() + ".";

// 2. Шаблонная строка с ${}
const introTemplate = `Работаю над учебным проектом ${projectName.toUpperCase()}.`;

// Чтение и замена текста в #greeting-message
const greetingEl = document.getElementById("greeting-message");
console.log("Текст до изменения:", greetingEl.textContent);
greetingEl.textContent = introConcat;

// Заполнение .about-next и #skills-list
document.querySelector(".about-next").textContent = introTemplate;
document.getElementById("skills-list").innerHTML = "<span>HTML5</span><span>CSS3</span><span>JavaScript</span>";

console.log(introConcat);
console.log(introTemplate);


// =========================================================
// ЗАДАНИЕ 4. Проверка типов и диагностика
// =========================================================
console.log("typeof имени:", typeof studentName);   // "string"
console.log("typeof возраста:", typeof studentAge); // "number"
console.log("typeof статуса:", typeof isStudent);   // "boolean"

// Различие между конкатенацией и сложением:
console.log('"5" + 2:', "5" + 2);                 // "52" (строка)
console.log('Number("5") + 2:', Number("5") + 2); // 7 (число)

// Некорректное преобразование в число:
const invalidNum = Number("Привет");
console.log('Number("Привет"):', invalidNum);     // NaN