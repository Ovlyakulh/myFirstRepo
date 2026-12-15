
alert("Hello world!");
console.log("Я начал учить Js");

let title = 'myFirstRepo'
let screens = "Числа, Строки, boolean, null, undefined, Symbol"
let screenPrice = 1000
let rollback = 10
let fullPrice = 15000
let adaptive = true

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

let projectName = prompt("Как называется ваш проект?");
let displayType = prompt("Какие типы экранов нужно разработать?");
screenPrice = prompt("Сколько будет стоить данная работа?");
adaptive = prompt("Нужен ли адаптив на сайте?");

let service1 = prompt("Какой дополнительный тип услуги нужен?");
let servicePrice1 = prompt("Сколько это будет стоить?");
let service2 = prompt("Какой дополнительный тип услуги нужен?");
let servicePrice2 = prompt("Сколько это будет стоить?");

fullPrice = screenPrice + servicePrice1 + servicePrice2;
let servicePercentPrice = Math.ceil(fullPrice - fullPrice * (rollback / 100))


console.log(projectName);
console.log(servicePercentPrice)

if (fullPrice > 30000) {
  console.log("Даем скидку в 10%");
} else if(fullPrice > 15000 && fullPrice < 30000) {
  console.log("Даем скидку в 5%");
  
} else if(fullPrice < 15000 && fullPrice > 0){
  console.log("Скидка не предусмотрена");
  
} else {
  console.log("Что то пошло не так")
}



