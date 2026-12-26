# Website MTs Muhammadiyah Waru

> **Catatan pengisian:** lengkapi bagian bertanda `[ISI ...]` sebelum README ini dikumpulkan. Informasi izin, identitas anggota, domain produksi, dan DNS belum disebutkan di sumber yang tersedia.

## Identitas anggota

| Nama | NIM | Peran |
| --- | --- | --- |
| [ISI NAMA ANGGOTA 1] | [ISI NIM] | Frontend |
| [ISI NAMA ANGGOTA 2 jika berdua] | [ISI NIM jika berdua] | Backend |

## PRM/AUM yang dipilih

| Atribut | Keterangan |
| --- | --- |
| Nama | MTs. Muhammadiyah Waru Baki Sukoharjo |
| Jenis | AUM pendidikan (Madrasah Tsanawiyah) |
| Wilayah | Waru RT 04/V, Dukuh Waru, Kecamatan Baki, Kabupaten Sukoharjo, Jawa Tengah |
| Organisasi induk | Yayasan Muhammadiyah (nama yayasan sesuai dokumen; tingkatan PRM/PCM/PDM tidak disebutkan dan perlu dikonfirmasi) |

### Ringkasan profil dari dokumen

| Atribut | Data pada dokumen |
| --- | --- |
| Nomor Statistik | 121233110009 |
| Status sekolah | Swasta |
| Akreditasi | B (Baik) |
| Tahun didirikan | 1968 |
| Tahun mulai beroperasi | 1974 |
| Status tanah | Hak milik/wakaf; dokumen menyebut sertifikat/akte |
| Luas tanah | 790 m² |
| Status bangunan | Milik pribadi |
| Luas bangunan | 630 m² |
| Sejarah status | Status “Disamakan” berdasarkan SK Kanwil Departemen Agama Jawa Tengah No. Wk/5a/PP.005/840/2000 tanggal 12 Maret 2000 |
| Data siswa | 204 siswa pada pembaruan 11 November 2019 |

**Visi:** “Bertaqwa, Cerdas, Trampil, Disiplin, Sehat, Berwawasan Lingkungan dan Cinta Tanah Air”.

**Misi:**

1. Meningkatkan ketaqwaan serta terbentuknya jiwa dan perilaku islami.
2. Mengembangkan Pembelajaran Aktif, Inovatif, Kreatif, Menyenangkan dan Islami (PAIKEMI).
3. Meningkatkan mutu pendidikan di bidang akademik dan non akademik.
4. Melestarikan dan mengembangkan olah raga, seni, dan budaya.
5. Meningkatkan keterampilan dalam IPTEK.
6. Menanamkan sikap disiplin dalam kehidupan sehari-hari.
7. Mewujudkan lingkungan sekolah yang aman, asri, indah, produktif, dan inovatif.
8. Mampu mengembangkan sikap dan kepribadian untuk bangsa dan negara.

Program yang tercantum: Reguler, Tahfidz, dan Multimedia. Fasilitas yang tercantum meliputi 12 ruang kelas, kantor, mushola, ruang BK, kamar mandi putra/putri, lapangan futsal dan voli, laboratorium komputer, ruang TU, ruang kepala, kamar mandi guru, koperasi, UKS, dan parkir.

Pengurus inti yang disebut dalam dokumen:

| Jabatan | Nama |
| --- | --- |
| Ketua | Muh Nur Hasan Al Fathoni, S.S., M.Pd.I |
| Waka Kurikulum | Ambar Ratno Suryonugroho, M.Eng., M.Pd |
| Waka Kesiswaan | Seri Susanto, S.Pd |
| Waka Humas | Drs. Salimul Hadi |
| Waka Sarpras | Purwanto, S.Pd |
| Bendahara | Sri Prabandani, S.Ag |

### Sumber data dan izin

| Data | Sumber | Pengurus pemberi izin |
| --- | --- | --- |
| Identitas sekolah, nomor statistik, status, akreditasi, alamat, sejarah, visi-misi, pengurus, data guru/siswa, program, dan fasilitas | Dokumen yang diberikan: `PROFIL MTS MUHAMMADIYAH WARU.docx`; salinan data aplikasi juga tercatat di `backend/sekolah_app/management/commands/seed_data.py` | Tidak disebutkan di dokumen; konfirmasi dan isi nama/jabatan pemberi izin sebelum publikasi |
| Berita/prestasi peserta didik | Tautan Instagram yang dicantumkan di `backend/sekolah_app/management/commands/seed_data.py` | Tidak disebutkan di data seed; konfirmasi izin publikasi kepada pengurus |

Sumber berita/prestasi yang dicatat pada seed proyek:

