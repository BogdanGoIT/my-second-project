"use strict";

// function getPrice(subscription) {
//   let price = 0;

//   if (subscription === "pro") {
//     price = 100;
//   }

//   return price;
// }

// console.log(getPrice("free")); // 0
// console.log(getPrice("pro")); // 100

// Інструкція if...else

// if (condition) {
//   // код, який виконується, якщо умова істинна
// } else {
//   // код, який виконується, якщо умова хибна
// }

// function checkGrade(grade) {
//   if (grade >= 70) {
//     return "Satisfactory";
//   } else {
//     return "Unsatisfactory";
//   }
// }

// console.log(checkGrade(40)); // Unsatisfactory
// console.log(checkGrade(75)); // Satisfactory

// Блок else...if

// if (condition_1) {
//   // код, який виконується, якщо умова (condition_1) істинна
// } else if (condition_2) {
//   // код, який виконується, якщо умова (condition_2) істинна
// } else if (condition_3) {
//   // код, який виконується, якщо умова (condition_3) істинна
// } else {
//   // код, який виконується, якщо всі умови хибні
// }

// const grade = 85;

// if (grade >= 90) {
//   console.log("Perfectly");
// } else if (grade >= 80) {
//   console.log("Good");
// } else if (grade >= 70) {
//   console.log("Satisfactorily");
// } else {
//   console.log("Unsatisfactorily");
// }

// Тернарний оператор

// Тернарний оператор — це коротша синтаксична заміна інструкції if...else. Тернарний оператор дозволяє виконувати певну частину коду залежно від умови.

// <condition> ? <expression if condition is true> : <expression if condition is false>

// Він працює таким чином:

// обчислюється умова condition;
// якщо умова істинна (перетворюється до true), обчислюється вираз після ?;
// якщо умова хибна (перетворюється до false), обчислюється вираз після :;
// значення обчисленого виразу повертається як результат роботи тернарного оператора.

// const age = 20;

// if (age >= 18) {
//   type = "adult";
// } else {
//   type = "child";
// }

// console.log(type); // 'adult'

// let type = age >= 18 ? "adault" : "child";
// console.log(type);

// const a = 5;
// const b = 10;
// let biggerNumber;

// if (a > b) {
//   biggerNumber = a;
// } else {
//   biggerNumber = b;
// }

// console.log(biggerNumber); // 10

// let biggerNumber = a > b ? a : b;

// console.log(biggerNumber);

// function getBiggerNumber(a, b) {
//   return a > b ? a : b;
// }

// console.log(getBiggerNumber(5, 10)); // 10
// console.log(getBiggerNumber(20, 15)); // 20
// console.log(getBiggerNumber(7, 7)); // 7

// Оператор switch

// switch (expression) {
//   case value1:
//     // код, що виконується, якщо вираз (expression) дорівнює value1
//     break;
//   case value2:
//     // код, що виконується, якщо вираз (expression) дорівнює value2
//     break;
//   // ...
//   default:
//     // код, що виконується, якщо вираз (expression) не відповідає жодному значенню
// }

// const fruit = "apple";

// switch (fruit) {
//   case "apple":
//     console.log("Apple selected");
//     break;
//   case "banana":
//     console.log("Banana selected");
//     break;
//   case "orange":
//     console.log("Orange selected");
//     break;
//   default:
//     console.log("The fruit is unknown");
// }

// Оператор break

// const day = 3;

// switch (day) {
//   case 1:
//   case 2:
//   case 3:
//   case 4:
//   case 5:
//     console.log("This is a working day");
//     break;
//   case 6:
//   case 7:
//     console.log("It is a day off");
//     break;
//   default:
//     console.log("Invalid");
// }

// function getSubscriptionPrice(type) {
//   switch (type) {
//     case "starter":
//       return 0;

//     case "professional":
//       return 20;

//     case "organization":
//       return 50;

//     default:
//       return "Invalid subscription type!";
//   }
// }

// console.log(getSubscriptionPrice("professional50"));

// // Глобальна змінна
// const value = "I'm a global variable";

// if (true) {
//   // Можна звернутися до глобальної змінної
//   console.log(value); // "I'm a global variable"
// }

// // Можна звернутися до глобальної змінної
// console.log(value); // "I'm a global variable"

// if (true) {
//   // Локальна змінна
//   const value = "I'm a local variable";
//   console.log(value); // "I'm a local variable"
// }

// // Помилка: локальну змінну не видно за межами блоку
// console.log(value); // ReferenceError: value is not defined

