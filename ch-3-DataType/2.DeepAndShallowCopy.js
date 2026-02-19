// shallow copy in non permeative data types
// passed by reference


let person1 = {Name: "Amit", Age: "23"}
console.log("person1",person1)

let person2 = person1
console.log("person1",person2)

person2.Name = "prince"

console.log("After change person2", person2);
console.log("After vhnage person1", person1);


console.log(" ")


//  deep copy  in permeative data types
// passed by value

let A = 72;
let B = A;

B = 20;

console.log("A", A)
console.log("B", B)