// -------------------NESTED FUNCTION----------------------

function outer(){
    console.log("Outer Called");

        function inner(){
            console.log("Inner Function");            
        }
    inner();  //calling inside outer function
    console.log("---------------------------");
}

outer();





//------------

function outer1(){
    console.log("Outer Called");

        function inner1(){
            console.log("Inner Function"); 
                function sub1(){
                    console.log("Sub Called");
                 }  
            sub1();       //calling inside inner1 function 
          }
    inner1();         //calling inside outer1 function
}

outer1();   // calling outside the function