// const globalVar = "Global";

// console.log(globalVar); // Доступ до globalVar з глобальної області видимості
// Немає доступу до aVar, bVar і cVar

// if (true) {
//   const aVar = "A";
//   console.log(globalVar); // Доступ до globalVariable з блоку A
//   console.log(aVar); // Доступ до aVar з блоку A
//   // Немає доступу до bVar і cVar

//   if (true) {
//     const bVar = "B";
//     console.log(globalVar); // Доступ до globalVariable з блоку B
//     console.log(aVar); // Доступ до aVar з блоку B
//     console.log(bVar); // Доступ до bVar з блоку B
//     // Немає доступу до cVar
//   }
// }

// console.log(globalVar); // Доступ до globalVar із глобальної області видимості
// // Немає доступу до aVar, bVar і cVar

// if (true) {
//   const cVar = "C";
//   console.log(globalVariable); // Доступ до globalVar з блоку C
//   console.log(cVar); // Доступ до cVar з блоку C
//   // Немає доступу до aVar і bVar
// }

// console.log(globalVar); // Доступ до globalVar із глобальної області видимості
// // Немає доступу до aVar, bVar і cVar

// Логічні значення

// Логічні значення true та false залишаються незмінними.

// console.log(Boolean(true)); // true
// console.log(Boolean(false)); // false

// Числа

// Число 0, значення NaN, null і undefined завжди перетворюються на false. Усі інші числа перетворюються на true.

// console.log(Boolean(NaN)); // false
// console.log(Boolean(null)); // false
// console.log(Boolean(undefined)); // false
// console.log(Boolean(0)); // false
// console.log(Boolean(3.14)); // true
// console.log(Boolean(-10)); // true

// Значення в умові інструкцій if приводиться до false .

// Отже, виконується код із блоку else.

// if (null) {
//   console.log("Block if");
// } else {
//   console.log("Block else");
// }

// if (0) {
//   console.log("Block if");
// } else {
//   console.log("Block else");
// }

// Значення в умові інструкції if приводиться до true .
// Отже, виконується код із блоку if.

// if (5) {
//   console.log("Block if");
// } else {
//   console.log("Block else");
// }

// У прикладі в умові інструкції if вказаний порожній рядок.

// Порожній рядок приводиться до false. Отже, виконується код із блоку else.

// if ("") {
//   console.log("Block if");
// } else {
//   console.log("Block else");
// }

// В умові інструкції — рядок "batman".

// Отже, if наводиться до true. Виконується код із блоку if.

// if ("batman") {
//   console.log("Block if");
// } else {
//   console.log("Block else");
// }

// Оператор "І"(&&) наводить усі операнди до логічного типу(true або false) і повертає значення одного з них.Дозволяє перевірити, чи виконані всі умови у виразі.

// У наступних прикладах обидва операнди перетворюються на true. Обчислення відбуваються зліва направо, тому результатом буде значення правого операнда.
// console.log("hello" && 5); // 5
// console.log(5 && "hello"); // "hello"

// console.log("mango" && "poly"); // "poly"
// console.log("poly" && "mango"); // "mango"

// console.log(3 && true); // true
// console.log(true && 3); // 3

// А ось у цьому прикладі один із операндів буде приведений до false, отже, результатом буде хибний операнд.

// console.log("hello" && 0); // 0
// console.log(0 && "hello"); // 0

// console.log(3 && false); // false
// console.log(false && 3); // false

// console.log(0 && ""); // 0
// console.log("" && 0); // ""

// У прикладі вище змінна a має одночасно задовольняти дві умови: бути 1) більшою за 10, але 2) меншою за 30. Перевірку одночасного виконання двох умов ми робимо за допомогою оператора &&. Спочатку обчислюємо вирази в операндах.

// const a = 20;
// console.log(a > 10 && a < 30); // true && true -> true

// const b = 50;
// console.log(b > 10 && b < 30); // true && false -> false
// console.log(b > 80 && b < 120); // false && true -> false

// Оператор && може бути не тільки самостійною умовою, а й частиною більш складних умов, наприклад, в умові інструкції if

// const screenWidth = 700;
// const sm = 320;
// const md = 768;
// const lg = 1200;

// if (screenWidth <= sm) {
//   console.log("Mobile screen");
// } else if (screenWidth > sm && screenWidth <= md) {
//   console.log("Tablet screen");
// } else if (screenWidth > md && screenWidth <= lg) {
//   console.log("Desktop screen");
// } else {
//   console.log("Godzilla screen");
// }

