// const password = "";



// if(password.length >=8){
//     console.log("password length must be in 8 char");
// }else if(password.length === "UpperCase"){
//     console.log("password must be 1 uppercase char");
// }else if(password.length === "LowerCase"){
//     console.log("password must be 1 lowercase char");
// }else if(password.length === 1-9 ){
//     console.log("password must be in digits 1-9");
// }else if(password.length === "!@#$%^&*"){
//     console.log("password must be special char in this type");
// }



//  step by step logic :-

const password = "Ankit@123";

console.log("length :",password.length);

// 1 :-
if(password.length >= 8){
    console.log("valid password length");
}else{
    console.log("password must be in 8 charachter long");
}

// 2 :-  condition /[A-Z]/.test(password)

if(/[A-Z]/.test(password)){
    console.log("valid upperCase Password");
}else{
    console.log("password must be 1 upperCase char");
}

// 3 :- /[a-z]/.test(password)

if(/[a-z]/.test(password)){
    console.log("valid lowerCase Password");
}else{
    console.log("password must be 1 lowerCase char");
}

// 4 :- /[0-9]/.test(password)

if(/[0-9]/.test(password)){
    console.log("valid digits password");
}else{
    console.log("password must be 1 digits");
}


// 5 :-  /[!@#$%^&*]/.test(password)

if(/[!@#$%^&*]/.test(password)){
    console.log("valid special character password");
}else{
    console.log("password must be 1 special char");
}


// main Problem solution :-



