// substr ->deprecated method
// substr(firstIndex, length)


let fruit ="banana"


console.log(fruit.substr(0));  //banana
console.log(fruit.substr(0,fruit.length));  //banana
console.log(fruit.substr(2,4));  //nana

console.log(fruit.substr(1,fruit.length));  // anana



console.log(fruit.substr(2,fruit.length));  //  nana

console.log(fruit.substr(7,3));     //""

console.log(fruit.substr(-4,fruit.length));   //nana
console.log(fruit.substr(-6,fruit.length));   //banana

console.log(fruit.substr(-1,7));     //a
// console.log(fruit.substr(-1,-7)); ->length always positive 