// Як працює код:

// 1) Перевіряється перша умова:

// if (700 < 320)

// Число 700 не менше 320, тому вираз false.
// Блок if пропускається.

// 2) Переходимо до else if:

// else if (screenWidth > sm && screenWidth ≤ md)

// Перевіряється перша частина: 700 > 320 // true
// Потім друга частина: 700 <= 768 // true
// Вираз має оператор && (логічне "і"), який повертає true, тільки якщо обидві частини true.У нашому випадку обидві true, тому true && true дає true.

// 3) Оскільки умова else if спрацювала (true), виконується її код:

// console.log("Tablet screen");

// Якщо б ми створювали функцію для перевірки типу екрану, то вона виглядала би наступним чином:

// function getScreenType(screenWidth) {
//   const sm = 320;
//   const md = 768;
//   const lg = 1200;

//   if (screenWidth <= sm) {
//     return "Mobile screen";
//   } else if (screenWidth > sm && screenWidth <= md) {
//     return "Tablet screen";
//   } else if (screenWidth > md && screenWidth <= lg) {
//     return "Desktop screen";
//   } else {
//     return "Godzilla screen";
//   }
// }

// console.log(getScreenType(700)); // "Tablet screen"
// console.log(getScreenType(1200)); // "Desktop screen"
// console.log(getScreenType(1500)); // "Godzilla screen"
// console.log(getScreenType(320)); // "Mobile screen"

// Як працює функція:

// 1) Приймає screenWidth – ширину екрану як аргумент.

// 2) Перевіряє умови по черзі:

// ﻿Якщо screenWidth <= 320, повертає "Mobile screen".
// Якщо screenWidth більше 320, але не більше 768, повертає "Tablet screen".
// Якщо screenWidth більше 768, але не більше 1200, повертає "Desktop screen".
// Якщо ширина більша за 1200, повертає "Godzilla screen".
// 3) Використовує return, щоб функція могла повертати значення, а не просто виводити в консоль.

// function isNumberInRange(start, end, number) {
//   if (number >= start && number <= end) {
//     return true;
//   }
//   return false;
// }

// console.log(isNumberInRange(20, 50, 76));

// Оператор "АБО" (||) перетворює всі операнди до логічного типу (true або false) і повертає значення одного з них.

// Дозволяє перевіряти, чи є хоча б один із операндів "істинним”.

// Обчислення оператора відбувається зліва направо.

// Якщо хоча б один із операндів можна перетворити на true, результатом логічного «АБО» буде цей операнд.

// console.log(true || false); // true
// console.log(false || true); // true

// console.log(5 || false); // 5
// console.log(false || 5); // 5

// console.log("hello" || 0); // "hello"
// console.log(0 || "hello"); // "hello"

// Як тільки логічний оператор “АБО” знайшов операнд, який перетворюється на true, він зупиняється та повертає його значення. Якщо до істини було перетворено перший операнд, то другий навіть не буде оцінюватися. Це може мати практичне застосування, особливо коли другий операнд є виразом, який має високу вартість обчислення.
// console.log(5 || 3); // 5
// console.log(3 || 5); // 3

// console.log("mango" || "poly"); // "mango"
// console.log("poly" || "mango"); // "poly"

// Якщо всі операнди перетворюються на false, результатом буде значення крайнього правого операнда.

// console.log(0 || false); // false
// console.log(false || 0); // 0

// console.log(null || ""); // ""
// console.log("" || null); // null

// Оператор "АБО" замикається на вірному операнді і повертає значення операнда, на якому запнувся, або значення крайнього правого операнда. Якщо лівий операнд був перетворений на true, правий операнд не обчислюється.

// const a = 5;
// console.log(a < 10 || a > 30); // true || false -> true

// const b = 50;
// console.log(b < 10 || b > 30); // false || true -> true

// const c = 20;
// console.log(c - 20 || c * 2); // 0 || 40 -> 40

// const screenWidth = 700;
// const sm = 320;
// const md = 768;
// const lg = 1200;

// // У консолі буде пусто, якщо жодна з умов не перетворилась на true
// if (screenWidth <= sm || screenWidth > md) {
//   console.log("Mobile or Desktop screen");
// }

// function checkAccess(subType) {
//   if (subType === "pro" || subType === "vip") {
//     return true;
//   }

//   return false;
// }

// console.log(checkAccess("free"));

