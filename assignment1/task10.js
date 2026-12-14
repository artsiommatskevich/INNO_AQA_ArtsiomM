//10. Цикл for
// Задание:
// Выведите все числа от 1 до 10 с помощью цикла for.

const printf = document.getElementById("#");
printf.innerHTML = "";

for (let i = 1; i <= 10; i++) {
	printf.innerHTML += i + " ";
};

