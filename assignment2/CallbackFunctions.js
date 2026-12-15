// 1. Универсальный калькулятор: 
// Создайте функцию calculate с тремя параметрами: 
// a, b и operation. operation — это callback-функция. 
// Вызовите calculate с двумя разными колбэками: один для сложения, другой для вычитания.
// Пример вызова: calculate(10, 5, add); // Ожидаемый результат: 15

function calculate(a, b, operation) {
   return operation(a, b);
}

function add (num1, num2) {
    return num1 + num2;
};

function subtract (num1, num2) {
    return num1 - num2;
};

console.log(calculate(10, 5, add)); 
let subresult = calculate(10, 5, subtract);