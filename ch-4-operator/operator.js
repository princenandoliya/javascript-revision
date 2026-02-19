//1.Arithmetic operator


console.log("1.//1.Arithmetic operator")

let b = 90
let m =20

console.log("Addition =",b + m)
console.log("Substraction =",b - m)
console.log("Multiplication =", b *m)
console.log("Division =", b / m)
console.log("Modulo =",b % m)
console.log("Exponentiation =",b ** m)

//2.Assignment Operator


console.log("2.Assigment Operator")


b = 3
w = 4

b += w;
console.log("Add and assign  =",b)


b -=w
console.log("subtract and assign =",b)

b *= w
console.log("Multiply and assign =",b)

b /= w
console.log("Divide and assign",b)


b %= w;
console.log("Modulo and assign =",b)

console.log(" ")//for space


//3.Comparison operator


console.log("3. comparison operator")

let A =10
let B ="20"

console.log("Equal to =",A==B)

console.log("strict Equal to =",A===B)

console.log("Not Equal to =",A != B)

console.log("not equal to ,check data type =", A!==B);

console.log("less than =",A<B)

console.log("greator than =",A>B)

console.log("greator or equal =",A>=B)

console.log("less or equal =",A<=B)




//4.logical operator

console.log("4.logical operator")

//and (&&)

let marks1=93
let marks2=78

if(marks1 >=93   && marks2 >=78 ){
    console.log("you have achieve grade A")
}

//or (||)

let student1=90
let student2=34

if(student1>= 40 || student2 >= 40){
    console.log("you crack this exam")
}


//not (!)

let Age=18;

if(!(Age>=18)){
    console.log("you can not give vote")
}else{
    console.log("you can vote")
}

//5.Ternary operator 

console.log("Ternary operator")

const Marks=40
const result=(Marks>=33)?"you pass this exam":"you fail this exam "
console.log(result)


//6. type operator 

console.log("type operator")

let num=132
let str="ankit"
let object={Name:"ankit",Age:"19"}

console.log(typeof num)
console.log(typeof str)
console.log(typeof object)

//7.Increment / Decrement

console.log("7.Increment / Decremen")

//pre Increment / Decremen

let y = 20;
console.log(++y);

//post Increment / Decremen

let z = 10;

console.log(z++)
console.log(z)