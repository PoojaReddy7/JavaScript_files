// let date =new Date();
// console.log(date.getDate());  //29
// console.log(date.getDay());   //2 (0-Sun,1-Mon,2-Tue,3-Wed,4-Thu,5-Fri,6-Sat)
// console.log(date.getMonth()); //9 (0-Jan,1-Feb,2-Mar,3-Apr,4-May,5-Jun,6-Jul,7-Aug,8-Sep,9-Oct,10-Nov,11-Dec)
// console.log(date.getFullYear()); //2025


let date=new Date();

// ------------------------GetElementById--------------------
let targetDate = document.getElementById("date");
console.log(targetDate);   // Today's Date is
targetDate.textContent =date.toLocaleDateString();  // 10/29/2024
let targetTime = document.getElementById("time");
console.log(targetTime); // Current Time is
targetTime.textContent =date.toLocaleTimeString();   // 10:15:30 AM


// ------------------------GetElementsByTagName--------------------
let dateTimeTarget = document.getElementsByTagName("span");
console.log(dateTimeTarget);
dateTimeTarget[0].textContent = date.toLocaleDateString();
dateTimeTarget[1].textContent = date.toLocaleTimeString();

// ------------------------QuerySelector--------------------
let dateTargetQS = document.querySelector("#date");
console.log(dateTargetQS);
dateTargetQS.textContent = date.toLocaleDateString();

// ------------------------QuerySelectorAll--------------------
let dateTimeTargetQSAll = document.querySelectorAll("span");
console.log(dateTimeTargetQSAll);
dateTimeTargetQSAll[0].textContent = date.toLocaleDateString();
dateTimeTargetQSAll[1].textContent = date.toLocaleTimeString();

// ------------------------GetElementsByClassName--------------------
let dateTimeTargetClass = document.getElementsByClassName("date-time");
console.log(dateTimeTargetClass);
dateTimeTargetClass[0].children[0].textContent = date.toLocaleDateString();
dateTimeTargetClass[0].children[1].textContent = date.toLocaleTimeString();