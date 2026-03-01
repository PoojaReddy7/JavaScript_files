var a =[2,-1, 4.5, NaN, Infinity, "Teacher"]
console.log(a);

// retriving the data using indexes
console.log(a[2]); //4.5

//add (if index is not present then it add)
a[7]="sanju";
console.log(a);

//update (when index is present)
a[4]=1000
console.log(a);   //undefined -> 1000

//delete
delete a[1];
console.log(a);     //this will delete the value in the 1st index.


var arr= [10,20,30];
arr[7] = 70
console.log(arr);   //[10,20,30, empty*4, 70]
console.log(arr[5]);  //undefined