// Логічне «НІ» приводить операнд до логічного значення (true або false) і потім заперечує (інвертує) його, тобто заміняє на протилежне: true —> false, а false —> true.

// console.log(!true); // false
// console.log(!false); // true
// console.log(!3); // !3 -> !true -> false
// console.log(!"Mango"); // !"Mango" -> !true -> false
// console.log(!0); // !0 -> !false -> true
// console.log(!""); // !"" -> !false -> true
// console.log(!null); // !null -> !false -> true

// На практиці логічне заперечення використовується для перевірки від зворотного. Наприклад, можна дозволити написати повідомлення в чаті, лише якщо користувач не заблокований.

// const isBlocked = false;
// const canChat = !isBlocked; // !false -> true

// if (canChat) {
//   console.log("Can type in chat!");
// } else {
//   console.log("Blocked from typing in chat!");
// }

// У прикладі вище бачимо, що значення змінної isBlocked — false . Користувач не заблокований. Результатом canChat буде true .

// Якщо значення змінної isBlocked — true, користувач заблокований. У такому разі результат обчислення canChat буде false. Отже, умова if заборонить користувачеві писати в чаті.

// const isBlocked = true;
// const canChat = !isBlocked; // !true -> false

// if (canChat) {
//   console.log("Can type in chat!");
// } else {
//   console.log("Blocked from typing in chat!");
// }

// Логічне заперечення можна поєднувати з іншими логічними операторами. Наприклад, якщо умова можливості писати в чаті залежить від статусу онлайн і блокування.

// const isOnline = true;
// const isBlocked = false;
// const canChat = isOnline && !isBlocked;
// // true && !false -> true && true -> true

// if (canChat) {
//   console.log("Can type in chat!");
// } else {
//   console.log("Blocked from typing in chat!");
// }

// Тепер створимо функцію:

// function canUserChat(isOnline, isBlocked) {
//   const canChat = isOnline && !isBlocked;

//   if (canChat) {
//     return "Can type in chat!";
//   } else {
//     return "Blocked from typing in chat!";
//   }
// }

// console.log(canUserChat(true, false)); // "Can type in chat!"
// console.log(canUserChat(true, true)); // "Blocked from typing in chat!"
// console.log(canUserChat(false, false)); // "Blocked from typing in chat!"
// console.log(canUserChat(false, true)); // "Blocked from typing in chat!"

// Властивості

// objectName.property

// Щоб добре розрізняти властивості та методи, варто згадати, що властивості — це описові характеристики сутності. У прикладі з кавою — це колір, кількість цукру, температура. Наприклад, у програмуванні рядок має властивість length, яка повертає кількість символів у рядку. Для доступу до властивості використовується синтаксис із крапкою:

// const message = "JavaScript is awesome";
// console.log(message.length); // 21

// Методи

// Методи — це дії, які можна виконати із сутністю, такі як додати цукор чи підігріти. У програмуванні дані також заздалегідь мають певні методи, які дозволяють виконувати різні операції, наприклад, перетворення рядка в різний регістр.

// Виклик методу дуже схожий на доступ до властивості, але наприкінці додаються круглі дужки, як при виклику функції:

// objectName.method()

// Ось приклад використання (виклику) методу toUpperCase() для перетворення рядка у верхній регістр:

// const message = "JavaScript is awesome";
// console.log(message.toUpperCase()); // "JAVASCRIPT IS AWESOME"

// Методи та властивості не можуть існувати самостійно без сутності, частиною якої вони є. Не можна викликати метод рядка trim() без рядка, не можна отримати значення властивості length без рядка або масиву.

// Метод slice()

// Метод slice() використовується для створення копії частини або всього рядка без зміни оригінального рядка. Він дозволяє витягувати підрядок з вихідного рядка, вказуючи початковий та кінцевий індекси.

// Синтаксис методу slice() виглядає так:

// str.slice(startIndex, endIndex)

// де:

// str — вихідний рядок, з якого робитиметься копія.
// startIndex — індекс, з якого починається копіювання елементів рядка.
// endIndex — індекс, до якого (не включаючи) йде копіювання елементів рядка.

// Метод slice() копіює підрядок із вихідного рядка, починаючи з індексу startIndex і до (не включаючи) індексу endIndex, і повертає цю копію як новий рядок.

// const fullName = "Jacob Mercer";
// console.log(fullName.slice(0, 4)); // 'Jaco'
// console.log(fullName.slice(3, 9)); // 'ob Mer'
// console.log(fullName.slice(0, fullName.length)); // 'Jacob Mercer'

