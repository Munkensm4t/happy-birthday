// ============================================================
//  EDIT FILE INI SAJA untuk mengganti isi website.
//  Foto: taruh di folder  src/photos/  (jpg / png / webp)
// ============================================================

export const site = {
  // Nama panggilan istri
  name: "Cayaangkuu Cintakuuu Istrikuuu 💕💕😘❤️",
  // Umur yang ke berapa (isi null kalau tidak mau ditampilkan)
  age: null as number | null,
  // Tanggal ulang tahun, format YYYY-MM-DD (dipakai untuk hitung mundur).
  // Isi null kalau tidak mau ada hitung mundur.
  birthday: null as string | null,
  // Nama kamu (pengirim)
  from: "Cuamimuuu",
  // Judul tab browser
  title: "My Wife Birthday",
};

export const hero = {
  eyebrow: "Teruntuk istriku tercintaku",
  headline: "Happy Birthday 🥳🥳🎉🎉",
  subline:
    "Today is your day, and I hope it's filled with love, laughter, and all the things that make you happiest.",
};

// Caption foto (opsional). Kuncinya adalah nama file persis seperti di src/photos.
// Foto yang tidak punya caption tetap tampil.
export const captions: Record<string, string> = {
  "contoh-1.jpg": "Senyum yang selalu bikin hariku lebih ringan",
  "contoh-2.jpg": "Salah satu hari favoritku",
  "contoh-3.jpg": "Kita, apa adanya",
};

export const letter = {
  title: "Surat kecil untukmu",
  paragraphs: [
    "Terima kasih sudah selalu ada, di hari yang mudah maupun yang berat.",
    "Terima kasih sudah sabar, sudah percaya, dan sudah menjadi rumah untukku pulang.",
    "Semoga di usia yang baru ini, semua doa baikmu satu per satu dijawab, dan kamu selalu dikelilingi hal-hal yang membuatmu bahagia.",
  ],
  closing: "Dengan sepenuh cinta 💕❤️,",
};

// Hal-hal yang aku syukuri dari kamu (kartu kecil). Tambah/kurangi bebas.
export const reasons = [
  "Caramu peduli pada orang lain tanpa pamrih",
  "Tawamu yang menular",
  "Kesabaranmu yang luar biasa",
  "Kamu selalu percaya padaku",
  "Kamu selalu bikin aku ketawa",
  "Kamu selalu bikin aku nyaman",
  "Kamu selalu bikin aku rindu",
  "Kamu selalu bikin aku jatuh cinta lagi",
];

export const finale = {
  buttonLabel: "Tiup lilinnya 🎂",
  message:
    "Wish you a day filled with happiness and a year filled with joy. Happy birthday! Love You Cayaaangkuuuuuuuuuuuuuu❤️❤️❤️❤️❤️",
};
