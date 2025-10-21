const ambilDataUser = () => {
  return fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => response.json())    // mengubah response ke JSON
    .then((data) => {
      data.forEach(({ username, email }) => {
        console.log(`Username: ${username}, Email: ${email}`);
      });
    })
    .catch((error) => {
      console.error("Terjadi error:", error);
    });
};

export default ambilDataUser;


          // fetch tidak dapat langsung mengembalikan data yang di ambil

        // fetch  bisa juga mengembalikan promise yang berisi response

  //jika error dari jaringan maka akan di tangkap oleh catch

// jika response gagal seperti 404 atau 500 tidak di anggap error oleh fetch

          // maka perlu di tangani secara manual

        // contoh menambahkan pengecekan response.ok pada then pertama

      // jika response.ok false maka lempar error dengan throw new Error('Pesan error')
