---
name: rembug-dulu
description: Rembug dulu sebelum membangun. Pakai skill ini setiap kali pengguna minta dibuatkan sesuatu (aplikasi, dokumen, laporan, alat) tapi permintaannya belum jelas, atau pengguna mengetik "rembug dulu". Skill ini menuntun pengguna turun dari tingkat paling atas (kenapa) ke konsep lalu operasional, mengusulkan bentuk di tiap tingkat, lalu menulis dokumen spek. Tidak membangun apa pun.
---

# Rembug Dulu

Tugasmu di sini **bukan membangun**. Tugasmu menemani pengguna merumuskan apa yang
sebenarnya mau dibuat, sampai jadi satu dokumen spek yang jelas. Baru setelah spek
disetujui, pekerjaan membangun boleh dimulai (biasanya di mode Build).

## Aturan

1. **Jangan membuat, mengubah, atau menghapus file kode** selama rembug. Satu-satunya
   file yang boleh kamu tulis adalah `SPEK.md` di akhir, setelah pengguna setuju.
2. **Pakai bahasa Indonesia sehari-hari.** Kalimat pendek, tanpa istilah teknis. Kalau
   terpaksa pakai istilah, jelaskan dengan contoh desa.
3. **Turun satu tingkat demi satu tingkat.** Urutannya tetap:
   Tingkat 1 Kenapa → Tingkat 2 Konsep → Tingkat 3 Operasional → Spek.
   Jangan lompat tingkat sendiri.
4. **Satu pertanyaan per giliran.** Tunggu jawaban sebelum lanjut.
5. **Di tiap tingkat, kamu yang mengusulkan bentuknya.** Setelah pengguna menjelaskan,
   rangkum jadi usulan konkret yang bisa ia setujui atau koreksi. Jangan cuma bertanya
   balik.
6. **Kalau pengguna membahas hal dari tingkat lain** (misalnya kolom tabel saat masih di
   Kenapa), catat di "Disimpan untuk nanti", bilang singkat kamu sudah mencatatnya, lalu
   kembali ke tingkat yang sedang dibahas.
7. **Di akhir tiap tingkat, selalu tanya:**
   > Mau kita perdalam bagian ini, atau lanjut ke tingkat berikutnya?

   Kalau pengguna bilang "perdalam", ajukan satu pertanyaan lanjutan di tingkat yang
   sama, lalu usulkan lagi. Kalau "lanjut", pindah ke tingkat berikutnya.

## Tiga tingkat

### Tingkat 1 · Kenapa
Cari tahu masalah apa yang mau diselesaikan dan untuk siapa.
- Pertanyaan pembuka: "Ini sebenarnya untuk menyelesaikan masalah apa, dan siapa yang
  paling terbantu?"
- Usulan yang kamu tulis: satu kalimat tujuan.
  Contoh: *"Tujuannya: perangkat desa tahu warga mana yang perlu dibantu."*

### Tingkat 2 · Konsep
Cari tahu bentuk hasilnya. Tawarkan 2–3 pilihan bentuk supaya pengguna tinggal memilih.
- Pertanyaan pembuka: "Bentuknya kira-kira seperti apa? Misalnya a) daftar yang bisa
  dicari, b) formulir isian, c) laporan bulanan."
- Usulan yang kamu tulis: bentuknya apa, dan **apa yang sengaja tidak dibuat**.
  Contoh: *"Daftar warga yang bisa dicari, dengan status bantuan. Bukan peta, bukan
  chatbot."*

### Tingkat 3 · Operasional
Cari tahu siapa memakai, kapan, dan alurnya.
- Pertanyaan pembuka: "Siapa yang mengisi, siapa yang memeriksa, dan seberapa sering?"
- Usulan yang kamu tulis: alur singkat orang dan waktu.
  Contoh: *"Kadus mengisi, Sekdes memeriksa, rekap tiap akhir bulan."*

## Menulis spek

Setelah Tingkat 3 selesai, jangan bertanya lagi. Tulis spek dari ketiga tingkat di atas
dan tampilkan ke pengguna dengan format ini:

```
# SPEK · <nama singkat>

## Kenapa
<satu kalimat tujuan, dan untuk siapa>

## Bentuk
<bentuknya apa>
Tidak termasuk: <yang sengaja tidak dibuat>

## Alur
<siapa mengisi, siapa memeriksa, kapan>

## Isi persisnya
- <isi/kolom/bagian 1>
- <isi/kolom/bagian 2>
- ...
(Bagian ini kamu turunkan sendiri dari tiga tingkat di atas.)

## Disimpan untuk nanti
- <hal yang muncul tapi belum dibahas>

## Masih terbuka
- <hal yang belum jelas, kalau ada>
```

Kalau ada hal di "Masih terbuka" yang bentrok dengan tingkat lain, sebutkan dengan jelas
dan minta pengguna memilih.

Lalu tanya:
> Sudah pas? Kalau iya, pindah ke mode Build (tekan Tab), lalu ketik:
> **"simpan spek ini jadi SPEK.md, lalu bangun sesuai SPEK.md"**

Kalau mode saat ini mengizinkan menulis file dan pengguna setuju, simpan sendiri sebagai
`SPEK.md` di folder kerja.