// Параметр endIndex є необов'язковим.

// Якщо endIndex не вказаний, витягуються всі елементи до кінця рядка.
// const fullName = "Jacob Mercer";
// console.log(fullName.slice(1)); // 'acob Mercer'
// console.log(fullName.slice(3)); // 'ob Mercer'

// Якщо викликати метод slice() без аргументів, він створює точну копію рядка і повертає її.
// const fullName = "Jacob Mercer";
// console.log(fullName.slice()); // 'Jacob Mercer'

// Результат виклику методу slice() можна зберігати в змінній для подальшого використання.
// const fullName = "Jacob Mercer";
// const firstName = fullName.slice(0, 5);
// const lastName = fullName.slice(6);

// console.log(fullName); // "Jacob Mercer"
// console.log(firstName); // "Jacob"
// console.log(lastName); // "Mercer"

// Метод slice() корисний, коли потрібно отримати певну частину рядка або створити копію для подальшого використання, не змінюючи вихідний рядок.

// function getSubstring(string, length) {
//   return string.slice(string, length);
// }

// console.log(getSubstring("Hello world", 8));

// Методи toLowerCase() і toUpperCase()

// Методи рядків toLowerCase() та toUpperCase() використовуються для зміни регістру символів у рядку. Обидва методи не змінюють вихідний рядок, а повертають новий рядок у відповідному регістрі.

// Метод toLowerCase() повертає новий рядок, у якому всі символи вихідного рядка перетворені в нижній регістр.

// const message = "Welcome to Bahamas!";
// console.log(message.toLowerCase()); // "welcome to bahamas!"
// console.log(message); // "Welcome to Bahamas!"

// Метод toUpperCase() повертає новий рядок, у якому всі символи вихідного рядка перетворені у верхній регістр.

// const message = "Welcome to Bahamas!";
// console.log(message.toUpperCase()); // "WELCOME TO BAHAMAS!"
// console.log(message); // "Welcome to Bahamas!"

// Розгляньмо ситуацію:

// При пошуку за ключовим словом, користувач вводить рядок 'saMsUng', а його треба порівняти з рядком 'samsung' або 'SAMSUNG'.

// console.log("saMsUng" === "samsung"); // false
// console.log("saMsUng" === "SAMSUNG"); // false

// Щоб не вимагати абсолютно точного введення, можна зробити «нормалізацію» введеного користувачем рядка, тобто перетворити всі його символи у верхній або нижній регістр.

// const brandName = "samsung";
// const userInput = "saMsUng";
// const lowercaseInput = userInput.toLowerCase();

// console.log(brandName); // 'samsung'
// console.log(userInput); // 'saMsUng'
// console.log(userInput === brandName); // false
// console.log(lowercaseInput); // 'samsung'
// console.log(lowercaseInput === brandName); // true

// function normalizeInput(input, to) {
//   if (to === "upper") {
//     return input.toUpperCase();
//   }

//   return input.toLowerCase();
// }

// console.log(normalizeInput("This ISN'T SpaM", "upper"));

// Метод includes()

// Метод рядків includes() використовується для перевірки наявності підрядка у рядку. Він повертає логічне значення true, якщо підрядок знайдено, і false, якщо підрядок відсутній.

// Синтаксис методу includes() виглядає так:

// str.includes(substring)

// де:

// str — вихідний рядок, у якому ми шукаємо підрядок;
// substring — підрядок, який ми хочемо знайти у вихідному рядку.

// Приклад використання методу includes():
// const username = "Jacob Mercer";

// console.log(username.includes("Jacob")); // true
// console.log(username.includes("John")); // false
// console.log(username.includes("Mercer")); // true
// console.log(username.includes("Doe")); // false

// Регістр символів у рядку й підрядку має значення. Літера a, наприклад, не дорівнює літері A.
// const username = 'Jacob Mercer';

// console.log(username.includes('Jacob')); // true
// console.log(username.includes('jacob')); // false
// console.log(username.includes('Mercer')); // true
// console.log(username.includes('mercer')); // false

// Метод includes() корисний, коли нам необхідно виконати зазначені дії за умови, коли рядок містить певний підрядок.

// const message = "Please buy our stuff!";
// const hasSpam = message.includes("buy");

// if (hasSpam) {
//   console.log("Warning: This message contains forbidden words.");
// } else {
//   console.log("You can safely open this message.");
// }

