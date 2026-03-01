
var date=new Date();
console.log(date); //full date and time


console.log("Both String and Time is",date.toLocaleString())
console.log("Returns only date",date.toLocaleDateString())
console.log("Returns only time",date.toLocaleTimeString())

console.log("Today date is:", date.getDate()) 
console.log(date.getDay())
console.log(date.getMonth())  // 0-11(indexed value)
console.log(date.getFullYear())
console.log(date.getHours())  // 0-23
console.log(date.getMinutes()) // 0-59
console.log(date.getSeconds())  // 0-59
// console.log(date.getMilliseconds())
