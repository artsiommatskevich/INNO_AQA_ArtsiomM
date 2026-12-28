// Задача: Создайте промис, который пытается получить данные о несуществующем пользователе (например, с id = 11). 
// Внутри промиса проверьте response.ok. Если ответ "не окей", отклоните (reject) промис с ошибкой. 
// Обработайте эту ошибку с помощью .catch() и выведите в консоль сообщение "Пользователь не найден".
// URL: https://jsonplaceholder.typicode.com/users/11

const url = "https://jsonplaceholder.typicode.com/users/11";

fetch(url)
        .then((response) => {
            if (!response.ok) {
                throw new Error('Пользователь не найден');
            }
            return response.json();
        })
        .catch((error) => console.log(error.message));
        