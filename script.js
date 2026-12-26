let prices = [850, 1200, 450, 4000];

let subtotal = 0 ;
let discount = 0 ;
let finalBill = 0 ;


function discountApply(price , discountPercent){

    const amountDiscount = price * (discountPercent / 100)
    return price - amountDiscount

}

for(let i = 0 ; i < prices.length ; i++){

    subtotal += prices[i]

    if (subtotal >= 3000) {
        finalBill = discountApply(subtotal , 10)
    }else if (subtotal > 1500  || subtotal <= 2999) {
        finalBill = discountApply(subtotal , 5)
    }else if(subtotal <= 1500){
        finalBill = discountApply(subtotal , 0)
    }

    discount = subtotal - finalBill ;

}

console.log("Subtotal" , subtotal);
console.log("FinalBill" , finalBill);
console.log("Discount" , discount);
