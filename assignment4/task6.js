// Задача: Создайте промис myPromise, который через 3 секунды 
// успешно выполняется (resolve) со строкой "Промис выполнен!". 
// Выведите результат в консоль, используя .then().

const myPromise = new Promise ((resolve, reject) => {
    setTimeout(() => resolve("Промис выполнен!"), 3000);
});

myPromise.then((result) => 
    console.log(result));

