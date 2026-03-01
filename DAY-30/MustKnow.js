// key mush be unique, we will not get any error,but we will get the last value.
//key are identifiers

let x = "name"

let obj = {
        [x] : "deepa"          //taken as a reference
   }

let demo = {
        a : 10,
        b : 10,
        a : 30               // last value will be taken. no duplicates are allowed
   }


console.log(x);     // name

console.log(obj);  // { name: 'deepa' }

console.log(demo);  //{ a: 30, b: 10 }

