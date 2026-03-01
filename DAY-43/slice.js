// -4  -3  -2  -1
// [ 10,20,30,40 ]
//  0   1  2  3

// supports +ve & -ve values

let data = [10,20,30,40]

console.log(data.slice(0));    // [ 10,20,30,40 ]
console.log(data.slice(1));    //    [ 20,30,40 ]
console.log(data.slice(2));    //      [ 30, 40 ]
console.log(data.slice(3));    //          [ 40 ]



console.log(data.slice(-3));    //[ 20, 30, 40 ]
console.log(data.slice(-1));    //[ 40 ]

console.log(data.slice(-1, -3));    //[ ]     -> if 1st > 2nd (returns empty array)

console.log(data.slice(-4, -2));    //[ 10,20 ]
