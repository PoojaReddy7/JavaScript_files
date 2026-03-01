//REST OPERATOR:  condense all the values in to single array or an object

let arr =[10,20,30,40,50]   // let [ , s1,s2,s3,s4]=arr      -> to get next values we do like this.
//for more values we are gng to use rest operator.(indicated with 3 dots:   ...)

let[ , ...res]=arr;        //res is a variable here
console.log(res);      //[ 20, 30, 40, 50 ]


// reduce method   with respect to array
        function multiply(...rest){
            // console.log(rest);
           let res = rest.reduce((acc,value)=>acc*value)
           console.log(res);    
         }
        multiply(8,9,6,7,33,55,66,55)               //19923472800
        


 // object destructutring using rest operator

 let obj ={
    name: 'pooja',
    id: 'A',
    age:24
 }

 let {...rest}=obj;
 console.log(rest);      //{ name: 'pooja', id: 'A', age: 24 }
 



 // If you want to skip , do this
 let object ={
    a :10,
    b: 20,
    c: 30,
    d: 40
 }

 let{ c, ...restOjb} =object;
 console.log(restOjb);    //{ a: 10, b: 20, d: 40 }   -> 'c' is skipped
 
 


 // Example
 let students =["Asha ", " Priya ", " Ravi ", " Kiran ", " Manu "]

 let [ ,...remaining]=students;
 console.log("Students are"+remaining);        //Students are Priya , Ravi , Kiran , Manu 

 let [leader, ...others] =students
console.log(leader); //Asha




//Example
let user={
    name : 'manu',
    age :25,
    email: 'manu@gmail.com',
    password: "abcd1234"
};
let {password, ...publicData}=user
console.log(publicData);      //{ name: 'manu', age: 25, email: 'manu@gmail.com' }


//Example
function billAmount(...price) {   //condense in to single array
    return price.reduce((acc,value)=>acc+value)
}

let totalBillAmount = billAmount(99,88,77,2000,4173)
console.log(totalBillAmount);     //6437
console.log(Math.ceil(totalBillAmount));  //ignores decimal values


 
 