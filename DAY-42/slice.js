let data = "apple"
for(var i=0; i<data.length; i++){
    console.log({[data[i]] :i});      // { a: 0 } { p: 1 }{ p: 2 }{ l: 3 }{ e: 4 }
}

console.log(data.slice(0,3));    //app
console.log(data.slice(1,4));    //ppl
console.log(data.slice(4));      //e
console.log(data.slice(3 ,1));   //empty
console.log(data.slice(1));   // pple


let fruit ="custurd"

console.log(fruit.slice(-4));    //turd
console.log(fruit.slice(-3));    //urd
console.log(fruit.slice(-3,-1));    //ur

