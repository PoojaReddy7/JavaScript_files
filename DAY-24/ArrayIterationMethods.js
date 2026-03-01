// Iteration using map function-> it will return new array

let input = [10,20,30,40,50]

// input.map(res=> res+2)
console.log(input.map(res=> res + 2));          // [ 12, 22, 32, 42, 52 ]

console.log(input.map(output=> output - 10));    // [ 0, 10, 20, 30, 40 ]

console.log(input.map(result=> result / 2));    // [ 5, 10, 15, 20, 25 ]
console.log(input.map(answer=> answer * -1));   // [ -10, -20, -30, -40, -50 ]
console.log(input.map(answer=> answer % 10));   // [ 0, 0, 0, 0, 0 ]


