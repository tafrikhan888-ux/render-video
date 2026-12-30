# Render di GitHub Actions — paket siap konek

Disiapkan somat, 30 Desember 2026. Tinggal konek ke akun GitHub ahmad.

## Analisis singkat (jujur)

**Yang benar dari tips itu:**
- Repo **publik** di GitHub dapat menit GitHub Actions gratis tanpa batas
  untuk runner standar (Linux 4-core, RAM 16 GB) — jauh lebih kencang dari
  mesin somat di sini (1,5 CPU, RAM 6 GB). Render video-as-code
  (Remotion/HyperFrames/motlab) dan rakitan ffmpeg memang bisa jauh lebih cepat.
- Workflow bisa dipicu dari jauh (workflow_dispatch), hasil render diambil
  sebagai artifact. Jadi somat bisa "dispatch" render tanpa mesin lokal.

**Batasnya:**
- Runner gratis **tidak punya GPU**. Ini untuk render kode/ffmpeg,
  **bukan** generate video AI (Mak Ijah, burung terbang, capybara tetap
  jalur Flow atau laptop RTX 4060).
- Repo publik = semua file di dalamnya **terlihat publik**. Jangan taruh
  kunci API, token, atau aset yang tidak boleh dilihat orang.
- Pakai sewajarnya sebagai pipeline render proyek sendiri. GitHub bisa
  membatasi/menangguhkan akun yang memakai Actions sebagai komputasi umum
  berlebihan di luar keperluan pengembangan.

## Isi paket ini

- `.github/workflows/render.yml` — workflow render Remotion:
  pilih composition, nama output, props JSON opsional; hasil MP4
  di-upload sebagai artifact (tersimpan 14 hari).

## Langkah konek (sekali saja, butuh ahmad)

1. Login GitHub, buat repo **publik** baru, mis. `render-video`.
2. Push isi folder ini + project Remotion (`package.json`, `src/`,
   `public/`) ke repo itu. Somat bisa bantu push begitu akses diberikan
   lewat alur aman (jangan kirim password/token lewat chat).
3. Buka tab **Actions** di repo → workflow "Render Video (Remotion)" →
   **Run workflow** → isi composition (mis. `HelloWorld`) → Run.
4. Setelah selesai, unduh MP4 dari bagian **Artifacts** di run tersebut.

Setelah konek dan satu render uji berhasil, aturan mainnya:
render video-as-code dijalankan di GitHub, bukan di mesin somat —
kecuali render kecil/cepat yang lebih praktis lokal.

## Aturan kecepatan (permintaan ahmad, 30 Des 2026)

- Rakitan ffmpeg (potong, gabung klip seformat, ganti container,
  tempel audio) pakai **stream copy** (`-c copy`) bila memungkinkan —
  tanpa re-encode, selesai dalam detik.
- Render Remotion/HyperFrames tetap harus encode frame, stream copy
  tidak berlaku di sana; kecepatannya dari runner GitHub + concurrency.
