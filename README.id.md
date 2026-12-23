# AWDesa — Ekosistem Digital Desa Terintegrasi

## Metadata

- Version: `v0.2.5`
- Last updated: `2026-12-05`
- Changeset: `Menambah paket tinjauan hukum (pra-tinjauan untuk petugas hukum, AWDS-F02) ke indeks dokumentasi.`
- Tipe: `referensi`

Status 3 Desember 2026: baseline perencanaan, belum ada implementasi atau layanan produksi.

AWDesa mendukung pelayanan masyarakat, administrasi, pembangunan, transparansi, ekonomi dan kualitas data desa. Seluruh modul inti terbuka, dapat dipasang sendiri dan didukung layanan profesional. Fondasi hanya keluarga AWCMS; produk memiliki backend, basis data, secrets dan deployment sendiri.

## Misi

Salah satu misi AWDesa adalah mengajak seluruh warga negara Indonesia (WNI), khususnya warga dari desa itu sendiri, agar dapat membangun potensi desanya secara terintegrasi melalui software desa yang terintegrasi. Lihat [visi di roadmap](docs/roadmap.md#vision).

Mulai dari [PRD](docs/product/PRD.md), [katalog modul](docs/product/modules.md), [arsitektur](docs/architecture/overview.md), [riset](docs/research/evidence.md), [roadmap](ROADMAP.md), [backlog](docs/engineering/backlog.md) dan [status](docs/status.md). Dokumentasi dan antarmuka bilingual Indonesia–Inggris, verifikasi terjemahan sebelum rilis.

## Indeks dokumentasi

Dokumen teknis ditulis dalam bahasa Inggris. Versi Inggris dari README ada di [README.md](README.md).

| Dokumen | Fungsi |
|---|---|
| [PRD](docs/product/PRD.md) | Kebutuhan produk, persona, target pilot, lingkup MVP |
| [Katalog modul](docs/product/modules.md) | 40 modul usulan dengan prioritas dan kriteria penerimaan |
| [Arsitektur](docs/architecture/overview.md) | Fondasi, kepemilikan dan komponen usulan |
| [Alur kerja](docs/architecture/workflows.md) | SOP permohonan layanan dan rekonsiliasi luring |
| [Audit template](docs/architecture/template-audit.md) | Audit AWCMS-ONE pada commit terpin: lisensi, pengecualian, pertanyaan terbuka untuk gerbang 9 (AWDS-F03) |
| [Model data](docs/architecture/data-model.md) | ERD konseptual dan aturan desain data |
| [API dan event](docs/architecture/api.md) | Rancangan rute, idempotensi dan kontrak event |
| [ADR-0001](docs/adr/0001-product-foundation.md) | Fondasi produk dan lisensi |
| [ADR-0002](docs/adr/0002-privacy-and-residency.md) | Privasi dan residensi data |
| [ADR-0003](docs/adr/0003-offline-authority.md) | Operasi luring dan otoritas tulis |
| [ADR-0004](docs/adr/0004-ai-and-persona.md) | Batas penggunaan AI dan klien persona |
| [ADR-0005](docs/adr/0005-template-initialization.md) | Inisialisasi template: sinkronisasi cms, model CI, cakupan, adopsi ADR |
| [ADR-0006](docs/adr/0006-trusted-ci-host.md) | Host CI tepercaya untuk leg produk |
| [Bukti riset](docs/research/evidence.md) | Sumber primer dan metode keterlacakan |
| [Register regulasi](docs/compliance/regulatory.md) | Kewajiban, kontrol dan pemilik gerbang |
| [Standar](docs/compliance/standards.md) | Peta kontrol profesional, bukan sertifikasi |
| [Kebijakan IP](docs/compliance/ip-policy.md) | Pengembangan independen, provenance dan lisensi |
| [Profil adopsi kualitas AI](docs/compliance/ai-quality-adoption.md) | Pemeriksaan kualitas berbasis bukti dan batas lisensi referensi eksternal hanya sebagai konsep; tidak mengadopsi apa pun |
| [Lembar kerja tinjauan provenance](docs/compliance/provenance-review.md) | Draf instrumen tinjauan provenance dan IP oleh pemilik produk (AWDS-F01) |
| [Lembar kerja tinjauan hukum](docs/compliance/legal-review-worksheet.md) | Draf instrumen tinjauan regulasi oleh petugas hukum (AWDS-F02) |
| [Riset meja hukum](docs/compliance/legal-desk-research.md) | Riset meja tidak mengikat beserta sumber untuk petugas hukum: calon dasar hukum, PSE, MIT/AGPL, kode wilayah (AWDS-F02) |
| [Paket tinjauan hukum](docs/compliance/legal-review-pack.md) | Pra-tinjauan untuk petugas hukum: peta bukti, cek C1–C5 dan templat tanda tangan; tidak mencatat persetujuan (AWDS-F02) |
| [Model layanan](docs/governance/service-model.md) | Usulan dukungan komunitas, layanan komersial dan ketentuan keluar (AWDS-F13) |
| [Model ancaman](docs/security/privacy-threat-model.md) | Aset, risiko, kontrol dan DPIA |
| [Matriks akses](docs/security/access-matrix.md) | Akses per aktor, tolak secara bawaan |
| [Desain sipil](docs/design/civic-design.md) | Token desain, perjalanan pengguna, uji aksesibilitas |
| [Kualitas dan operasi](docs/engineering/quality-operations.md) | DoR/DoD, CI dan gerbang produksi |
| [Backlog](docs/engineering/backlog.md) | 54 isu terdaftar dan ketergantungan |
| [Pemeriksaan CI](docs/engineering/ci.md) | Pemeriksaan docs-lint, secret-scan, sast dan dco, cara menjalankan, celah yang diketahui |
| [Roadmap](docs/roadmap.md) | Roadmap bertahap |
| [Status](docs/status.md) | Kondisi repositori saat ini |

Berkas akar: [ROADMAP.md](ROADMAP.md), [GOVERNANCE.md](GOVERNANCE.md), [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), [SUPPORT.md](SUPPORT.md), [CHANGELOG.md](CHANGELOG.md).

## Changelog

### 2026-12-05 - v0.2.5

- Menambah paket tinjauan hukum ke indeks dokumentasi.

### 2026-12-05 - v0.2.4

- Menambah ADR-0006 (host CI tepercaya untuk leg produk) ke indeks dokumentasi.

### 2026-12-05 - v0.2.3

- Menambah riset meja hukum (draf tidak mengikat untuk petugas hukum, AWDS-F02) ke indeks dokumentasi.

### 2026-12-05 - v0.2.2

- Menambah ADR-0005 (inisialisasi template: sinkronisasi cms, model CI, cakupan, adopsi ADR) ke indeks dokumentasi.

### 2026-12-04 - v0.2.1

- Menambah audit template ke indeks dokumentasi; baris pemeriksaan CI kini menyebut docs-lint, secret-scan, sast dan dco.

### 2026-12-04 - v0.2.0

- Menambah bagian Misi (pernyataan pemilik 2026-12-04): mengajak seluruh WNI, khususnya warga desa itu sendiri, membangun potensi desa melalui software desa yang terintegrasi.

### 2026-12-04 - v0.1.3

- Menambah usulan model layanan ke indeks dokumentasi.

### 2026-12-04 - v0.1.2

- Menambah lembar kerja tinjauan provenance dan lembar kerja tinjauan hukum ke indeks dokumentasi.

### 2026-12-03 - v0.1.1

- Menambah dokumen pemeriksaan CI ke indeks dokumentasi.

### 2026-12-03 - v0.1.0

- Baseline perencanaan awal, pertama kali terbit pada commit `8f0d09d`.
- Metadata, changelog, dan indeks dokumentasi ditambahkan sesuai standar dokumen internal lintas-portofolio; tidak ada perubahan substansi.
