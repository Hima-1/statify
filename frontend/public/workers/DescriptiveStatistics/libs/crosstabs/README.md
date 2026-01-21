# Crosstabs Library — Dokumentasi Rumus & Perilaku

Library ini menghitung tabulasi silang dengan dukungan untuk multiple variabel (n variabel baris × m variabel kolom) dengan dukungan bobot, missing, dan tanggal. Menghasilkan contingency table extended (n+1) × (m+1) dengan marginal totals, expected counts, residuals, dan persentase baris/kolom/total.

## Dependensi & Sumber Perhitungan
- Utils internal: `checkIsMissing`, `isNumeric`, `isDateString`, `dateStringToSpssSeconds`, `spssSecondsToDateString`, `toSPSSFixed` (di `../utils/utils.js`).
- Semua rumus kontingensi dihitung di sini (internal). Tidak menggunakan library statistik eksternal.

## Penanganan Tipe Data
- numeric/string/date didukung sebagai kategori baris/kolom.
- String tanggal `dd-mm-yyyy` dikonversi ke SPSS seconds untuk konsistensi pengurutan/kunci, lalu dikembalikan ke format tanggal untuk tampilan.

## Multiple Variables Support
- Mendukung array variabel untuk baris (`variable.row`) dan kolom (`variable.col`)
- Untuk n variabel baris dan m variabel kolom, menghasilkan kombinasi kategori
- Kombinasi kategori dibuat dengan menggabungkan nilai setiap variabel menggunakan separator `|`
- Display label menunjukkan format `variable1=value1 × variable2=value2`

## Inisialisasi Tabel
- Kombinasi kategori unik baris/kolom disortir berdasarkan setiap komponen variabel
- Tabel `R × C` diisi dengan jumlah bobot pada setiap sel kombinasi
- Extended table `(R+1) × (C+1)` termasuk marginal totals
- Bobot non-integer dapat disesuaikan via opsi:
  - `nonintegerWeights = 'roundCase'|'truncateCase'` pada level kasus
  - `nonintegerWeights = 'roundCell'|'truncateCell'` pada level sel (setelah agregasi)

## Statistik Sel & Ringkasan
Diberikan `f_ij` = bobot pada sel (i,j), `rowTotals[i]`, `colTotals[j]`, dan \( W = \sum_{i,j} f_{ij} \).
- Expected count (untuk tampilan): \( E_{ij}^{\text{disp}} = \text{roundEven}(\tfrac{\text{rowTotals}[i]\cdot \text{colTotals}[j]}{W}, 1\text{ desimal}) \)
- Residual: \( r_{ij} = f_{ij} - E_{ij}^{\text{exact}} \) dengan \( E_{ij}^{\text{exact}} = \tfrac{\text{rowTotals}[i]\cdot \text{colTotals}[j]}{W} \)
- Standardized residual: \( \dfrac{f_{ij} - E_{ij}^{\text{exact}}}{\sqrt{E_{ij}^{\text{exact}}}} \)
- Adjusted residual: \( \dfrac{f_{ij} - E_{ij}^{\text{exact}}}{\sqrt{E_{ij}^{\text{exact}} (1 - p_i)(1 - q_j)}} \) dengan \( p_i = \text{rowTotals}[i]/W \), \( q_j = \text{colTotals}[j]/W \)
- Row percent: \( 100 \cdot f_{ij}/\text{rowTotals}[i] \)
- Column percent: \( 100 \cdot f_{ij}/\text{colTotals}[j] \)
- Total percent: \( 100 \cdot f_{ij}/W \)

Ringkasan yang dikembalikan berisi:
- `rows`, `cols` (termasuk marginal +1), `totalCases (= W)`, `valid`, `missing`
- `rowCategories`, `colCategories` (dengan label kombinasi dan "Total")
- `rowTotals`, `colTotals` (termasuk grand total)
- `originalRows`, `originalCols` (dimensi tanpa marginal)
- `rowVariables`, `colVariables` (nama variabel yang digunakan)

## Case Processing Summary
- Satu analisis menghasilkan satu tabel extended (n+1) × (m+1)
- Case processing summary menunjukkan total valid dan missing untuk seluruh kombinasi
- Marginal totals disertakan dalam setiap baris dan kolom

## Uji Chi-Square (tersedia sebagai metode tambahan)
- Pearson Chi-Square: \( \chi^2 = \sum_{i,j} \dfrac{(f_{ij} - E_{ij})^2}{E_{ij}} \) dengan \( df = (R-1)(C-1) \).

## Ringkasan Sumber Perhitungan
- Semua metrik crosstab dihitung di file ini (internal).
- Utilitas tanggal/missing/pembulatan: dari `../utils/utils.js`.

## Batasan & Catatan
- Expected untuk tampilan dibulatkan ke 1 desimal dengan kebijakan "bankers rounding" (`toSPSSFixed`); perhitungan residual memakai nilai eksak yang tidak dibulatkan.
- Kategori dapat campuran numerik/teks; algoritme pengurutan mencoba numerik terlebih dulu, lalu fallback ke urutan string natural.
