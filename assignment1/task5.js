//5. Операторы сравнения
// Задание:
// Сравните числа 5 и "5" с помощью == и ===. Объясните разницу.
// Проверьте, больше ли 10 чем 5 и меньше ли 3 чем 1.

// === - both value and type should be equal. 5 === “5” - false
// == - equal to 5 === “5” - true
let x = 10;
if (x > 5) {
	console.log(true);
}
else {
	console.log(false);
};

let y = 3;
if (y < 1) {
	console.log(false);
}
else {
	console.log(true);
};

