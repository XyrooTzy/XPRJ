XYROO PROJECT — WEBSITE SOURCE

Isi folder:
- index.html  : struktur halaman
- style.css   : seluruh desain dan responsive layout
- config.js   : konfigurasi produk dan tautan download
- script.js   : render kartu produk dan interaksi navigasi

CARA MENGUBAH LINK DOWNLOAD
1. Buka config.js.
2. Cari bagian products.
3. Ubah downloadUrl menjadi URL tujuan yang kamu inginkan.
4. displayUrl boleh dikosongkan ("") agar URL yang ditampilkan otomatis sama dengan downloadUrl.
5. Simpan dan upload ulang file website.

Contoh:
downloadUrl: "https://play.google.com/store/apps/details?id=com.contoh.app",
displayUrl: ""

Tombol Open project dan URL yang ditampilkan menggunakan downloadUrl yang sama.
Untuk menambah produk, salin salah satu object di dalam array products lalu ubah isinya.

CARA MENJALANKAN
Buka index.html di browser untuk preview. Untuk publikasi, upload semua file (index.html, style.css, config.js, script.js) ke hosting statis seperti GitHub Pages atau layanan hosting web statis lain.

Catatan:
- Ganti nama/deskripsi produk di config.js.
- Tautan contoh https://example.com/download harus diganti dengan URL milikmu.
- Font Google membutuhkan koneksi internet; layout tetap berjalan dengan font fallback jika offline.
