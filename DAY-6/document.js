// to get element by id
// textcontent property : It is used to get or set the text content of the specified node, and all its descendants.


console.log(document.getElementById("demo"));  // to get the element with id demo
// var demo=document.getElementById("demo"); 
demo.textContent=3456;  //textcontent is used to write text in html element from js file


demo.textContent="Good Morning"; // to change the text
demo.style.color="blue";  // to change the color of text

demo.innerHTML="<i> <u> Hello Welcome </u> </i>"; // to change the text using innerHTML property and to make it italic

demo.style.textAlign="center"; // to align the text in center

demo.style.fontSize="80px"; // to change the font size of text

// to change  the background color of specific element
demo.style.backgroundColor="yellow";

// background color change for body
document.body.style.backgroundColor="lightgreen";  //to change the background color of body , doument.body is used

// to change the font family of body
document.body.style.fontFamily="TimesNewRoman       "; // to change the font family of body

 