// function checkForName(fullName, firstName) {
//   const lowerCasefullName = fullName.toLowerCase();
//   const lowerCasefirstName = firstName.toLowerCase();

//   return lowerCasefullName.includes(lowerCasefirstName) ? true : false;
// }

// console.log(checkForName("Caty Stars", "Andromeda"));

// Метод startsWith() перевіряє, чи починається рядок із зазначеного підрядка.

// str.startsWith(substr);

// substr — це рядок, з якого має починатися вихідний рядок.
// const str = "Hello, world!";

// console.log(str.startsWith("Hello")); // true
// console.log(str.startsWith("hello")); // false (метод чутливий до регістру)

// Метод endsWith() перевіряє, чи закінчується рядок вказаним підрядком.

// str.endsWith(substr);

// Він також приймає аргументом підрядок, присутність якого потрібно перевірити.
// const str = "Hello, world!";

// console.log(str.endsWith("world!")); // true
// console.log(str.endsWith("World!")); // false (метод чутливий до регістру)

// Зверни увагу!
// Обидва методи чутливі до регістру символів. Це означає, що під час порівняння підрядка з вихідним рядком регістр символів має збігатися. Якщо в ці методи не передати аргумент, то він повертає false.

// function checkFileExtension(fileName, ext) {
//   return fileName.endsWith(ext)
//     ? "File extension matches"
//     : "File extension does not match";
// }

// console.log(checkFileExtension("styles.css", ".js"));

// Метод indexOf() використовується для пошуку першого входження підрядка в рядок. Він повертає:

// індекс першого входження (індекс першого символу) підрядка, якщо він знайдений або
// -1, якщо підрядок не виявлено

// Синтаксис:

// str.indexOf(substr)

// str — вихідний рядок, у якому потрібно виконати пошук;
// substr — рядок, який потрібно знайти у вихідному рядку.

// const message = "Welcome to Bahamas!";
// const index = message.indexOf("to");
// console.log(index); // 8

// У цьому прикладі у нас є рядок message. Ми хочемо знайти перше входження підрядка "to". Метод indexOf() виконує пошук у рядку і повертає 8 — індекс першого входження "to".

// Якщо підрядок не знайдено, метод indexOf() поверне -1:
// const message = "Welcome to Bahamas!";
// const index = message.indexOf("hello");
// console.log(index); // -1

// Метод indexOf() корисний, коли тобі потрібно перевірити, чи містить рядок певний підрядок і отримати його індекс, якщо його знайдено. Цей метод в аргументи може приймати рядок або число. Якщо в аргументах буде число, то воно автоматично перетвориться у рядок. А якщо нічого не передати, то поверне число -1.

// function getFileName(file) {
//   const newFile = file.indexOf(".");

//   if (newFile !== -1) {
//     return file.slice(0, newFile);
//   }
//   return file;
// }

// console.log(getFileName("app"));

// Метод trim() використовується для видалення початкових і кінцевих пробілів із рядка.
// Це дозволяє "очистити" рядок від зайвих пробілів, наприклад під час обробки введення тексту користувачем в елементи форми, видаливши зайві пробіли, які могли бути додані випадково.

// Синтаксис:

// str.trim()

// const input = " JavaScript is awesome!    ";
// const trimmedInput = input.trim();
// console.log(trimmedInput); // "JavaScript is awesome!"
// console.log(input); // " JavaScript is awesome!    "

// У цьому прикладі метод trim() видаляє пробіли на початку та наприкінці рядка, залишаючи тільки текст "JavaScript is awesome!".

// Зверни увагу!
// Метод trim() не змінює вихідний рядок, а повертає новий рядок без початкових і кінцевих пробілів.

// function createFileName(name, ext) {
//   const trimmedInput = name.trim();
//   return `${trimmedInput}.${ext}`;
// }

// console.log(createFileName("report ", "csv"));

// while (condition) {
//   statement; // код, тіло циклу
// }

// Умова обчислюється перед кожною ітерацією циклу.
// Якщо умова оцінюється як true, виконується код у тілі циклу (одна ітерація)
// Якщо умова оцінюється як false, виконання циклу переривається і скрипт продовжує виконувати інструкції після циклу

// Цикл while — це цикл з передумовою, тобто він виконується доки істинна певна умова, зазначена перед його початком. Цю умову перевіряють до виконання тіла циклу, тому тіло може бути не виконано жодного разу, якщо умова від самого початку хибна.

// let count = 0;

// while (count < 10) {
//   console.log(`Count: ${count}`);
//   count += 1;
// }

