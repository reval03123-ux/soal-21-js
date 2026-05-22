const prompt = require('prompt-sync')();

let hargaBarang = Number(prompt("Masukkan harga barang: "));
let totalHarga = hargaBarang;
if (hargaBarang > 200000) {
    console.log("anda dapat diskon 7.5%");
    totalHarga = hargaBarang - (hargaBarang * 7.5 / 100);
}

console.log(`Total harga barang : ${totalHarga}`);