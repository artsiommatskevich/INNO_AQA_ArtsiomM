// 11. Практика "Protected": 
// Создайте класс BankAccount с "защищенным" свойством _balance. 
// Создайте дочерний класс SavingsAccount (Сберегательный счет), 
// у которого будет метод addInterest(rate). 
// Этот метод должен увеличивать _balance на указанный процент rate, 
// используя свойство из родительского класса.

class BankAccount {
    #_balance;
    constructor(_balance) {
        this.#_balance = _balance;
    }
}

class SavingsAccount extends BankAccount {
    constructor(_balance) {
        super(_balance);
    }

    addInterest(rate) {
        this._balance *= (1 + (rate / 100));
        return this._balance;
    }
}

// Финальное задание: 
// Создайте класс Order (Заказ).
// Он должен содержать приватное поле #products (массив).
// Иметь публичный метод addProduct(product), который добавляет экземпляр класса Product (из Задания 1) в заказ.
// Иметь публичный метод getTotalPrice(), который рассчитывает и возвращает общую стоимость всех товаров в заказе.
class Product {
    constructor (name, price) {
        this.name = name;
        this.price = price;
    }
    getPriceWithDiscount(discount) {
        let promo = 1 - (discount / 100);
        return this.price * promo;
    }
}

class Order {
    #products = [];

    addProduct(product) {
        return this.#products.push(product)
    }
    getTotalPrice() {
        let sum = 0;
        for (let product of this.#products) {
            sum += product.price;
        }
        return sum;
    }
}