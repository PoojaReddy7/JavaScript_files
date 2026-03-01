//concat()
var arr = ["siri"]
var arr1 = ["pilli"]

console.log(arr.concat(arr1));      //[ 'siri', 'pilli' ]


var c = [1,2,3]
var d= [4,5,6,7,8,4]
var concated=c.concat(d)
console.log(concated);         //[  1, 2, 3, 4, 5,  6, 7, 8, 4]

//indexOf()
console.log(concated.indexOf(6)); // index of 6 is: 5

//lastIndexOf()
console.log(concated.lastIndexOf(4));  //index is 8


//slice
console.log((concated.slice(1,6)));   //[ 2, 3, 4, 5, 6 ] -> last indexed values is excluded



