//2. Методы строк (String)
//Задание:
//Создайте строку "JavaScript Basics".
//Выведите ее длину.
//Переведите ее в верхний и нижний регистр.
//Вырежьте слово "Basics" и замените его на "Fundamentals".
let string = "JavaScript Basics"
console.log(string.length)
console.log(string.toUpperCase())
console.log(string.toLowerCase())
let newString = string.replace("Basics", "Fundamentals")
console.log(newString);