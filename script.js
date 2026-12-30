let findMax = [-10, -3, -25];

let max = findMax[0]

function numbers(maxVal) {

    if (findMax.length === 0) {
        return null
    } else {

        for (let val of findMax) {


            if (val > maxVal) {

                maxVal = val;

            }

        }

    }


    return maxVal
}

console.log(numbers(max));
