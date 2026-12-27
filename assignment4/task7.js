// Задача: Создайте промис, который через 2 секунды отклоняется (reject) с ошибкой "Произошла ошибка!". 
// Обработайте эту ошибку с помощью .catch() и выведите сообщение в консоль.

const myPromise = new Promise ((resolve, reject) => {
    setTimeout(() => reject("Произошла ошибка!"), 2000);
});

myPromise.catch((result) => {
    console.log(result);
});

