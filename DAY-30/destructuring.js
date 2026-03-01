// ---------------- ARRAY DESTRUCTURING ---------------------------
//UNPACKING (EX:-  OPEN BUSCUIT PACKET, PIC WHAT YOU WANT TO EXTRACT)
//IT WILL BE DONE BY 'INDEX NUMBERS'

// EXTRACT WHAT YOU WANT FROM THE ARRAY

let arr =[10,20,30,40,50]

    let pack1 = arr[0];
    let pack2 = arr[1];
    let pack3 = arr[2];

    //syntax:  var/let/const [] =arrayname
    //IF YOU WANT TO SKIP THE VALUES THEN USE 'COMMA'

    let [val1,,val2,,val3]=arr;
    console.log(val1, val2, val3);   // 10  30  50


// EXAMPLE:2
     let brands = ['uspolo', 'dnmx', 'max', 'zudio', 'levis', 'nike'];

    //  let [brand1,brand2] = brands;
    //  console.log(brand1, brand2);

    let [ , , , ,brand1,brand2] = brands;
     console.log(brand1, brand2);       // levis nike



// EXAMPLE:3   (nested destructuring)
     let names = ['uspolo', ['dnmx', 'max'], 'zudio'];

     let [ , [ ,b1]] = names;
     console.log(b1);      //max
     


//Example-4

let system = ["jeeva", "arshi", "gopal", "chinnu"];

let [ value1, , ,value2] = system;
console.log(value1, value2);


// //Example-5
// let single =["vishwa", "sundari", "sweety", "venkateshwarlu", "shannu",
//                     people:{
//                          name : "deepa",
//                          age  : 24,
//                          city : "bangalore"
//                     }
//                ];

//                let [ , people={age}] = single

//                console.log(age);
               


     
    
    
    
