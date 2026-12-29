let password = "sarh";

function passwordChecker(){

    if (password.length <= 6) {
        console.log("Weak password");
        
    }else if (password.length >= 6 && password.length <= 9) {
        console.log("Medium password");
        
    }else if (password.length >= 9) {
        console.log("Strong password");
        
    }else{
        console.log("Write password First");
        
    }

}

passwordChecker()