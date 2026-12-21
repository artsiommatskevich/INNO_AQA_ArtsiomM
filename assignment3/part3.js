// 6. Родительский класс: 
// Создайте родительский класс Shape (Фигура). 
// У него должен быть один метод getArea(), 
// который возвращает строку "Это площадь фигуры".

// 9. Переопределение метода: 
// В дочерних классах Rectangle и Circle 
// переопределите метод getArea().
// * В Rectangle он должен возвращать width * height.
// * В Circle он должен возвращать Math.PI * radius * radius.

class Shape {
    constructor(){
    }
    getArea(){
        console.log(`It's the figure's area`);
    }
}

// 7. Дочерний класс (Прямоугольник): 
// Создайте класс Rectangle, который наследуется от Shape. 
// Его конструктор должен принимать width (ширину) и height (высоту).

class Rectangle extends Shape {
    constructor(width, height){
        this.width = width;
        this.height = height;
    }
    getArea (){
        return this.width * this.height;
    }
}

// 8. Дочерний класс (Круг): 
// Создайте еще один класс Circle, который тоже наследуется от Shape. 
// Его конструктор должен принимать radius (радиус).

class Circle extends Shape {
    constructor(radius){
        this.radius = radius;
    }
    getArea (){
        return Math.PI * this.radius * this.radius;
    }
}