const prompt = require('prompt-sync')();

let huruf = prompt("Masukkan sebuah huruf: ").toUpperCase();

if (huruf.length !== 1) {
    console.log("Input harus satu karakter");
}
else if (huruf >= "A" && huruf <= "Z") {
    if (huruf === "A" || huruf === "I" || huruf === "U" || huruf === "E" || huruf === "O") {
        console.log("Huruf tersebut adalah huruf vokal");
    } else {
        console.log(`${huruf} adalah huruf konsonan`);
    }
} else {
    console.log("bukan huruf");
}
