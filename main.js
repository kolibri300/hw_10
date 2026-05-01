const numbers = [1, 5, 8, 12, 3, 15, 7, 20];
const words = ['кіт', 'собака', 'миша', 'папуга', 'хомяк'];

const countItems = (array, condition) => {
    let count = 0;
    for (let i = 0; i < array.length; i++){
        if (condition(array[i])) { 
            count+=1
        }
    }
    return count;
}

// Умови для перевірки:
const isEven = num => num % 2 === 0;
const isLarge = num => num > 10;
const isShort = word => word.length <= 3;

// Тестування
console.log('Парних чисел:', countItems(numbers, isEven));
console.log('Чисел більше 10:', countItems(numbers, isLarge));
console.log('Коротких слів:', countItems(words, isShort));
console.log("--------------------------------");
const names = ["add", "subtract", "multiply", "divide", "pow", "sqrt", "log"]

const calculate = (nameFun, ...numbers) => {
    const i = names.indexOf(nameFun);

    if (i === -1) return "Невідомий оператор";
    return fun[i](...numbers);
}

const fun = [
    (a, b) => a + b,
    (a, b) => a - b,
    (a, b) => a * b,
    (a, b) => a / b,
    (a, b) => a ** b,
    (...a) => Math.sqrt(a[0]),
    (a, b) => Math.log(a) / Math.log(b),
    (...a) => Math.log(a[0])
]

console.log(calculate("sqrt",25))
console.log(calculate("multiply",25,2))
console.log(calculate("add",25,10))
console.log(calculate("log", 25, 5))
console.log("--------------------------------");


const repeatMessage = (times, messageCreator) => {
    for (let i = 0; i < times; i++){
        console.log(messageCreator(i));
    }
}
const first = a => "індекс " + a;
const second = a => "Число " + (a+1);
const third = a => "Привіт " + (a +1) + "-ий раз";

repeatMessage(4, first);
console.log("-------------");
repeatMessage(2, second);
console.log("-------------");
repeatMessage(5, third);

console.log("--------------------------------");


const processMovies = (movies, action) => {
    for (let i = 0; i < movies.length; i++) {
        console.log(action(movies[i], i));
    }
}
const movies = [
  "Inception",
  "The Matrix",
  "Interstellar",
  "Titanic",
  "Avatar",
  "The Dark Knight",
  "Forrest Gump",
  "Gladiator"
];
const f1 = (a,b) => "індекс " + b;
const f2 = (a,b) => b%2===0 ? `${a} находиться в парному індексу` : `${a} не находиться в парному індексу`;
const f3 = (a,b) => (b+1) +"-ий в масиві є " + a;
processMovies(movies, f1)
console.log("-------------");
processMovies(movies, f2)
console.log("-------------");
processMovies(movies, f3)





