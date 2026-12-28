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

        let titles = todos.slice(0, 10).map((todo) => todo.title);
        console.log(titles);
    }
    catch (err) {
        console.error(err.message);
        throw err;
    }
}

getTodos();