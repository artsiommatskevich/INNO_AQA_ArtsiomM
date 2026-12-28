// Задача: Напишите async функцию getParallelData. 
// Используя Promise.all, одновременно запросите данные о пользователе с id = 1 и список всех альбомов. 
// Выведите в консоль имя пользователя и количество полученных альбомов.

// URL 1: https://jsonplaceholder.typicode.com/users/1 
// URL 2: https://jsonplaceholder.typicode.com/albums

async function getParallelData() {
    try {
        let userRes = await fetch('https://jsonplaceholder.typicode.com/users/1');
        let albumsRes = await fetch('https://jsonplaceholder.typicode.com/albums');
        if (!dataRes.ok || !albumsRes.ok) {
            throw new Error(`Error occured while loading data`);
            };
        const [user, albums] = await Promise.all([userRes.json(), albumsRes.json()]);
        console.log(user.name, albums.length);
    }

    catch (err) {
        console.error(err.message);
        throw err;
    }
};

getParallelData();