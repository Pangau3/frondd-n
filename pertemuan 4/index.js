// JavaScript Function

//Cara 1. Function declaration
// function greetings(){
//     console.log("Hello World")
// }
// greetings() // Call function

// //Cara 2. Function expression
// let greetings2 = function (){
//     console.log("Hello World")
// }
// greetings2()

// //Function with return value (output and argument (input)
// // Cara 1.
// //                 parameter
// function greetings(FullName){
//     return "Hello" + fullName
// }
// //.         argument
//  let output = greetings("John Doe")
//  console.log(output)

//  // Cara 2.
//  const greetings2 = function (FullName){
//     return "Hello" +  FullName

//  }
//  let output2 =  greetings2("John Doe")
//  console.log(output)

 // Global, Local, Block Scope Variabel
//  let x = 10 // Global Variabel
//  console.log(x) //10
//  function func1(){
//     console.log(x) //10
//     console.loh(y) //20
//     if(true){
//         console.log(x) //10
//         console.log(y) //20
//         console.log(z) //30
//     }
//     console.log(z) //Error
//  }
//  //console.log(y) // Error
//  func1()

 //Mini Exercise
 // Buatlah fungsi yang menghitung BMI dimana input adalah berat & tinggi
 // dan outputnya BMI

 function calculateBMI(berat, tinggi){
    return berat / (tinggi * berat)
 }

 let bmi = calculateBMI(90, 1.77)
 let kategori = bmi > 25 ?"Kelebihan bersat badan" : "Berat badan anda normal"
 console.log(kategori)

 //Pelajari dirumah tentang IIFE & callback function