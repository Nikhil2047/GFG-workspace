// FUNCTIONS IN JS :

// function addition(val1,val2){
//     return val1 + val2;
// }
// let a = addition(2,2)
// console.log("This is Addition of 2 + 2 = ",a)


// function subtract(val1,val2){
//     return val1 - val2;
// }
// let b = subtract(10,5);
// console.log("This is Subtarction of 10 - 5 =  ",b);


// function multiply(val1,val2){
//     return val1 * val2;
// }
// let c = multiply(2,4)
// console.log("This is Multiplication of 2 x 4 =  ",c);


// function divide(val1,val2){
//     return val1 / val2;
// }
// let d = divide(8,2)
// console.log("This is Division of 8 / 2 =  ",d);

// LOOPS IN JS :
// for loop:

// for(let i=0;i<=10;i++){
//     console.log(i);
// }



const numbers = [12,7,9,20,33,44,18];


function oddoreven(val){
    let Evencount = 0;
    let Oddcount = 0;
    for( i=0;i<=6;i++){
        
    if(val[i] % 2 === 0){
        Evencount++
    }else{
        Oddcount++
    }
}

console.log("Even count = ",Evencount);
console.log("Odd count = ",Oddcount);

}

console.log(oddoreven(numbers))









