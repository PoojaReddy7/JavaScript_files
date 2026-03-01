let idTarget=document.getElementById("item");
console.log(idTarget);
idTarget.textContent="Good Morning";


let classTarget=document.getElementsByClassName("demo");
console.log(classTarget);   //[]  ->collection
classTarget[0].textContent="Hello Everyone";
classTarget[1].textContent="Heyy i was changed";


let tagTarget=document.getElementsByTagName("h1");
console.log(tagTarget);
tagTarget[1].style.textAlign="center";


let query=document.querySelector(".query");
console.log(query);  //first occured element


let queryAll=document.querySelectorAll(".demo1");
console.log(queryAll);  //all occured element ->collection []
queryAll[1].style.color="green";
queryAll[0].textContent="Welcome to JS DOM Manipulation";