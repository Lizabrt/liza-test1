// 1. დაბეჭდეთ რიცხვები 2-დან 8-მდე
for (let i = 2; i <= 8; i++) {
  console.log(i);
}
// 2. 5-დან 35-ის ჩათვლით დაბეჭდეთ ყოველი მეოთხე რიცხვი
for (let i = 5; i <= 35; i += 4) {
  console.log(i);
}
// 3. დაბეჭდეთ 3-დან 8-მდე რიცხვების ნამრავლი
let product = 1;
for (let i = 3; i <= 8; i++) {
  product *= i;
}
console.log(product);
// 4. ობიექტი person და სრული სახელის დაბეჭდვა
const person = {
  firstName: "Liza",
  lastName: "Brt",
  age: 34
};
console.log(person.firstName + " " + person.lastName);
// 5. ბონუსის გამოთვლა ხელფასის მიხედვით
const salary = 1500;
let bonus;

if (salary <= 1000) {
  bonus = salary * 0.2;
} else if (salary <= 2000) {
  bonus = salary * 0.1;
} else if (salary <= 5000) {
  bonus = salary * 0.05;
} else {
  bonus = 0;
}
console.log(bonus);
// 6. მასივი fruits და მისი თითოეული წევრის დაბეჭდვა
const fruits = ["Apple", "Banana", "Orange"];
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
};
// 7. fruits მასივის თავში Grapes, ბოლოში Pineapples
fruits.unshift("Grapes");
fruits.push("Pineapples");
console.log(fruits);
// 8. დაბეჭდეთ 1-დან 34-მდე რიცხვების ჯამი
let sum = 0;
for (let i = 1; i <= 34; i++) {
  sum += i;
}
console.log(sum);
