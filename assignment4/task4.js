// Задача: Напишите async функцию getTodos, которая получает список всех дел. 
// Выведите в консоль первые 10 дел. Используйте async/await и try/catch.
// URL: https://jsonplaceholder.typicode.com/todos

async function getTodos() {
    try {
        let response = await fetch('https://jsonplaceholder.typicode.com/todos');
        if (!response.ok){
            throw new Error('Error occured while downloading data')
        }
        let todos = await response.json();
        return Array.isArray(todos);
    }
    catch (err) {
         console.log(err);
    }
}

getTodos().then((todos) => console.log(todos.title));

