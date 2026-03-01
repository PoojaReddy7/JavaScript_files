console.log(Date()); //Mon Oct 29 2025 12:41:36 GMT+0530 (India Standard Time)
console.log(window.Date());  //same like above(comes from browser window object)

console.log(typeof Date()); //string  ->immutable(cannout change)

console.log(typeof new Date()); //object -> mutable(can change)

//Date() -> it will return the current date and time in string format.
//new Date() -> it will create the 'date object' with current date and time

console.log(new Date());     //we can see many date methods with date object


let date=new Date();
console.log(Date); //function Date() { [native code] }
console.log(date.toLocaleString());  //10/29/2025, 12:41:36 PM
console.log(date.toLocaleDateString());  //10/29/2025
console.log(date.toLocaleTimeString());  //12:41:28 PM


