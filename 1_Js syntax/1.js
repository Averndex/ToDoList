// Переменные
let z = 1// нельзя обращаться до обьявления
console.log(z)// блочная область видимости
z = 2           // можно изменять значение
console.log(z)  // Не можем получить доступ к let п-ой до её инициализации

const x = 5// const x - ошибка, нельзя обьяв без зн-я
           // нельзя обращаться до обьявления
           // блочная область видимости
           // нельзя изменять значение, но например, елси этомассив, то можно изменять элементы
           // Не можем получить доступ к сonst п-ой до её инициализации
const color = ["black", "green", "white"] 
color[0] = "pink"
color.push("oreng")
console.log(color) // НО это ошибка color = ["green", "white"]
const phone = {type:"android", model:"600", color:"white"}
phone.color = "red"
phone.owner = "Alex"
console.log("Phone owner is "+ phone.owner)

  // VAR функциональная область видимости,доступны только в пределах текущей функции или глобального объекта, если функции нет 
      // можнообращаться до обьявления переменной  
      // Можно сменить значение 2 способами:
      // var y = 10
      // y = 10
      // Если обратимся к переменной до ее инициализации, то получим undefine
var y = 5

    function foo() {
        console.log(y)
        // undefined
      
        var y = 10
        console.log(y)
        // 10
    }
      
foo()
console.log(y)
      // 5
 

       
// условные операторы
let a = 0;
let b = 2;
let c = 5;

if(b<c){
    console.log(c-b);
} else if(c=b){
    console.log(0)
} else{
    console.log(b-c)
}

let d = (b<c) ? c-b : // короткая запись
    b>c ? b-c: 0
console.log(d);

// циклы

if(b<c){ 
    while(b<c){
        b += 1
    }
}else if(b>c){
    while(b>c){
        c += 1
    }
}
console.log(b, c);

do{
    console.log(a);
    a ++
}while(a<=(b+c));

for( a=0; a<=(b+c); a++){
    if(a==b) continue;// перейдет к следующей интернации
    console.log(a);
    if (a>9) break;// завершает цикл
}

firstfor: for( let d = 1; ; d++){
    for(a=0; a<=(b+c); a++){
        if(a<=b+c) break firstfor
    }
    console.log(d)
}


// различие == ===

// ==
// Сравнивает два значения, пытаясь привести их к одному типу данных перед сравнением

// ===
//Сравнивает два значения без преобразования типов

//В большинстве случаев ===  более безопасен и гарантирует, что сравниваются значения одинакового типа
//Когда важно учитывать тип данных.  Например, при проверке, является ли переменная числом или строкой.
let e = 5;
let f = "5";

console.log(e == f); // true (приведение типов)
console.log(e === f); // false (строгое сравнение)

//this

// this  ссылается на объект, к которому вы применили функцию.
const myObject = {
    name: "My Object",
    sayHello: function() {
      console.log("Привет от " + this.name);
    }
  };

  myObject.sayHello(); 

  function greet(greeting) {
    console.log(greeting + ", " + this.name);
  }

  const myObjectA = {
    name: "My Object"
  };

  greet.call(myObjectA, "Здрваствуй"); // Вывод: "Здрваствуй, My Object"
  greet.apply(myObjectA, ["Привет"]); // Вывод: "Привет, My Object"
  const boundGreet = greet.bind(myObjectA, "Приветик");
  boundGreet(); // Вывод: "Привет, My Object"
  // this  ссылается на объект, переданный в качестве первого аргумента в call или apply, или на объект, к которому привязана функция с помощью bind.

                                                                                                                                                                     

// типы данных

let m;
console.log(typeof m);//undefined тип переменной
console.log(m); // значение переменной


// Перехват ошибок try\catch

try {
    console.log(1);
    fdvtbs
    console.log(2);

} catch(error){
    console.log("error", error);
}

console.loge(4)

