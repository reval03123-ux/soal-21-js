
 // soal 9, 20-05-2026, reval xpplg1
const prompt = require("prompt-sync")();
let panjang = prompt("masukkan panjang");
let lebar = prompt("masukkan lebar");

const luas = panjang * lebar;
const keliling = 2 * (panjang + lebar);
console.log(`luas : ${luas}`);
console.log(`keliling : ${keliling}`);