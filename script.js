function countValidDays(readings){

    let validDays = 0 ;

    if (readings.length <= 1) {
        return 0
    }

    for(let i = 1 ; i < readings.length ; i++){

        if (readings[i] >= readings[i - 1]) {
            validDays++
        }

    }

return validDays;

}

console.log(countValidDays([100, 120, 120, 115, 140]));
