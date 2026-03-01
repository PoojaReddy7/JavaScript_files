let fun= () => {
    console.log("Hii mike....");  
}

function f1(){
    console.log("Hii f1 function");
}

function f2(){
    console.log("Hii f2 function");
}


// ----------default export  fun ------------
export default fun;


// ----------named export   f1, f2------------
export {f1, f2};

