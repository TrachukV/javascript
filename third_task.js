//a - task
const initialArray = ["Dog", "Horse", "Cow"];
var str = initialArray.toString();
console.log(`Array: [${initialArray}]`);
console.log(`ArrayStr: ${str}`);

//b - task
var newArray = initialArray.map(item => item);
newArray.push("Cat", "Sheep");
console.log(`New Array: [${newArray}]`);

//c - task 
const searchInput = `Cow`;
if (newArray.includes(searchInput)) {
console.log(`Search result: ${searchInput} Founded`);
} else {
    console.log(`Search result: ${searchInput} Not founded`);
}

//d - task 

const searchInput2 = `CowS`;
if (newArray.includes(searchInput2)) {
console.log(`Search result: ${searchInput2} Founded`);
} else {
    console.log(`Search result: ${searchInput2} Not founded`);
}