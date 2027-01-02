
const checkBigOrders = (orderList, minAmount) => {

    let orders = [];
    let countOrders = 0;
    let totalVariable = 0;

    for (let i = 0; i < orderList.length; i++) {

        if (orderList[i] >= minAmount) {

            
            console.log(`${orders.push(orderList[i])} bara order hain`);
            countOrders++
            totalVariable++
            

        } else if(orderList[i] <= minAmount){

            console.log(`koi order nahi`);
            totalVariable++
            

        }

    }

    console.log(countOrders , "Big Oders");
    console.log(totalVariable , "Total Orders");
    
    return orders

}

// checkBigOrders([ 450, 1200, 800, 2500, 300, 1500 ], 1000);

console.log(checkBigOrders([450, 1200, 800, 2500, 300, 1500], 1000))

