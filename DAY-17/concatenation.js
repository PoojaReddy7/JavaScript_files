// number will be converted in to string datatype.

console.log(2+5);
console.log(2+'5');
console.log(2+"5");
console.log(2+"5"+2+3+4);
console.log("john"+"doe");
console.log("3"+"6");
console.log(2+5+3+"5");


/* output:
 7
25
25
25234
johndoe
36
105
*/

// IMP QUESTIONS
console.log(true);  //true
console.log(false);  //false

console.log(true+1); //2
console.log(false+5); //5

console.log("2"+false); //2false
console.log(true+"1");  //  true1 ->  lhs or rhs , if it is string then output is string


// -------------NaN-------------
console.log("1" - "1");
console.log(7 >= "7");
console.log(9 - "nine");
console.log(typeof NaN);
console.log(1 - NaN);
console.log(NaN == NaN);
console.log(NaN - NaN);

// 0
// true
// NaN
// number
// NaN
// false
// NaN

console.log("1" - NaN);
console.log("1" + NaN);


console.log(1 + "NaN");
console.log(1 - "NaN");
console.log(NaN - NaN);
console.log(1- undefined);


// NaN
// 1NaN
// 1NaN
// NaN
// NaN
// NaN


console.log("5" * "5" + 4); //29 (converted in to number)
console.log(1 + "true"); //1true
console.log(1 - "true"); //NaN


