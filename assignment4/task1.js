// Задача: Создайте промис, который использует fetch для получения данных о пользователе с id = 5. 
// Если запрос успешен, промис должен разрешиться (resolve) с данными пользователя. 
// Обработайте этот промис с помощью .then(), чтобы вывести в консоль имя и email пользователя.
// URL: https://jsonplaceholder.typicode.com/users/5
 
const url = 'https://jsonplaceholder.typicode.com/users/undefined';

fetch(url)
        .then((response) => response.json())
        .then((user) => console.log(user.name, user.email))
        .catch((err) => console.log(err));

