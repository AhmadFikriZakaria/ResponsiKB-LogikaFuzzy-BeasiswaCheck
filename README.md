# Sistem Prediksi Kelayakan Beasiswa (Logika Fuzzy Mamdani)

**Tugas Responsi Praktikum Kecerdasan Buatan**  
**Shift C**

---

### 👨‍💻 Identitas Pembuat
* **Nama**: Ahmad Fikri Zakaria
* **NIM**: H1D024062

---

### 🎯 Tujuan Program
Program ini merupakan simulasi pengambil keputusan (*Decision Support System*) yang didesain untuk merekomendasikan kelayakan mahasiswa dalam menerima beasiswa berdasarkan kriteria-kriteria terukur secara objektif.

### 💡 Algoritma yang Digunakan
Sistem ini dibangun menggunakan metode inferensi cerdas **Logika Fuzzy Mamdani** murni berbasis *Client-side JavaScript*, sehingga sangat ringan dan tidak memerlukan instalasi backend apapun.

### ⚙️ Alur Kerja Sistem (Flow)
1. **Input (Fuzzifikasi):** 
   * Mengambil dua buah variabel pasti (*Crisp Input*): nilai IPK (0-4.0) dan Penghasilan Orang Tua (Juta Rupiah).
   * Nilai pasti tersebut kemudian diubah menjadi derajat keanggotaan / himpunan Fuzzy (Rendah/Sedang/Tinggi).
2. **Evaluasi Aturan (Rule Base Mamdani):** 
   * Sistem mengeksekusi 8 daftar aturan logika (*IF-AND-THEN*).
   * Menggunakan fungsi komparasi MIN() untuk menghubungkan irisan berbagai pola nilai input.
3. **Output (Defuzzifikasi):**
   * Merubah kembali himpunan Fuzzy menjadi angka penegas berupa skor akhir persentase (0-100%).
   * Teknik *Weighted Average* (Rata-rata Terbobot) difungsikan dalam defuzzifikasi sistem ini.
4. **Keputusan Akhir:** 
   * Skor `< 40%` -> **TIDAK DITERIMA**
   * Skor `40-69%` -> **DIPERTIMBANGKAN**
   * Skor `>= 70%` -> **SANGAT LAYAK**

### 💻 Penjelasan Kode Terlampir
* **`index.html`**: Merupakan antarmuka pengguna (UI) modern *Single Page* yang responsif. Terdapat konsep *landing page* dan langsung terhubung dengan form inputan kalkulatornya di bagian bawah dengan tema solid kebiruan gelap (Cyan Navy).
* **`fuzzy.js`**: File logika pusat yang memuat kumpulan operasi matematis pembentuk variabel grafik Fuzzy Mamdani seperti `fuzzifyDown` (turun), `fuzzifyTriangle` (segitiga penuh), serta `fuzzifyUp` (naik).

### 🚀 Cara Menjalankan
Buka dengan *double-click* file `index.html` menggunakan Google Chrome, Edge, atau Mozilla Firefox. Proyek ini **100% Client-side** (Vanilla HTML/CSS/JS) sehingga siap pasang (*deploy*) kapan saja ke *Netlify/Vercel/GitHub Pages*.
