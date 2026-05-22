const prompt = require("prompt-sync")();
let x = parseInt(prompt("Masukkan angka x: "));
let y = parseInt(prompt("Masukkan angka y: "));
let z = parseInt(prompt("Masukkan angka z: "));

let terbesar = Math.max(x, y, z);
let terkecil = Math.min(x, y, z);

console.log(`Nilai terbesar = ${terbesar}`);
console.log(`Nilai terkecil = ${terkecil}`);