| Berita | Tautan sumber |
| --- | --- |
| Juara 3 Junior Premier League Solo KU-13 | [Instagram](https://www.instagram.com/reel/DhHpfe9TEEc/) |
| Juara 3 Bulutangkis KejurKab Sukoharjo | [Instagram](https://www.instagram.com/reel/Dd-uClipDht/) |
| Juara 1 KejurKab Sukoharjo | [Instagram](https://www.instagram.com/reel/Dd6nvsMpmbH/) |

Pencantuman data dalam dokumen atau tautan sumber tidak dengan sendirinya membuktikan izin publikasi. Catat nama pengurus dan bentuk izin setelah dikonfirmasi.

## Kode yang digunakan ulang dari Tugas 1

Belum ada sumber atau berkas Tugas 1 yang tersedia di repository ini untuk diverifikasi. Jika ada kode yang digunakan ulang, lengkapi tabel berikut dengan berkas asal dan perubahan yang dilakukan. Jika tidak ada, ganti baris menjadi **Tidak ada kode Tugas 1 yang digunakan ulang.**

| Kode/fitur | Sumber Tugas 1 | Lokasi di proyek ini | Perubahan |
| --- | --- | --- | --- |
| [ISI jika ada] | [ISI repository/berkas/commit asal] | [ISI path berkas] | [ISI perubahan atau “tidak diubah”] |

## Kontribusi anggota

| Anggota | Kontribusi |
| --- | --- |
| [ISI NAMA ANGGOTA 1] | Frontend React/Vite: layout responsif, routing halaman publik, integrasi API, autentikasi staf, dashboard berita/pesan, styling, dan dokumentasi frontend. Sesuaikan dengan pekerjaan aktual. |
| [ISI NAMA ANGGOTA 2 jika berdua] | Backend Django REST Framework: model, endpoint API, autentikasi, database, deployment backend, dan dokumentasi backend. Sesuaikan dengan pekerjaan aktual. |

Jika dikerjakan sendiri, hapus baris anggota kedua dan tulis kontribusi aktual.

## Arsitektur

```mermaid
flowchart LR
    B[Browser pengunjung/pengelola]
    FE["Frontend React + Vite<br/>Vercel: https://[DOMAIN-FE]"]
    API["Backend Django REST Framework<br/>[PLATFORM API]: https://[DOMAIN-API]"]
    DB["PostgreSQL<br/>[PLATFORM DATABASE]"]
    OBJ["Object storage S3-compatible<br/>[PLATFORM STORAGE]"]

    B -->|HTTPS halaman dan aset| FE
    B -->|HTTPS /api/* dan /media/*| API
    FE -->|fetch JSON + JWT, VITE_API_URL| API
    API -->|SQL| DB
    API -->|unggah/ambil gambar| OBJ
```

| Komponen | Domain/URL produksi | Platform | Status |
| --- | --- | --- | --- |
| Frontend | `https://[DOMAIN-FE]` | Vercel (tersedia `frontend/vercel.json` untuk fallback SPA) | Konfigurasi Vercel tersedia; domain produksi perlu diisi |
| API | `https://[DOMAIN-API]` | [ISI platform yang dipilih bersama anggota backend] | Belum dicatat |
| Dokumentasi API | `https://[DOMAIN-API]/api/docs/` | Sama dengan platform API | Belum dicatat |
| Database | Tidak diakses langsung browser | [ISI platform PostgreSQL] | Lokal Docker memakai PostgreSQL 17 |
| Object storage | [ISI domain media jika memakai domain khusus] | AWS S3 atau penyedia S3-compatible yang dipilih | Opsional; lokal memakai volume Docker `media` |

Frontend memanggil API dari browser. Karena itu, `VITE_API_URL`, CORS backend, domain API, dan domain frontend produksi harus cocok. Ganti semua placeholder sebelum laporan akhir.

### Alasan pemilihan platform

- **Frontend — Vercel:** repository sudah menyediakan `frontend/vercel.json` untuk mengarahkan route SPA kembali ke `index.html`, sehingga URL seperti `/berita/...` dapat dibuka langsung. Isi domain setelah deployment.
- **API, database, dan object storage:** platform produksi belum ditentukan di repository. Anggota backend perlu mengisi pilihan dan alasan aktual di tabel arsitektur, misalnya berdasarkan dukungan Django, PostgreSQL, penyimpanan media, biaya, dan kemudahan deployment.

## Domain dan DNS

Domain produksi belum tercatat. Isi tabel ini dari dashboard registrar/DNS setelah domain dan layanan deploy diputuskan. Nilai di bawah bukan record yang sudah aktif.

| Host/Name | Tipe | Value/Target | TTL | Tujuan |
| --- | --- | --- | --- | --- |
| `@` atau `[DOMAIN-FE]` | A/ALIAS/CNAME sesuai instruksi Vercel | [ISI target dari dashboard Vercel] | [ISI] | Frontend |
| `www` | CNAME | [ISI target dari dashboard Vercel] | [ISI] | Alias frontend |
| `api` | CNAME atau A | [ISI target dari platform API] | [ISI] | Django API |
| `media` (jika dipakai) | CNAME | [ISI target penyedia object storage] | [ISI] | Berkas gambar |

Ikuti tipe record dan target yang ditampilkan platform deployment; jangan menyalin contoh placeholder di atas sebagai konfigurasi DNS.

## Menjalankan di laptop

### Backend dengan `uv`

Pastikan Python sesuai `backend/pyproject.toml` (Python 3.12 atau lebih baru) dan `uv` sudah terpasang.

```bash
cd backend
cp .env.example .env
```

Di Windows PowerShell, perintah salin file dapat menggunakan `Copy-Item .env.example .env`. Isi `SECRET_KEY` pada `backend/.env`. Dengan `DATABASE_URL` kosong, pengaturan proyek memakai SQLite lokal.

```bash
uv sync
uv run python manage.py migrate
uv run python manage.py seed_data
uv run python manage.py runserver 0.0.0.0:8000
```

API tersedia di `http://localhost:8000/` dan dokumentasi Swagger di `http://localhost:8000/api/docs/`.

### Frontend dengan npm

Jalankan di terminal lain:

```bash
cd frontend
npm ci
npm run dev
```

Frontend tersedia di `http://localhost:5173/`. Pastikan `frontend/.env` berisi `VITE_API_URL=http://localhost:8000`. Atur `CORS_ALLOWED_ORIGINS` backend agar mencakup `http://localhost:5173` untuk mode Vite lokal.

Jika memakai pnpm, repository belum memiliki `pnpm-lock.yaml`; jalankan `pnpm install` terlebih dahulu, lalu `pnpm dev`.

### Menjalankan dengan Docker Compose

Compose menjalankan PostgreSQL, API, dan frontend. Layanan API dibangun dari `backend/`, jadi Dockerfile backend perlu disediakan oleh anggota yang menangani backend. Compose lokal mengekspos frontend di port `3000` dan API di port `8000`.

```bash
docker compose up --build -d
docker compose exec api uv run python manage.py migrate
docker compose exec api uv run python manage.py seed_data
docker compose exec api uv run python manage.py createsuperuser
```

Buka `http://localhost:3000/`; API docs ada di `http://localhost:8000/api/docs/`. Perintah `createsuperuser` meminta username, email, dan password secara interaktif.

## Environment variable

Contoh variabel berada di `backend/.env.example` dan `frontend/.env.example`. Jangan commit file `.env` yang berisi nilai lokal atau rahasia.

### Backend (`backend/.env.example`)

| Variabel | Kegunaan |
| --- | --- |
| `SECRET_KEY` | Kunci rahasia Django; wajib diisi dengan nilai acak dan privat |
| `DEBUG` | Mode debug Django; gunakan `True` untuk pengembangan lokal saja dan `False` untuk produksi |
| `ALLOWED_HOSTS` | Daftar hostname yang boleh mengakses Django, dipisahkan koma |
| `CSRF_TRUSTED_ORIGINS` | Origin tepercaya untuk request yang memakai CSRF, dipisahkan koma |
| `CORS_ALLOWED_ORIGINS` | Origin frontend yang diizinkan memanggil API, dipisahkan koma |
| `DATABASE_URL` | URL koneksi database; kosong menggunakan SQLite sesuai konfigurasi proyek |
| `NUM_PROXIES` | Jumlah proxy tepercaya untuk konfigurasi throttling DRF; kosong jika tidak dipakai |
| `AWS_STORAGE_BUCKET_NAME` | Nama bucket; kosong berarti media disimpan di filesystem/volume |
| `AWS_S3_ENDPOINT_URL` | Endpoint layanan S3-compatible |
| `AWS_S3_REGION_NAME` | Region bucket |
| `AWS_ACCESS_KEY_ID` | Access key object storage; rahasia |
| `AWS_SECRET_ACCESS_KEY` | Secret key object storage; rahasia |
| `MEDIA_PUBLIC_DOMAIN` | Domain publik media jika memakai custom domain |

### Frontend (`frontend/.env.example`)

| Variabel | Kegunaan |
| --- | --- |
| `VITE_API_URL` | Base URL backend yang dipakai browser, misalnya `http://localhost:8000` saat lokal |

`VITE_*` dimasukkan ke bundle frontend saat build dan dapat dilihat pengguna. Jangan menaruh password, secret key, atau kredensial privat di variabel frontend.

### Penyimpanan token

JWT access dan refresh token disimpan di `sessionStorage` browser dengan key `mts_access_token` dan `mts_refresh_token`. Token dikirim sebagai header `Authorization: Bearer ...` untuk endpoint kelola dan dihapus ketika staf logout. `sessionStorage` berlaku untuk tab/sesi browser saat ini; kredensial demo tidak disimpan di repository.

## Akun demo penilaian

Akun staf demo disampaikan terpisah kepada penilai. **Jangan tulis username/password di README, source code, issue publik, atau commit Git.** Buat akun melalui `createsuperuser` atau mekanisme backend yang disepakati anggota tim, lalu kirim kredensial melalui kanal privat.
