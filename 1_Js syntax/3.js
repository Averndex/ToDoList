console.log('gyj')
    //Как явно преобразовать переменную к строке?
    //Когда происходит неявное преобразование к строке?

// Явное преобразование
let number = 10;
let string = String(number); 
console.log(string);

// toString()
string = number.toString(); 
console.log(string);

// Неявное преобразование
string = "" + number; 
console.log(string);

    //Как посмотреть длину строки?
let length1 = string.length;
console.log(length1);

    //Как проверить есть ли в строке какое-нибудь слово?
//Метод includes()
let string_1 = "Привет, мир!";
let word = "мир";

  if (string_1.includes(word)) {
    console.log("Слово найдено!");
  } else {
    console.log("Слово не найдено!");
  } 


    //Как взять подстроку от строки?
let substring_1 = string_1.substring(8); 
console.log(substring_1); //  "мир!"
let substring_2 = string_1.substring(2, 6); 
console.log(substring_2); //  "ивет"

let substring_3 = string_1.slice(8); 
console.log(substring_1); //  "мир!"
let substring_4 = string_1.slice(2, 6); 
console.log(substring_2); //  "ивет"
let substring_5 = string_1.slice(-8, -1); 
console.log(substring_5); //"вет, ми"

let substring_6 = string_1.substr(8, 4); //принимает длину подстроки в качестве второго аргумента.
console.log(substring_6); //  "мир"


    //Как преобразовать строку в массив символов?
let array_char1 = string_1.split('');
console.log(array_char1); 
// ["П", "р", "и", "в", "е", "т", ",", " ", "м", "и", "р", "!"] 

let array_char2 = [];
   for (let i = 0; i < string_1.length; i++) {
    array_char2.push(string_1[i]);
   }
   console.log(array_char2); 


let array_char3 = Array.from(string_1);
console.log(array_char3);


   //Как привести строку к верхнему регистру, а потом - к нижнему?
let upper_case = string_1.toUpperCase();
console.log(upper_case);

let lower_case = string_1.toLowerCase();
console.log(lower_case);

   //Что произойдет, если попытаться получить несуществующее в объекте свойство?
const person = {
    name: "ААААА",
    age: 30
};  
console.log(person.surname); // undefined

