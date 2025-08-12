
//a - task  
const initialValue = "asuntokionapajaa";
var match = initialValue.match("paja");
var result = match ? match[0] : "not found";
console.log(result);


//b - task
var result = "";
for (let index = 2; index < initialValue.length; index += 3) {
    const _changer = "a";
    const _replacer = "*"
    let res = initialValue[index];
    result += (res == _changer ? _replacer : res).toUpperCase();
}
console.log(result);