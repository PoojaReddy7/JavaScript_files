// EXPLICIT TYPE CASTING

// number is a constructor method

console.log(Number ("1"));               //1
console.log(typeof Number ("1"));       //number

console.log(true);             //true
console.log(false);             //false
console.log(Number(true));      //1
console.log(Number(false));      //0

console.log(Number("ONE"));          //NaN
console.log(Number(6 * "ONE"));       //NaN
console.log(typeof Number(6 * "ONE"));       //Number


// ------------------- STRING METHOD---------------------
//by using constructor
// inbuilt method -> toString 
console.log(String(12345));
console.log(typeof String(12345));

var x=30;
console.log(x.toString());  //30
console.log(typeof x.toString());  //string




//--------------------BOOLEAN METHOD----------------------
console.log(Boolean(1));              //true
console.log(typeof Boolean(1));       //boolean
console.log(typeof Boolean(true));    //boolean

console.log(Boolean(true));    //true
console.log(Boolean(false));    //false



//-----------------------parseInt-----------------
//string to number
//It will remove the characters and gives the number as an output
console.log(parseInt("5rp"));    //5
console.log(parseInt("5rp55"));    //5
console.log(parseInt("rp10rp"));    //NaN



//------------------------parseFloat----------------
//it give output with decimal values

console.log(parseFloat("4.5ltr"));    //4.5
console.log(typeof parseFloat("4.5ltr"));    //Number

console.log(parseFloat("hey4.5ltr"));    //NaN
