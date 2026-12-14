// 11. Цикл while
// Задание:
// Выведите числа от 10 до 1 в обратном порядке с помощью while.

const printf = document.getElementById("#");
printf.innerHTML = "";
let i = 10;
while (i > 0) {
	printf.innerHTML += i + " ";
	i--;
};

