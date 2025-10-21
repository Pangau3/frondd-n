function ambilDataUser() {
  return fetch("https://reqres.in/api/users")
    .then((response) => response.json())
    .then((data) => {
      data.data.forEach(({ first_name, last_name }) => {
        console.log(first_name, last_name);
      });
    })
    .catch((error) => {
      console.error("Terjadi error:", error);
    });
}

export default ambilDataUser;

