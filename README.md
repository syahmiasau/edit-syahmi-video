# Edit Syahmi Video

Editor video yang berjalan terus dalam pelayar telefon atau komputer. Perlu log masuk admin. Video tidak dimuat naik dan tiada tera air.

**Buka di sini:** https://syahmiasau.github.io/edit-syahmi-video/

## Apa yang boleh dibuat

- Potong, pendekkan, susun semula, salin dan ubah kelajuan klip (0.13× hingga 8×)
- Teks dengan 12 fon, 8 gaya dan 10 pilihan animasi
- Sari kata daripada skrip yang ditampal atau fail SRT, termasuk gaya karaoke
- 13 filter, pelarasan warna dan 10 peralihan
- Video atau gambar tindih, bucu bulat, legap dan skrin hijau
- Buang latar video dan gantikan dengan video, gambar, kabur atau warna
- Tukar suara: masukkan suara lain untuk skrip yang sama, atau ubah nada suara asal
- 6 lagu dan 8 kesan bunyi yang dihasilkan oleh kod dalam laman ini
- Butang Auto untuk siapkan gaya sekali tekan
- Simpan MP4 480p, 720p atau 1080p pada 24, 30 atau 60 bingkai sesaat
- Draf disimpan automatik dalam pelayar

## Privasi

Semua fail diproses dalam peranti pengguna. Laman ini tidak mempunyai pelayan dan tidak menghantar video ke mana-mana. Fon dimuat daripada Google Fonts.

## Keperluan

Chrome, Edge atau Safari versi terkini. Video HEVC (H.265) hanya boleh dibuka jika peranti menyokongnya.

## Cuba di komputer sendiri

Tiada langkah binaan. Buka folder ini dengan mana-mana pelayan fail statik:

```bash
python3 -m http.server 8000
```

Kemudian buka `http://localhost:8000`.

## Log masuk

Editor disimpan sebagai fail tersulit (`editor.enc`, AES-256-GCM). Kuncinya dibuat daripada nama admin dan kata laluan melalui PBKDF2 dengan 600,000 pusingan. Kata laluan tidak ada dalam repo ini.

Untuk menukar kata laluan: log masuk, buka menu tajuk, tekan **Tukar kata laluan**, kemudian muat naik `editor.enc` yang baharu ke repo ini.

Kod sumber editor yang boleh dibaca tidak disertakan kerana ia dikunci.

## Fail

| Fail | Kegunaan |
| --- | --- |
| `index.html` | Skrin log masuk |
| `editor.enc` | Editor yang dikunci |
| `mediabunny.min.js` | Baca dan tulis fail video |
| `mediabunny-aac-encoder.min.js` | Pengekod audio untuk pelayar yang tiada AAC |
| `latar/` | Enjin mencari orang untuk Buang latar |
| `manifest.webmanifest`, `ikon/` | Supaya boleh dipasang di skrin utama |
| `sw.js` | Supaya boleh dibuka tanpa internet |

## Pustaka pihak ketiga

[Mediabunny](https://github.com/Vanilagy/mediabunny) dan `@mediabunny/aac-encoder` versi 1.66.5, di bawah lesen MPL-2.0. Salinan lesen ada dalam folder `lesen/`.

[MediaPipe Selfie Segmentation](https://www.npmjs.com/package/@mediapipe/selfie_segmentation) versi 0.1.1675465747, di bawah lesen Apache-2.0.

Projek ini bebas dan tidak berkaitan dengan mana-mana aplikasi video lain.
