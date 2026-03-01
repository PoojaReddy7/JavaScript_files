let fruits =["apple", "mango", "grape", "kiwi"];
//["apple", "mango", "grape"]
console.log(fruits.filter(res=>res.includes("a")));

let newFruits = fruits.filter((_, index) => index !== fruits.length - 1);  //[ 'apple', 'mango', 'grape' ]
console.log(newFruits);


let mixedArray = [1, "hello", 2, "world", true];     //["hello", "world"]
console.log(mixedArray.filter(value=>typeof value ==="string"));


let duplicates =[1,2, 2, 3, 4, 4, 5]
console.log(duplicates.filter((res,index) => duplicates.indexOf(res)!=index));


let nums = [5, 10, 15, 25, 35, 40];
console.log(nums.filter(num => num >=10 && num <=25));   //[ 10, 15, 25 ]


//filter even  values & multiply with 2
let arr = [1,2,3,4,5,6] 
//   let res= (arr.filter(even => even % 2 ===0)) ;
//   console.log(res.map(mul => mul *2));
   console.log(arr.filter(even => even % 2 ===0).map(mul => mul *2));
  
  
let words = ["hi", "hello", "cat", "javascript"]     //["HELLO", "JAVASCRIPT"]
console.log(words.filter(res => res.length>3).map(value => value.toUpperCase()));
   
  
let arr1 = ["hello", "moon", "sun", "code", "js"]      //["noom", "edoc", "sj"]


console.log(arr1.filter(res=>res.length % 2==0).map(rev=>rev.split("").reverse().join("")));

// console.log(arr1.filter(res => res.length % 2 == 0).map(str => str.split("").reverse().join("")));



