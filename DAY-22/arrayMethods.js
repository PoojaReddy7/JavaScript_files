var a =[1,2,3,4]

//push() -> value will be added at the end
a.push(5);
console.log(a)      //[ 1, 2, 3, 4, 5 ]

//pop() ->last value will be deleted
a.pop()
console.log(a);   //[ 1, 2, 3, 4 ]

//shift()   -> element will be deleted in the starting of the array
a.shift(3)
console.log(a);    //[ 2, 3, 4 ]

//unshift()  -> adding at the begining
a.unshift(20)        
console.log(a);   //[ 20, 2, 3, 4 ]

//reverse()
a.reverse()
console.log(a);    //[ 4, 3, 2, 20 ]



var collection =["grapes" , "apple" , "kiwi"];
// toString   
console.log(collection.toString());    // grapes,apple,kiwi

//join() -> it will remove comma
console.log(collection.join(" "));     // grapes apple kiwi




