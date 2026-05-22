
// soal 11, 21-05-2026, reval xpplg1
const prompt = require("prompt-sync")();
let rpl1 = Number(prompt("masukkan jumlah siswa X RPL 1: "));
let rpl2 = Number(prompt("masukkan jumlah siswa X RPL 2: "));
let tkj1 = Number(prompt("masukkan jumlah siswa X TKJ 1: "));
let tkj2 = Number(prompt("masukkan jumlah siswa X TKJ 2: "));

let total = rpl1 + rpl2 + tkj1 + tkj2;
console.log(`total siswa : ${total}`);