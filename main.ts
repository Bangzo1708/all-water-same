// Entry untuk bounty "Apakah semua air sama?" (make.fun).
// Program menulis SATU baris jawaban (Bahasa Indonesia) ke <OUTPUT_DIR>/entry.txt
// (default /output). Tanpa newline tambahan, tanpa BOM, deterministik.
//
// 3 varian kandidat — pendekatan benar-benar beda:
//
// A (ekonomi/label) — DIPILIH:
//   "Tidak — airnya sama, yang beda cuma labelnya: begitu dibotolkan dan dikasih
//    nama Prancis, harganya naik seribu kali lipat."
//   Alasan dipilih: paling tajam (satu poin saja: harga ditentukan label, bukan
//   airnya), langsung kena di pandangan pertama, paling nempel tema (menjawab
//   "tidak" + kenapa), dan paling orisinal — sindiran ke air botol impor jauh
//   lebih segar daripada klise datar "air keran vs air mineral".
//
// B (rasa/nasib) — ditolak:
//   "Tidak — air hujan bikin adem, air panas bikin melek, air mata bikin sadar:
//    sama-sama H2O, beda nasib di lidah dan di hati."
//   Alasan ditolak: puitis tapi menyebar ke tiga arah sekaligus; tidak ada satu
//   punchline yang tajam, jadi kalah kena dibanding A.
//
// C (gratis vs beli) — ditolak:
//   "Tidak — semua air sama-sama basah, tapi air yang diminum gratis di masjid
//    terasa lebih berkah daripada yang dibeli seharga makan siang."
//   Alasan ditolak: hangat dan lucu, tapi poinnya soal perasaan peminumnya,
//   bukan soal airnya — kurang tajam dibanding A.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tidak \u2014 airnya sama, yang beda cuma labelnya: begitu dibotolkan dan dikasih nama Prancis, harganya naik seribu kali lipat.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
// Validasi gate sebelum menulis: 1-140 karakter, bukan hanya spasi.
// Kalau barisnya melanggar gate, gagal keras daripada menulis entry invalid.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`Baris entry tidak valid untuk gate (panjang ${LINE.length} karakter)`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
