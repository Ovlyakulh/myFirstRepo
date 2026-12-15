let title, screens, screenPrice, rollback, fullPrice, adaptive;

alert("Hello world!");
console.log("Я начал учить Js");

title = 'myFirstRepo'
screens = "Числа, Строки, boolean, null, undefined, Symbol"
screenPrice = 1000
rollback = 10
fullPrice = 15000
adaptive = true

console.log(title);
console.log(fullPrice);
console.log(adaptive);

console.log(screens.length);
console.log(`Стоимость верстки экранов ${screenPrice} рублей`);
console.log(`Стоимость разработки сайта ${fullPrice} рублей`);

console.log(screens.toLowerCase());
console.log(screens.split());
console.log(
  "Процент отката посреднику за работу " + fullPrice * (rollback / 100),
);
