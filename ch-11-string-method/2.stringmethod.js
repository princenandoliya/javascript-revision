//match method = searches a string for a value, or a regular expression ,and returns the matches
let ff = "hi how are you"
console.log(ff.match("are"))
console.log(ff.match("name"))

//repeat method = returns new string with a number of number of copies of strings 
let ff1 = " where are you"
console.log(ff1.repeat(2))

//replace method = searches a string for a pattern and return a new string where first match are replaced
let men = "hi how are you"
console.log(men.replace("h","H"))

//search method = searches a string  for a value, or regular expression, and returns the index(position) of the match
let men1 = "my name is prince"
console.log("search",men1.search("i"))
console.log("indexof",men1.indexOf("e"))

// slice method = extracts a part of a string and returns a new string 
let ff2 = "my dream car is bmw"
console.log(ff2.slice(3))