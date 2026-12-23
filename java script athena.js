
let total = 0;
let daftar = [];

function pesan(nama, harga) {
    total += harga;
    daftar.push(nama);

    document.getElementById("hasil").innerHTML =
        daftar.join("<br>");

    document.getElementById("total").innerHTML =
        "Total: Rp" + total.toLocaleString("id-ID");
}

function resetKeranjang() {
    total = 0;
    daftar = [];

    document.getElementById("hasil").innerHTML =
        "Belum ada pesanan.";

    document.getElementById("total").innerHTML =
        "Total: Rp0";
}
