import { helloWorld } from "./helloWorld.js";   
const messeges = async () => {
    const msg = await helloWorld();
    console.log(msg);
}
messeges();       // await bisa di gunakan agar supaya hasil dari promise bisa di dapatkan
                 // output yang di dapatkan hanya object promise jika await di hapus
                // export dan import di gunakan agar supayafunction bisa dapat di akses lintas file

