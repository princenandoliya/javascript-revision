let car = {
    name: "bmw m5",
    company: "bmw",
    model: "2022",
    print: "2.5cr"
}
console.log(car)

// now accessing the value of the person object using . notation
console.log(car.name)
console.log(car.model)

// now accessing the value of the person object using []
console.log(car["company"])

// now distructing
let {model,company} = car

console.log(model)
console.log(company)