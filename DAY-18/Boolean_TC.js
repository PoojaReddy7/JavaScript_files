// BOOLEAN TYPE CASTING    ( false, 0, NaN, undefined, "" , null)-> 6 values
//pic all premitive  and false in boolean 

console.log(!false);       //true
console.log(!0);           //true         ->imp
console.log(!"");         //true 
console.log(!NaN);        //true
console.log(!undefined);  //true
console.log(!null);       //true

console.log(!" ");        //false
console.log(!"laddu");    //false ->non empty string


console.log(!9);           //false
console.log(!true);        //false
console.log(!"NaN");        //false



//----------------CONDITIONAL RENDERING-----------
//&&
// case1: lhs is false its return lhs
// case2: lhs is true it return rhs(2ND OPERAND)

console.log("" && 3);              //empty
console.log(4 && NaN);             //NaN
console.log(null && "");           //null
console.log(undefined && 9);       //undefined
console.log("undefined" && 3);     //3

console.log(5 && 6 && "");  //""
console.log(5 && 6 && 9);  // 5 && 6 ->6       6 && 9-> 9


// ( 1ST OPERAND IS TRUE , RETURN 1ST OPERAND ONLY) || ->OPERATOR
// case1: If lhs is false it returns rhs
// case1: If lhs is true it returns lhs

console.log( 3 || 9  );    //3
console.log( ""|| 9  );    //9
console.log( 9 || ""  );   //9



