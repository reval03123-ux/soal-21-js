const prompt = require('prompt-sync')();

let angka = Number(prompt("Masukkan angka: "));

if (angka > 100) {
    console.log("nilai kamu gacor kang!");
}
else if (angka < 100) {
    console.log("nilai kamu kurang gacor!");
}