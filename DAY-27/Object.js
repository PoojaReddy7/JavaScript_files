let objCar = {
    brand : "Mahendra",
    model: "xuv7oo",
    price:3000000,
    color:["White","Black","Red"],
    NoOfSeats:[7,5,11],
    Variant: "petrol",
    avaliability:true
}
console.log(objCar);
console.log(objCar.brand);
console.log(objCar.model);
console.log(objCar.brand + " "+ objCar.model);

console.log(objCar.color);       //(3) ['White', 'Black', 'Red']
console.log(objCar.color[2]);
console.log(objCar.color.toString());

console.log(objCar.price);

console.log(objCar.NoOfSeats);      //(3) [7, 5, 11]
console.log(objCar.NoOfSeats.toString());   //7,5,11
console.log(objCar.NoOfSeats[2]);      // 11

let brandname=document.getElementById("brandName")
brandname.textContent = objCar.brand + " " + objCar.model      //textContent
console.log(brandname);    // Mahendra xuv7oo

let colors = document.getElementById("colors")
colors.textContent = objCar.color;
console.log(colors);       // White,Black,Red

let price = document.getElementById("Price");
price.textContent = objCar.price;
console.log(price);

let color = document.getElementById("col")
objCar.color.map(res => color.innerHTML += `<li>${res}</li>`)
console.log(color);









