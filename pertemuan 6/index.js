// IIFE & Callback Function

// 1. IIFE (Imediately Invoked Function Expression)
// Self-excuting anonymous function

(function () { // Sebagai anonymous function
    console.log("Hello World");
})();

// With parameter & return value
let output = (function (fullName) { 
    return "Hello" + fullmName;
})("John Doe");

console.log(output);

//2. Callback Function
//   Function passed into another function as an argument
//                     //Fungsi
// function greetings(Callback){
//     callback ();
// }

// //Function as args must be a anonymous function
// greetings(function () {
//     console.log("Hello Callback");
// });

// Callback function with parameter & return value

//                     //Fungsi
// function greetings(Callback){
//     let output = callback ("John Doe");
//     return output
// }

// //Function as args must be a anonymous function
// let output2 = greetings(function (fullName) {
//    return "Hello" + fullName;
// });

// console.log(output2);

//Exercise #01
//buatlah program untuk menghitung BMI dengan menggunakan
//IIFIE & Callback function(With parameter & return value). Bisa dilihat dimini

// Program BMI dengan IIFE & Callback Function

// Callback untuk menentukan kategori BMI