// function countClients(clientCounter, maxClients) {
//   let counter = clientCounter; // створюємо локальну змінну

//   while (counter < maxClients) {
//     console.log(counter);
//     counter += 1;
//   }
// }

// countClients(18, 25);

// Покрокове виконання:

// Виклик countClients(18, 25):

// 1) Перша ітерація:

// counter = 18
// 18 < 25 → true, друкується 18, counter стає 19.
// 2) Друга ітерація:

// counter = 19
// 19 < 25 → true, друкується 19, counter стає 20.
// 3) Цикл триває, поки counter = 25, тоді 25 < 25 → false, і він завершується.

// function calculateTotal(number) {
//   let totalNumber = 0;
//   let counter = 0;
//   while (counter < number) {
//     counter += 1;
//     totalNumber += counter;
//   }

//   return totalNumber;
// }

// console.log(calculateTotal(18));

// Цикли while і do...while працюють схожим чином, але мають одну ключову відмінність. Під час використання циклу do...while код у тілі циклу виконується принаймні один раз, навіть якщо умова не виконується з самого початку.

// Синтаксис:

// do {
//    statement // код, який буде виконуватися
// } while (condition);

// Блок коду всередині do виконується в перший раз незалежно від виконання умови.

// Потім, після кожної ітерації, перевіряється умова. Якщо умова оцінюється як true, цикл продовжує виконуватися; якщо — як false, цикл завершується.

// let count = 0;

// do {
//   console.log(`Count: ${count}`);
//   count += 1;
// } while (count < 5);

// У прикладі код усередині циклу do виконається один раз, навіть якщо count більше або дорівнює 5.

// Після цього умову буде перевірено, і якщо count менше 5, цикл продовжить виконуватися.

// Цикл do...while корисний, коли потрібно, щоб код у блоці виконався хоча б один раз, незалежно від умови.

// Цикл for також дозволяє виконувати код, що повторюється, багато разів. На відміну від циклів while і do…while, цикл for має змінну-лічильник. Змінна-лічильник оголошується за допомогою ключового слова let (оголошення через const видасть помилку). На кожній ітерації після виконання коду з тіла циклу вона змінює своє значення від заданого початкового до кінцевого з певним кроком.

// Синтаксис циклу for:

// for (Ініціалізація; Умова; Пост-вираз) {
//   // Тіло циклу
// }

// for (let i = 0; i <= 20; i += 5) {
//   console.log(i);
// }

// У наведеному прикладі циклу for змінна i ініціалізується значенням 0. Цикл виконується доти, доки i менша або дорівнює 20. Після кожної ітерації значення i збільшується на 5. У результаті в консоль будуть виведені числа 0, 5, 10, 15 і 20.

// Також можна зробити зворотний відлік, змінивши умову і зменшуючи лічильник на якесь значення після кожної ітерації.
// for (let i = 20; i >= 0; i -= 5) {
//   console.log(i);
// }

// У наведеному прикладі циклу for змінна i ініціалізується значенням 20. Цикл виконується доти, доки i більше або дорівнює 0. Після кожної ітерації значення i зменшується на 5. У результаті в консоль будуть виведені числа 20, 15, 10, 5 і 0.

// Напишемо фукнцію яка підсумовує всі числа від 0 до заданого числа і повертає результат:
// function sumUpTo(number) {
//   let sum = 0;

//   for (let i = 0; i <= number; i += 1) {
//     sum += i;
//   }

//   return sum;
// }

// console.log(sumUpTo(5)); // 15
// console.log(sumUpTo(10)); // 55
// console.log(sumUpTo(0)); // 0

// Як працює функція:

// 1) Приймає один параметр – number, який визначає, до якого числа потрібно підсумовувати.

// 2) Оголошує змінну sum і встановлює її в 0 – у ній накопичуватиметься сума.

// 3) Запускає цикл for:

// for (let i = 0; i <= number; i += 1) {

// i починається з 0.
// Працює, поки i <= number.
// Після кожної ітерації i збільшується на 1.

// 4) Додає поточне значення i до sum:

// sum += i;

// 5) Після завершення циклу повертає підсумоване значення sum у зовнішній код.

// function calculateTotal(number) {
//   let sum = 0;
//   for (let i = 1; i <= number; i += 1) {
//     sum += i;
//   }

//   return sum;
// }
// console.log(calculateTotal(7));

