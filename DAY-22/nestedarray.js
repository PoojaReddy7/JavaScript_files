//nestedArray ->array inside an array

var a=[1, [5,7] ,9]
console.log(a);
console.log("length of a is: "+a.length);


console.log(a[0]);
console.log(a[1]);   //[5,7]
console.log(a[2]);   //9
 
console.log(a[1][0]);  //1st index [5,7]  -> here in zero index value is 5 
console.log(a[1][1]);  //in index1 value is 7



var b =[1, [4, [6, [9], 8]]]
console.log(b.length);  //2

console.log(b[1]);  //[ 4, [ 6, [ 9 ], 8 ] ]
console.log(b[1][1]);  //[ 6, [ 9 ], 8 ]
console.log(b[1][1][0]);  //6
console.log(b[1][1][1]);  //[9]
console.log(b[1][1][1][0]);  //9

console.log("length of b is: "+b.length);


var think=[[[[[[[[[[[[[[[[[]]]]]]]]]]]]]]]]]
console.log(think.length); //1 






    


