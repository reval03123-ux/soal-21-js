const prompt = require("prompt-sync")();

let nilaiSiswa = Number(prompt("Masukkan nilai siswa: "));

if (nilaiSiswa >= 90 && nilaiSiswa <= 100) {
    console.log("Grade A");
}
else if (nilaiSiswa >= 80 && nilaiSiswa < 90) {
    console.log("Grade B");
}
else if (nilaiSiswa >= 70 && nilaiSiswa < 80) {
    console.log("Grade C");
}
else if (nilaiSiswa >= 60 && nilaiSiswa < 70) {
    console.log("Grade D");
}
else if (nilaiSiswa >= 50 && nilaiSiswa < 60) {
    console.log("Grade E");
}
else {
    console.log("nilai tidak valid");
}