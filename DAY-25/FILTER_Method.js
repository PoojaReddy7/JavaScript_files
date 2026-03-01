// filter()
//the input is not equal to output

let arr = [12,21,37,44,56, 0]

// arr.filter((variable, index, OriginalArray)=> {
//     //console.log(variable);  // 12, 21, 37,44, 56, 0
//     // console.log(index);   // 0, 1, 2, 3, 4, 5
//     //console.log(OriginalArray);     //[ 12, 21, 37, 44, 56, 0 ] *5
// })

// even numbers
console.log(  arr.filter(even => even % 2 ===0));  //[ 12, 44, 56, 0 ]

//odd numbers
console.log(  arr.filter(odd => odd % 2 !=0));    //[ 21, 37]

//greater than 40
console.log(  arr.filter(large => large >40 ));   //[44, 56]

//positive numbers
let positive =[-3, 5, -1, 7, 0, 9]
console.log(positive.filter(res => res>0)); //[5, 7, 9]
