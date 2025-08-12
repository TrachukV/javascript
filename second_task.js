const prompt = require('prompt-sync')({ sigint: true });
let age;
do {
  const input = prompt("Set age between 18 - 22 : ");
  age = Number(input.trim());
} while (!Number.isInteger(age) || age < 18 || age > 22);

if (age === 22) {
  console.log(`${age} : Old 😊`);
} else {
  console.log(age);
}