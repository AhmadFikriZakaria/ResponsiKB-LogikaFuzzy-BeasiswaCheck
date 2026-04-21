// Helper functions untuk Fuzzifikasi Mamdani
// Digunakan oleh fungsi hitung() di index.html

// Fungsi naik: derajat 0 di titik a, naik menjadi 1 di titik b
function fuzzifyUp(x, a, b) {
    if (x <= a) return 0;
    if (x >= b) return 1;
    return (x - a) / (b - a);
}

// Fungsi turun: derajat 1 di titik a, turun menjadi 0 di titik b
function fuzzifyDown(x, a, b) {
    if (x <= a) return 1;
    if (x >= b) return 0;
    return (b - x) / (b - a);
}

// Fungsi segitiga: derajat 0 di a, puncak 1 di b, kembali 0 di c
function fuzzifyTriangle(x, a, b, c) {
    if (x <= a || x >= c) return 0;
    if (x > a && x <= b) return (x - a) / (b - a);
    if (x > b && x < c)  return (c - x) / (c - b);
    return 0;
}
