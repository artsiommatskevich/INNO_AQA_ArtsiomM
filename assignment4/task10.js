// Задача: Создайте класс ApiService. В нём должен быть один async метод getData(endpoint), 
// который принимает часть URL (например, 'users/3' или 'posts/5') и возвращает данные с сервера. 
// Продемонстрируйте работу метода, получив данные о комментарии с id = 1.

// URL: https://jsonplaceholder.typicode.com/comments/1

class ApiService {
    async getData(endpoint) {
        try {
            let dataRes = await fetch(`https://jsonplaceholder.typicode.com/${endpoint}`);
            if (!dataRes.ok) {
                throw new Error(`Error occured: ${dataRes.status}`);
            };
            let data = await dataRes.json();
            return data;
        }
        catch {
            console.error(err.message);
            throw err;
        }
    };
};


const api = new ApiService;
async function showComment(){
    const comment = await api.getData('comments/1');
    console.log(comment);
};

showComment();