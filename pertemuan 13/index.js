// Asynchronous JavaScript

// Synchronous -> single thread => istilah lain (blocking)
// console.log("Proses 1");
// console.log("Proses 2");
// console.log("Proses 3");  // Jika proses ini memakan waktu lama maka akan terblock
// console.log("Proses 4");

// // Asynchronous -> multi threan => non blocking
// //1. Parallel
// setTimeout(() => {
//     console.log("Proses 1");
// }, 5000);
// setTimeout(() => {
//     console.log("Proses 2");
// }, 2000);
// setTimeout(() => {
//     console.log("Proses 3");
// }, 4000);
// setTimeout(() => {
//     console.log("Proses 4");
// }, 1000);

//2. Cpncurrent
// setTimeout(() => {
//     console.log("Proses 1");
//     setTimeout(() => {
//         console.log("Proses 2");
//         setTimeout(() => {
//                 console.log("Proses 3");
//                 setTimeout(() => {
//                     console.log("Proses 4");
//                     setTimeout(() => {
//                     console.log("Proses 4");
//                  }, 3000);
//             }, 3000);
//         }, 3000);
//     }, 3000);
// }, 3000);

// let cosndition = true;
// const newPromise((resolve, reject) => {
//     if (cosndition) {
//         resolve(Berhasil);
//     } else {
//         reject("Gaga");
//     }
// });

//Cara menggunakan promise
// //1. then - catch
// newPromise
// .then((result1) => `${result} !!!`) //Proses 1
// .then((result2) => console.log(result2)) //Proses 2
// .catc((error) => console.log (error));

// //2. Async/await
// // Harus buat didalam fungsi

// const getPromise = async () => {
//     const result = new newPromise;
//     console.log(result);
// };

// getPromise();

// //Simulasi fetch data API dari JSONPlaceholder
// fetch("https://jsonplaceholder.typicode.com/users")
//     .then((response) => response.json())
//     .then((json) => response.json())

//Mini Exercise
//Ganti fetch then-catch menjadi async/await
//tampikan field name saja


async function getUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();

    // tampilkan hanya field name
    data.forEach((user) => console.log(user.name));
  } catch (error) {
    console.error("Terjadi error:", error);
  }
}

getUsers();