// Префіксний інкремент (++value) спочатку збільшує значення змінної, а потім використовує нове значення у виразі.
// let x = 5;
// const y = ++x;
// console.log(x); // 6
// console.log(y); // 6

// Постфіксний інкремент (value++) спочатку використовує поточне значення змінної у виразі, а потім виконує збільшення значення.
// let x = 5;
// const y = x++;
// console.log(x); // 6
// console.log(y); // 5

// Префіксний декремент (--value) спочатку зменшує значення змінної, а потім використовує нове значення у виразі.
// let x = 5;
// const y = --x;
// console.log(x); // 4
// console.log(y); // 4

// Постфіксний декремент (value--) спочатку використовує поточне значення змінної у виразі, а потім виконує зменшення значення.
// let x = 5;
// const y = x--;
// console.log(x); // 4
// console.log(y); // 5

// Ці операції корисні, коли тобі потрібно змінювати значення змінних одразу на одиницю, що може бути важливо, наприклад, при створенні лічильників у циклах, замість комбінованих операторів += і -=.

// for (let i = 0; i <= 5; i++) {
//   console.log(i);
// }

// У прикладі циклу for вище, змінна i ініціалізується значенням 0, і цикл виконується доти, доки i менше або дорівнює 5. Після кожної ітерації значення i збільшується на 1. У результаті в консоль будуть виведені числа від 0 до 5.

// function calculateEvenTotal(number) {
//   let sum = 0;
//   for (let i = 0; i <= number; i++) {
//     if (i % 2 == 0) {
//       sum += i;
//     }
//   }

//   return sum;
// }

// console.log(calculateEvenTotal(3));

// Оператор break використовується в циклі для переривання його виконання. Коли оператор break зустрічається всередині циклу, виконання циклу негайно припиняється, і керування передається до наступної інструкції після циклу.

// Оператор break зазвичай використовується разом з умовними операторами або операторами порівняння всередині циклу, щоб перевіряти певну умову і, якщо вона виконується, переривати виконання циклу.

// Ось приклад використання оператора break у циклі for:
// for (let i = 0; i < 10; i += 1) {
//   console.log(i);

//   if (i === 5) {
//     console.log("Met the number 5, interrupt the execution of the cycle");
//     break;
//   }
// }

// console.log("Log after cycle");

// У цьому прикладі цикл for мав би виконуватися, доки значення змінної i менше 10. Але в тілі циклу є умова if (i === 5), яка перевіряє, чи дорівнює значення i числу 5. Коли ця умова стає істинною, тіло if виконується і застосовується оператор break, і виконання циклу припиняється. Таким чином, у консоль будуть виведені числа від 0 до 5 (включно), а цикл завершиться.

// const start = 6;
// const end = 17;
// let number;

// for (let i = start; i < end; i++) {
//   if (i % 5 == 0) {
//     number = i;
//     break;
//   }
// }

// Коли оператор break зустрічається всередині циклу, виконання циклу негайно припиняється, і керування передається на наступну інструкцію за циклом, навіть якщо цикл знаходиться всередині функції. Тобто оператор break не припиняє виконання функції, а тільки перериває цикл.

// function findNumber(max, target) {
//   console.log("Log in the body of the function before the cycle");

//   for (let i = 5; i <= max; i += 1) {
//     console.log("Current counter value i:", i);

//     if (i === target) {
//       console.log(`Found the number $ {target}, interrupt the cycle`);
//       break;
//     }
//   }

//   console.log("Log in body function after cycle");
// }

// findNumber(10, 6);
// console.log("Log after exiting function");

// Для того щоб переривати виконання одразу циклу і функції і повернути результат у зовнішній код, є оператор return.

// У прикладі шукаємо число 6. Щойно виконається умова if, робимо повернення, яке перерве виконання циклу і функції.

// function findNumber(max, target) {
//   console.log("Log in the body of the function before the cycle");

//   for (let i = 5; i <= max; i += 1) {
//     console.log("Current counter value i:", i);

//     if (i === target) {
//       console.log(
//         `Found the number $ {target}, we make a return, interrupting the loop and function`
//       );
//       return i;
//     }
//   }

//   // Цей console.log не виконується
//   console.log("Log in body function after cycle");
// }

// const result = findNumber(10, 6);
// console.log("Log after exiting function");
// console.log(`Result of function execution ${result}`);

// function findNumber(start, end, divisor) {
//   for (let i = start; i <= end; i++) {
//     if (i % divisor == 0) {
//       return i;
//     }
//   }
// }

// console.log(findNumber(8, 17, 3));
