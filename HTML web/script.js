function hitungNilai() {
    let tugas = parseFloat(document.getElementById("tugas").value) || 0;
    let uts = parseFloat(document.getElementById("uts").value) || 0;
    let uas = parseFloat(document.getElementById("uas").value) || 0;
    let kkm = parseFloat(document.getElementById("kkm").value) || 75;

    let nilaiAkhir = (tugas * 0.30) + (uts * 0.30) + (uas * 0.40);

    let hasil = document.getElementById("hasil");

    let chibiHappy = document.querySelector(".lulus-yay");
    let chibiSad = document.querySelector(".tdk-lulus");

    if (nilaiAkhir >= kkm) {
        hasil.style.background = "#d6ffd8";
        hasil.style.color = "#1a7f2e";
        hasil.innerHTML = `Nilai Akhir: <b>${nilaiAkhir.toFixed(2)}</b><br>Lulus ✔`;

        chibiHappy.classList.add("show");
        chibiSad.classList.remove("show");

    } else {
        hasil.style.background = "#ffd6d6";
        hasil.style.color = "#b30000";
        hasil.innerHTML = `Nilai Akhir: <b>${nilaiAkhir.toFixed(2)}</b><br>Tidak Lulus ❌`;

        chibiSad.classList.add("show");
        chibiHappy.classList.remove("show");
    }

}
