function getDeliveryFee(amount , city){

    if (amount >= 2500) {
        return 0
    }else if(city === "karachi"){
        return 150
    }else{
        return 300
    }

}



function calculateFinalBill(amount){

    let deliveryFee = getDeliveryFee();
    return amount + deliveryFee ;

}




console.log(calculateFinalBill(1800,"Karachi"))
console.log(calculateFinalBill(2500,"lahore"))
console.log(calculateFinalBill(3500,"islamabad"))