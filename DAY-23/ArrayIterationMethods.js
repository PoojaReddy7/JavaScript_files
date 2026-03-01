//looping is done in this way in javascript 

//   forEach()  -> it returns undefined  
//   map()      ->it returns new array

let fruits = ["apple", "mango", "kiwi"];

//forEach() and map()  input === outputlength

/*  arrayName.forEach(function() { })
    arrayName.forEach(()=>{ })     */

/*  arrayName.map(function() { })
    arrayName.map(()=>{ })     */

let resForEach = fruits.forEach((value, index, array) => value);
console.log(resForEach);  //undefined

let resMap = fruits.map((value, index, array) => array);
console.log(resMap);   //newArray













