function hitung() {

    let nama = document.getElementById("namaPelanggan").value.trim();
    let produk = document.getElementById("namaProduk").value.trim();
    let harga = document.getElementById("hargaProduk").value;
    let jumlah = document.getElementById("jumlahPembelian").value;

    if (nama === "" || produk === "" || harga === "" || jumlah === "") {
        alert("Semua data wajib diisi!");
        return;
    }

    harga = parseFloat(harga);
    jumlah = parseInt(jumlah);

    let totalBelanja = harga * jumlah;
    let potongan = 0;

    if (totalBelanja >= 400000) {
        potongan = 50000;
    }

    let totalBayar = totalBelanja - potongan;

    document.getElementById("outNama").innerHTML = nama;
    document.getElementById("outProduk").innerHTML = produk;
    document.getElementById("outBelanja").innerHTML =
        "Rp " + totalBelanja.toLocaleString("id-ID");

    document.getElementById("outPotongan").innerHTML =
        "Rp " + potongan.toLocaleString("id-ID");

    document.getElementById("outBayar").innerHTML =
        "Rp " + totalBayar.toLocaleString("id-ID");

    document.getElementById("hasil").style.display = "block";
}

function resetForm() {

    document.getElementById("namaPelanggan").value = "";
    document.getElementById("namaProduk").value = "";
    document.getElementById("hargaProduk").value = "";
    document.getElementById("jumlahPembelian").value = "";

    document.getElementById("hasil").style.display = "none";
}