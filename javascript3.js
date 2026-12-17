// 1. ფუნქცია აბრუნებს ორ რიცხვს შორის უდიდესს; ტოლობისას — 0
function getMax(m, n) {
  if (m > n) {
    return m;
  } else if (n > m) {
    return n;
  } else {
    return 0;
  }
}

const maxResult = getMax(8, 5);
console.log("1. უდიდესი რიცხვი:", maxResult);
console.log("1. ტოლი რიცხვები:", getMax(4, 4));

// 2. ფუნქცია აბრუნებს ორი რიცხვის ჯამს
function sum(a, b) {
  return a + b;
}

let x = 12;
let y = 30;

const sumResult = sum(x, y);
console.log("2. ჯამი:", sumResult);

// 3. ფუნქცია პარამეტრის გარეშე — ბეჭდავს სახელს და გვარს (return არ აქვს)
function printMyName() {
  console.log("3. Liza Baratashvili");
}

printMyName();

// 4. ფუნქცია აბრუნებს სრულ სახელს; ბეჭდვა — ფუნქციის გარეთ
function getFullName(firstname, lastname) {
  return firstname + " " + lastname;
}

const fullName = getFullName("Liza", "Baratashvili");
console.log("4. სრული სახელი:", fullName);

// 5. ფუნქცია აბრუნებს 1-დან n-მდე რიცხვების ნამრავლს
function multiplyToN(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result = result * i;
  }
  return result;
}

const productResult = multiplyToN(3);
console.log("5. ნამრავლი (1*2*3):", productResult);

// ===================== ობიექტი student =====================
const student = {
  firstName: "Giorgi",
  lastName: "Beridze",
  age: 21,
  scores: [4, 7, 5, 3, 2],
  fullName: function () {
    return this.firstName + " " + this.lastName;
  },
};

// 6. სრული სახელი (მეთოდით) და ასაკი
console.log("6.", student.fullName() + " " + student.age);

// 7. ფუნქცია იღებს scores მასივს და აბრუნებს ქულების ჯამს
function sumScores(scores) {
  let total = 0;
  for (let i = 0; i < scores.length; i++) {
    total = total + scores[i];
  }
  return total;
}

const scoresTotal = sumScores(student.scores);
console.log("7. ქულების ჯამი:", scoresTotal);

// 8. სახელი და ასაკი ცალ-ცალკე (ფუნქციისა და მეთოდის გარეშე)
console.log("8. სახელი:", student.firstName);
console.log("8. ასაკი:", student.age);


