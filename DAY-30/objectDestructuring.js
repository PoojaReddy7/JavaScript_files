// -------------------OBJECT DESTRUCTURING ---------------------------
// UNPACKING (OPEN BUSCUIT PIC WT YOU WANT TO EXTRACT)
// IT WILL BE DONE BY  KEYS(PROPERTY NAMES)

let person = {
    name1 : "deepa",
    age  : 24,
    city : "bangalore"
}

let {name1, city} = person;
console.log(name1, city);


let numbers ={
    a : 10,
    b : 20,
    c : 30,
}

let { b,c} =numbers;
console.log(b,c);



let num ={
    a : 10,
    b : 20,
    c : 30,

    series:{
        x : 25,
        y : 35,
        z : 45
    }
}
 
// extracting y in series

let { series:{y}} =num;
console.log(y);      //35



let num1 ={
    p : 10,
    q : 20,
    r : [30,90,70,60],

    values:{
        val1 : 100,
        val2: {
            j:1,
            k:2
        }
    }
}        //unpack[10,70,30]

let { r:[,,valx]} = num1;
console.log(valx);      //70

let {p, r:[x1, ,x2]} =num1;  //unpack=>  p ,70,30
console.log(p, x1, x2);    //10 30 70


//access k inside val2
let {values:{val2:{k}}} =num1

console.log(k);     //2


