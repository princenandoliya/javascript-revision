//split method = split a string into an array of substrings
let men = "hi how are you"
console.log(men.split(" "))
console.log(men.split(""))
console.log(men.split("h"))

//startswith method = startwith method whether a string begins with specified charecters 
let men1 = "hi what is your name  "
console.log(men1.startsWith("h"))
console.log(men1.startsWith("name"))

//substring method = extracts charecter,between two indices ,form a string and returns the substring.
let men2 = "hi i am prince"
console.log(men2.substring(0,3))
console.log(men2.substring(-1))

///tolowercase method = return a string converted to lowercase letters
 let ff = "HELLO HOW ARE YOU"
 console.log(ff.toLocaleLowerCase())

 //touppercase method = return a string converted to uppercase letters
let ff1 = "hello how are you"
console.log(ff1.toUpperCase())

//trim method = return a string a removed whitespace

let text = "      hello    "
console.log("text length",text.length)
console.log(text.trim().length)


//starting removing trim

let more = "   hello  "
console.log("more length",more.length)
console.log(more.trimStart().length)

//ending removing trim
let end = "   hello     "
console.log("end length",end.length)
console.log(end.trimEnd().length)