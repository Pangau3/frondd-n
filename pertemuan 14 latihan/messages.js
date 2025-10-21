import helloWorld from "./helloWorld.js"; 
async function messages() {
  const msg = await helloWorld();
  console.log(msg);
}

console.log(messages); 

//1. Mengapa kita perlu menambahkan await di dalam messages?
//Karena helloWorld() mengembalikan sebuah Promise. Untuk mendapatkan nilai hasil resolve-nya (string "Hello World!"), kita harus menunggu Promise selesai dengan await.

//2. Apa yang terjadi jika await dihapus?
//Jika await dihapus, msg akan berisi Promise object (bukan string). Jadi console.log(msg) akan mencetak sesuatu seperti: