let nums = [1,2,3,4]
console.log(nums.map(multi=> multi * 2));    //[ 2, 4, 6, 8 ]

let names = ["apple", "banana", "mango"];
console.log(names.map(res=> res.toUpperCase()))  //["APPLE", "BANANA", "MANGO"]

let numString = [10,20,30] 
console.log(numString.map(num2string=> num2string.toString()));   // [ '10', '20', '30' ]

let letters = ["a","b","c"] 
console.log(letters.map((res, index)=>res+index));             //["a0","b1","c2"]


//18% gst ->0.18
let prices = [100, 200, 300]
console.log(prices.map(p=> p+p*0.18));      //[118,236,354]

let numbers = ["8765678987", "987654678", "876545783"]
console.log(numbers.map(res=> `+91${res}`));        //[ '+918765678987', '+91987654678', '+91876545783' ]

let companies = ["google", "amazon", "facebook"]
console.log(companies.map(res =>`${res}.com`));     //[ 'google.com', 'amazon.com', 'facebook.com' ]


// 1st character should be capitalized
let fruits = ["apple", "banana", "mango"]
// console.log(fruits.map(res=>res.charAt(0).toUpperCase()));

console.log(fruits.map(res=>res.at(0).toUpperCase()+res.slice(1)));    // [ 'Apple', 'Banana', 'Mango' ]

console.log(fruits.map(res=>res.charAt(0).toUpperCase()+res.slice(1)));


let employeeNames = ["amit", "priya", "ravi"]
console.log(employeeNames.map(res =>`${res}_official`));  //[ 'amit_official', 'priya_official', 'ravi_official' ]


let titles = ["hello world", "javascript rocks", "map function"];
console.log(titles.map(res=>res.replace(" ","-")));        //[ 'hello-world', 'javascript-rocks', 'map-function' ]

let phonoes = ["9876545678", "987645678888"]
console.log(phonoes.map(res=> `${"*".repeat(6)}${res.slice(6)}`));   //[ '******5678', '******678888' ]

// charAt will not support '-ve',  at() will support negative
let words = ["cat", "dog", "lion"]
console.log(words.map(res=> res.at()));  //[ 'c', 'd', 'l' ]
console.log(words.map(res=> res.at(-1)));  //[ 'c', 'd', 'l' ]
console.log(words.map(res=> res.charAt(res.length-1)));   // 't', 'g', 'n' ]












