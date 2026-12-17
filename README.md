# Kulkas Virtual

Kulkas Virtual adalah aplikasi Android yang membantu pengguna mencatat, mengatur, dan memantau persediaan makanan di kulkas dan freezer. Aplikasi ini menggunakan model AI MiniLM untuk mencocokkan nama makanan dengan dataset USDA FoodKeeper dan memberikan rekomendasi masa simpan makanan.

## Cara Mengunduh dan Menginstal

1. Buka halaman [Releases Kulkas Virtual](https://github.com/benzenemaxxing/kulkas-virtual/releases/latest).
2. Unduh file `app-debug.apk` pada bagian **Assets**.
3. Buka dan instal file APK pada perangkat Android.
4. Jika diperlukan, izinkan instalasi aplikasi dari sumber tidak dikenal.
5. Buka aplikasi Kulkas Virtual.
6. Tunggu hingga proses pengunduhan dan pemuatan model AI MiniLM selesai.
7. Izinkan notifikasi untuk menerima pengingat masa simpan makanan.

## Panduan Penggunaan

### 1. Menambahkan Makanan

- Tekan tombol **+** pada halaman utama.
- Pilih kategori makanan yang sesuai.
- Masukkan nama makanan (*Food Name*) dalam bahasa Inggris.
- Masukkan varian makanan (*Food Variant*) jika diperlukan.
- Periksa hasil pencocokan makanan yang diberikan oleh AI.
- Pilih lokasi penyimpanan (*Storage Location*), yaitu refrigerator atau freezer.
- Pilih kondisi penyimpanan (*Storage Context*).
- Masukkan tanggal mulai penyimpanan (*Start Date*).
- Tambahkan makanan ke kulkas virtual.

### 2. Mengatur Isi Kulkas

Pengguna dapat melihat seluruh makanan yang telah ditambahkan dan mengatur posisi makanan dengan fitur drag-and-drop. Terdapat sembilan rak refrigerator dan bagian freezer yang terpisah.

### 3. Memantau Masa Simpan Makanan

Aplikasi memberikan indikator warna berdasarkan tanggal rekomendasi masa simpan makanan.

- 🟢 **Hijau:** Lebih dari tiga hari.
- 🟡 **Kuning:** Tersisa nol hingga tiga hari.
- 🔴 **Merah:** Tanggal rekomendasi masa simpan telah terlewati.

### 4. Menentukan Prioritas Konsumsi

Melalui fitur **Priority**, pengguna dapat melihat makanan yang perlu diprioritaskan berdasarkan rekomendasi masa simpannya.

### 5. Menerima Notifikasi

Aplikasi dapat memberikan notifikasi harian mengenai makanan yang mendekati atau telah melewati tanggal rekomendasi masa simpannya. Pengguna perlu mengaktifkan izin notifikasi pada perangkat Android.

### 6. Menghapus dan Memulihkan Makanan

Pengguna dapat mengeluarkan makanan yang sudah digunakan dari kulkas virtual. Makanan yang melewati tanggal rekomendasi masa simpan juga dapat dipindahkan secara otomatis ke **Trash**.

Pengguna dapat mengembalikan makanan dari Trash melalui tombol **Restore**.

### 7. Maskot Interaktif (Shimeji)

Kulkas Virtual memiliki maskot makanan yang bergerak di sekitar kulkas. Maskot roti dan jeruk juga dapat menampilkan dialog mengenai makanan yang tersimpan di dalam kulkas.

## Catatan

- Koneksi internet diperlukan saat penggunaan pertama untuk mengunduh model AI MiniLM.
- Data persediaan makanan disimpan secara lokal pada perangkat pengguna.
- Rekomendasi masa simpan berdasarkan USDA FoodKeeper bukan merupakan tanggal kedaluwarsa yang pasti maupun jaminan keamanan pangan.
