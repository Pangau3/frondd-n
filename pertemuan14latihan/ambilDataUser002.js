const ambilDataUser = async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();

    data.forEach(({ name }) => {
      console.log(`Nama Lengkap: ${name}`);
    });
  } catch (error) {
    console.error("Terjadi error:", error.message);
  }
};
export default ambilDataUser;


      //Promise chaining memakai .then() dan .catch() untuk hasil dan error

    //Async/await membuat kode lebih rapi dan mudah dipahami karena terlihat seperti kode sinkron

  // try...catch digunakan untuk menangani error pada async/await