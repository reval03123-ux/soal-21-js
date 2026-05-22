// soal volume dan luas permukaan bola
const prompt = require('prompt-sync')();

let r = parseFloat(prompt("Masukkan jari-jari bola: "));

let volume = (4/3) * Math.PI * Math.pow(r, 3);
let luasPermukaan = 4 * Math.PI * Math.pow(r, 2);

console.log(`Jari-jari bola = ${r}`);
console.log(`Volume bola = ${volume}`);
console.log(`Luas permukaan bola = ${luasPermukaan}`);