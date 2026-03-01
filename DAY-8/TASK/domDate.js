// use queryselectorALL target(date) class in task.html file 
let date= new Date();

let todayDate=document.querySelectorAll(".date");
console.log(todayDate); //collection of all date class elements
// current date
todayDate[0].textContent=date.toLocaleDateString();

// current time
todayDate[1].textContent=date.toLocaleTimeString();
todayDate[2].textContent=date.toLocaleTimeString();
todayDate[3].textContent=date.toLocaleString();
todayDate[4].textContent=date.getFullYear();
