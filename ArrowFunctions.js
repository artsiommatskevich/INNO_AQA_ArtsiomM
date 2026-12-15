// 1. Умножение: 
// Перепишите следующую функцию в виде стрелочной:
const multiply = (a, b) => a * b;

// 2.Фильтрация массива: 
// Напишите стрелочную функцию getPositiveNumbers, 
// которая принимает массив чисел и возвращает новый массив, 
// содержащий только положительные числа.

const array = [n1, n2, n3, n4];

const getPositiveNumbers = (array) => {
    const new_array = [];
    for (let i in array) {
        if (i > 0){
            new_array.push(i);
        }
    };
    return new_array;
};

// 3. Длина строки: 
// Создайте стрелочную функцию getStringLength, 
// которая принимает строку и возвращает её длину.

const getStringLength = (string) => {
    return string.length;
};

