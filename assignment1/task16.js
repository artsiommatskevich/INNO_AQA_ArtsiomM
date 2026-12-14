// 16. Поиск в массиве
// Задание:
// Дан массив [10, 20, 30, 40, 50].
// Проверьте, есть ли в нем число 30.

const numbers = [10, 20, 30, 40, 50];
let check = false;

for (let x of numbers) {
	if (x === 30){
        check = true;
        break;
    };
};

