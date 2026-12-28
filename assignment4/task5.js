// Задача: Напишите async функцию getUserAndPosts. 
// Сначала получите данные о пользователе с id = 2. 
// Затем, используя его id, получите список его постов. 
// Выведите в консоль имя пользователя и количество его постов.

// URL 1: https://jsonplaceholder.typicode.com/users/2 
// URL 2: https://jsonplaceholder.typicode.com/posts?userId=2

async function getUserAndPosts() {
    try {
        let userRes = await fetch('https://jsonplaceholder.typicode.com/users/2');
        let user = await userRes.json();
        let postsRes = await fetch('https://jsonplaceholder.typicode.com/posts?userId=2');
        let posts = await postsRes.json();
        console.log(user.name, posts.length);
    }

    catch (err) {
        console.error(err.message);
        throw err;
    }
};

getUserAndPosts();