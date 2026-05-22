const prompt = require('prompt-sync')();

let pilihan = Number(prompt("pilih 1/2/3. "))
if (pilihan === 1) {
    console.log("Selamat anda juara utama cihuyy");
}
else if (pilihan === 2) {
    console.log("“Selamat Anda Runner Up");
}
else if (pilihan === 3) {
    console.log("Selamat Anda Juara 3");
}
else {
    console.log("Pilihan tidak valid");
}
