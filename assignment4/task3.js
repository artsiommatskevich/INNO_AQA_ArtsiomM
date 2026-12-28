// Задача: Создайте промис, который делает любой запрос (fetch). 
// Перед тем как вернуть промис, выведите в консоль "Загрузка началась...". 
// Используйте .finally() для обработки этого промиса, чтобы вывести "Загрузка завершена" 
// независимо от того, успешно выполнился запрос или нет.

const url = "https://jsonplaceholder.typicode.com/users/5";

console.log("Загрузка началась...");

fetch(url)
        .then((resp) => {
            if (!resp.ok){
                throw new Error(`Пользователь не найден (HTTP ${resp.status})`);;
            }
            return resp.json();
        })
        .catch((err) => console.error(err.message))
        .finally(() => console.log('Загрузка завершена'));
        