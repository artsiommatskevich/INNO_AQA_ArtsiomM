// 4. Приватное свойство: 
// Создайте класс Customer (Покупатель). 
// У него должны быть публичное свойство name и приватное свойство #customerID, 
// которое генерируется как случайное число при создании объекта.

// 5. Публичный метод для приватного свойства: 
// Добавьте в класс Customer публичный метод getCustomerInfo(), 
// который будет возвращать строку вида: "Покупатель: [имя], ID: [айди]". 
// Убедитесь, что получить доступ к #customerID напрямую невозможно.

class Customer {
    #customerID = Math.random()*1000000;
    constructor (name){
        this.name = name;
    }
    
    getCustomerInfo() {
        return `Покупатель: ${this.name}, ID: ${this.#customerID}`;
    }
}

const customer1 = new Customer;
customer1.name = "John Snow";
console.log(customer1.customerID); // expected console output to be "undefined"
