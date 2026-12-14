// 14. Комбинированное задание (условия + циклы)
// Задание:
// Напишите код, который выводит числа от 1 до 100, но для кратных 3 пишет "Fizz", 
// а для кратных 5 — "Buzz".

const printf = document.getElementById("#");
printf.innerHTML = "";

for (let i = 1; i < 101; i++){
	if (i % 3 == 0){
        printf.innerHTML += "Fizz" + ", ";
    }
    else if (i % 5 == 0){
        printf.innerHTML += "Buzz" + ", ";
    }
    else {
        printf.innerHTML += i + ", ";
    };
};
