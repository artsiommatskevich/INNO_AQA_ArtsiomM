// 13. Работа с объектами (перебор)
// Задание:
// Дан объект { name: "John", age: 25, city: "New York" }.
// Выведите все его ключи и значения.

const person = {name: "John", age: 25, city: "New York"}; 

let text = "";
for (let [key, value] of Object.entries(person)) {
    text += key + ": " + value + "<br>";
};

