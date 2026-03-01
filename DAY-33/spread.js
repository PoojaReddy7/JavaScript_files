//      ------------------------------SPREAD OPERATOR--------------------------

let arr1=[10,20]
let arr2=[50,60]
let combinedArr=[...arr1, ...arr2]
console.log(combinedArr);     //[ 10, 20, 50, 60 ]

let copied=[...arr2]
console.log(copied);   [ 50, 60 ]



let bucket1=["apples","banana"]
let bucket2=["grapes","jack"]
let mixedBucket= [...bucket1,...bucket2]
console.log(mixedBucket);

let file1=['pages1', 'pages2']
    let copy =[...file1];
    console.log(copy);


// Example
let oldStudents=['Asha', 'Ravi'];
let newStudents=['Manu', 'Kiran'];
let allStudent=[...oldStudents, ...newStudents]
console.log(allStudent);


let profile ={name : 'chandu' , city: 'bangalore'};
// updated profile with profession without effecting profile object
console.log(profile);

let updateProfile={...profile, profession:"dev"};
console.log(updateProfile);



//rest or spread(...)
//rest (single/collect)  spread(individual/expand)
let val1 = [10,20,30,40,50]
let [x, ...rest3]=val1;
console.log(rest3);     //inward     [ 20, 30, 40, 50 ]


let expand = "hello"
console.log(...expand);  //outward  -> h  e  l  l  o





// //WITH RESPECT TO OBJECT
// let obj1={
//     name : 'yuva',
//     age : 3,
//     home : 'bhavani hostel'
// }

// let obj2={
//      name : 'raha',
//      age : 3,
//      home : 'bhavani hostel'
// }
// let combinedObject={...obj1,...obj2}
// console.log(combinedObject);




