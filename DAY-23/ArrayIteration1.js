let fruits = ["apple", "mango", "kiwi"];

fruits.forEach((res, index, array)=>{
    console.log(res);    
})

// map ->returns new array
//res returns values
fruits.map((res, index, array)=>{
    console.log(res);    
})

//it gives indexes
fruits.map((res, index, array)=>{
    console.log(index);    
})

//it gives array for 3 times
fruits.map((res, index, array)=>{
    console.log(array);    
})
