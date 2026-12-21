// 10. Использование super: 
// Создайте родительский класс User с конструктором, 
// который принимает name, и методом greet(), выводящим "Привет, я User!". 
// Затем создайте дочерний класс Admin, который наследуется от User. 
// В конструкторе Admin используйте super() для передачи name родителю.

class User {
    constructor (name) {
        this.name = name;
    }
    greet() {
        console.log(`Hi, I'm the User`);
    }
}

class Admin extends User {
    constructor (name) {
        super(name);
    }
}