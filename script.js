let array = [0, 4, 7, 12, 0, 9, 15, 2 ,11 ];

let zero = 0 ;
let even = 0 ;
let odd = 0 ;
let others = 0 ;

for(let value of array){
    if (value === 0) {
        zero++
    }else if (value%2 === 0) {
        even++
    }else if (value%3 === 0) {
        odd++
    }else{
        others++
    }
}

console.log("Zero Quantity" , zero);
console.log("Odd Quantity" , odd);
console.log("Even Quantity" , even);
