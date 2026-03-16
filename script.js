// let products = [
//     { id: 1, name: "Laptop", price: 1200, inStock: true },
//     { id: 2, name: "Mouse", price: 25, inStock: true },
//     { id: 3, name: "Keyboard", price: 80, inStock: false },
//     { id: 4, name: "Monitor", price: 300, inStock: true },
//     { id: 5, name: "USB Cable", price: 10, inStock: true }
// ];
// products.forEach(element => {
//     console.log(`The id is ${element.id}\t The name is ${element.name}\t The price is ${element.price} \t Stock is ${element.inStock} \n`);
// });



/*
let result=products.find(element=>element.id==1);
console.log(result);
for(let key in result)
    console.log(result[key]);
*/



/*
let arr=[1,2,3,4,5];
for(element in arr)
    console.log(arr[element]);
*/


/*let availableProducts = products.filter(product => product.name);
console.log(availableProducts);

availableProducts.forEach(element =>{
 for(let e in element){
    console.log(element[e]);
 }
 console.log('\n');
});

*/



/*let productNames = products.map(product => product.name);
productNames.forEach(e=>{
    console.log(e);
});
*/


/*let expensiveProduct = products.some(p => p.price < 10);

document.getElementById('result').innerHTML = expensiveProduct;

*/
/*
let allAvailable = products.every(p => p.inStock);

console.log(allAvailable);
*/


/*let numbers = [10, 20, 32, 43, 4]
let totalPrice = numbers.reduce((sum, n) => {
    return sum+=n;
}, 0);
document.getElementById('result').innerHTML = totalPrice;
*/


/*let totalAvailablePrice = products
  .filter(p => p.inStock)
  .map(p => p.price)
  .reduce((sum, price) => sum + price, 0);

console.log(totalAvailablePrice);
*/
// function sayHello() {
//   return "Hello World!!";
// }
// let add = (a,b)=>{
//     return a+b;
// }
// console.log(add(6,1));
/*function createUser(name='user', age=100) {
  return {
    name: name,
    age: age,
    greet() {
      console.log("Hello " + name + " " +age);
    }
  };
}
let user0= createUser();
let user1 = createUser("Ali", 25);
let user2 = createUser("Ahmad", 30);

user0.greet();
user1.greet();
user2.greet();
*/
/*function createUser(name, age) {
  return {
    name,
    age,
    greet() {
      console.log("Hello " + name);
    }
  };
}
let user1 = createUser("Ali", 25);
let user2 = createUser("Ahmad", 30);

user1.greet();
user2.greet();
*/
/*function createUser(name) {
  return {
    name
  };
}

let u = createUser("Ali");
console.log(u.name);
*/
/*const createUser = (name, age) => ({ name, age });
let user1 = createUser('Ali', 22);
console.log(user1.name);
console.log(user1.age);
*/


/*
for (let i = 1; i <= 5; i++) {
    console.log("Number:", i);
}
*/


/*
let i = 1;

while (i <= 5) {
    console.log("Number:", i);
    i++;
}
*/


/*
let i = 1;

do {
    console.log("Number:", i);
    i++;
} while (i <= 5);
*/


/*
let i = 10;

do {
    console.log("Hello");
} while (i < 5);
*/

/*
let day = 3;

switch (day) {
    case 1:
        console.log("Sunday");
        break;

    case 2:
        console.log("Monday");
        break;

    case 3:
        console.log("Tuesday");
        break;

    default:
        console.log("Unknown day");
}
*/

/*
let age = 20;

let result = age >= 18 ? "Adult" : "Minor";

console.log(result);
*/

/*
let age = 20;
let result;

if (age >= 18) {
    result = "Adult";
} else {
    result = "Minor";
}

console.log(result);
*/

/*
for (let i = 1; i <= 5; i++) {

    let type = i % 2 === 0 ? "Even" : "Odd";

    switch (type) {
        case "Even":
            console.log(i, "is Even");
            break;

        case "Odd":
            console.log(i, "is Odd");
            break;
    }

}
*/

/*
let numbers = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
];

console.log(numbers[0][1]);
*/

/*
let numbers = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

for (let i = 0; i < numbers.length; i++) {

    for (let j = 0; j < numbers[i].length; j++) {
        console.log(numbers[i][j]);
    }

}
*/

/*
let grades = [
    [80, 90, 70],
    [60, 75, 85],
    [95, 88, 92]
];

for (let i = 0; i < grades.length; i++) {

    let sum = 0;

    for (let j = 0; j < grades[i].length; j++) {
        sum += grades[i][j];
    }

    console.log("Student", i + 1, "Total:", sum);
}
*/











