let bike = {
    Name:"gt 650",
    company:"Royal Enfield",
    model:"2021",
    price:"4.50 lakh"
}
console.log(bike)

// now accessing the value of the person object using . notation
console.log(bike.Name)
console.log(bike.price)

// now accessing the value of the person object using []
console.log(bike["company"])

// now distructing

let {model,company} = bike

console.log(model)
console.log(company)