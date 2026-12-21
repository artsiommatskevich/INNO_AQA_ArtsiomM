// 1. Создание класса: 
// Создайте класс Product (Товар) с двумя свойствами: 
// name (название) и price (цена). 
// Не забудьте про конструктор.

// 2. Добавление метода: 
// Добавьте в класс Product метод getPriceWithDiscount(discount), 
// который принимает скидку в процентах (например, 10) 
// и возвращает новую цену с учетом скидки.

class Product {
    constructor (name, price) {
        this.name = name;
        this.price = price;
    }
    getPriceWithDiscount(discount) {
        const promo = 1 - (discount / 100);
        return this.price * promo;
    }
}

// 3. Создание экземпляров: 
// Создайте два экземпляра класса Product: "Телефон" за 50000 и "Ноутбук" за 120000. 
// Выведите в консоль их названия и цены со скидкой 15%.

const phone = new Product("Телефон", 50000);
const laptop = new Product("Ноутбук", 120000);

console.log(phone.name);
console.log(phone.getPriceWithDiscount(15));

console.log(laptop.name);
console.log(laptop.getPriceWithDiscount(15));