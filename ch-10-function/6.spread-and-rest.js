// spread operator 

let num = [1,2,3,4,5,6,7]
console.log(...num)

let num1 = [...num,8,9,10,11,12]
console.log("num1",num1) 

//rest oprator

function all(...games){
    console.log("i have play this game",...games)
    console.log("i am playing most",games[2])
}

all("free-fire","pubg","bgmi","gta-5")