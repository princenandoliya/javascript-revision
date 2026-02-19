function ff(){
    let num = 0;

    for(let i = 0; i <arguments.length;i++){
        num += arguments[i]
    }
    console.log(num)
}

ff(10,20,30,40,50,60,70)