// Задача: Создайте два промиса. Первый должен успешно выполниться через 1 секунду, второй — через 2 секунды. 
// Используйте Promise.race чтобы определить, какой из них выполнился первым, и выведите его результат в консоль.

const Promise1 = new Promise((resolve) => {
    setTimeout(resolve, 1000, "Promise1");
});

const Promise2 = new Promise((resolve) => {
    setTimeout(() => resolve("Promise2"), 2000);
});

Promise.race([Promise1, Promise2]).then((x) => {
  console.log(x);
});
