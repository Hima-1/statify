# Fitur Analisis: Bivariate Correlation

Dokumen ini memberikan panduan lengkap mengenai fungsionalitas, komponen, dan detail teknis dari fitur "Bivariate Correlation".

## 1. Gambaran Umum

Fitur "Bivariate Correlation" digunakan untuk menganalisis hubungan antara dua atau lebih variabel. Analisis ini sangat penting untuk mengidentifikasi kekuatan dan arah hubungan antar variabel dalam dataset.

Fitur ini menyediakan antarmuka berbasis tab yang intuitif:
-   **Tab Variables**: Untuk memilih variabel yang akan dianalisis.
-   **Tab Correlation Coefficients**: Untuk memilih jenis koefisien korelasi (Pearson, Spearman, Kendall's Tau).
-   **Tab Partial Correlation**: Untuk mengkonfigurasi korelasi parsial dengan variabel kontrol.

## 2. Komponen Antarmuka & Fungsionalitas

### a. Tab Variables

Halaman utama untuk mendefinisikan variabel analisis.
-   **Daftar Variabel (Available Variables)**: Menampilkan semua variabel yang tersedia.
-   **Variables**: Tempat untuk meletakkan variabel yang akan dianalisis.
-   **Interaksi**: Pengguna dapat memindahkan variabel menggunakan *drag-and-drop* atau dengan tombol panah.

### b. Tab Correlation Coefficients

Tab ini memungkinkan pemilihan jenis koefisien korelasi.
-   **Correlation Coefficients**:
    -   `Pearson`: Korelasi Pearson untuk data interval/rasio.
    -   `Spearman`: Korelasi Spearman untuk data ordinal.
    -   `Kendall's Tau-b`: Korelasi Kendall's Tau untuk data ordinal.
-   **Test of Significance**:
    -   `Two-tailed`: Uji dua arah.
    -   `One-tailed`: Uji satu arah.
-   **Flag significant correlations**: Menandai korelasi yang signifikan dengan asterisk.

### c. Tab Partial Correlation

Tab ini memungkinkan konfigurasi korelasi parsial.
-   **Control Variables**: Menambahkan variabel kontrol untuk korelasi parsial.
-   **Kendall's Tau-b**: Menggunakan Kendall's Tau untuk korelasi parsial.

### d. Tombol Aksi

-   **OK**: Menjalankan analisis dan menampilkan hasilnya di jendela output.
-   **Cancel**: Menutup dialog tanpa menyimpan perubahan atau menjalankan analisis.
-   **Reset**: Mengembalikan semua pilihan ke kondisi awal.
-   **Help**: Memulai tur interaktif yang memandu pengguna melalui setiap fungsi.

## 3. Alur Kerja Analisis

1.  Pengguna memilih variabel dari daftar "Available".
2.  Pengguna memilih jenis koefisien korelasi di tab "Correlation Coefficients".
3.  (Opsional) Pengguna mengkonfigurasi korelasi parsial di tab "Partial Correlation".
4.  Pengguna menekan tombol "OK".
5.  `useBivariateAnalysis` hook dipicu, mengirimkan konfigurasi dan data ke Web Worker untuk diproses di latar belakang.
6.  Worker menghitung statistik deskriptif, korelasi, dan korelasi parsial.
7.  Setelah selesai, `formatters` mengubah hasil mentah menjadi tabel yang terstruktur (Descriptive Statistics, Correlation Matrix, dan Partial Correlation).
8.  Hasil akhir ditambahkan ke `ResultStore` dan ditampilkan kepada pengguna.

## 4. Detail Teknis

-   **Arsitektur**: Menggunakan arsitektur modal terpusat, membuatnya dapat dirender di dalam `dialog` atau `sidebar`.
-   **State Management**: Menggunakan `useState` untuk state lokal dan `useVariableStore` / `useResultStore` (Zustand) untuk state global.
-   **Analisis Latar Belakang**: Operasi analisis yang intensif dijalankan pada Web Worker (`/workers/Correlate/manager.js`) untuk menjaga responsivitas antarmuka.

## 5. Rencana Pengembangan (Future Enhancements)

-   **Dukungan Multiple Correlation Types**: Menambahkan kemampuan untuk menganalisis berbagai jenis korelasi sekaligus.
-   **Fitur Alpha**: Implementasi fitur alpha untuk pengaturan tingkat signifikansi yang fleksibel.
-   **Missing Values Treatment**: Penanganan nilai yang hilang dengan opsi listwise deletion, pairwise deletion, dan imputation methods.
-   **Style**: Implementasi berbagai style dan format output untuk hasil analisis korelasi.
-   **Bootstrap**: Implementasi metode bootstrap untuk estimasi interval kepercayaan dan p-value yang lebih robust.
-   **Confidence Interval**: 
    -   Estimasi interval kepercayaan parameter korelasi bivariat.
    -   Penerapan bias adjustment pada korelasi Pearson.
    -   Estimasi variance menggunakan metode yang diusulkan pada korelasi Spearman.

## Architecture

The component is built using the centralized modal architecture:

- **Container-agnostic**: Can be rendered in different containers (dialog or sidebar)
- **Direct registration pattern**: Registered directly in the modal registry
- **BaseModalProps**: Uses standardized props interface for consistency

## Components

1. **Main component (`index.tsx`)**: 
   - Entry point that adapts to container type
   - Manages overall modal state and variable selections
   - Handles analysis execution and results

2. **Variables Tab**:
   - Manages variable selection for correlation analysis
   - Supports drag-and-drop and double-click interactions

3. **Correlation Coefficients Tab**:
   - Controls correlation coefficient types and significance testing
   - Manages flagging of significant correlations

4. **Partial Correlation Tab**:
   - Controls partial correlation configuration
   - Manages control variable selection

## Usage

The Bivariate Correlation component is designed to work with the central modal registry:

```tsx
// Register in ModalRegistry
import Bivariate from '@/components/Modals/Analyze/Correlate/Bivariate';

ModalRegistry.register('bivariate', Bivariate);

// Use in application
openModal('bivariate', { 
  onClose: () => console.log('Modal closed'), 
  containerType: 'dialog' 
});
```

## Types

All component props are properly typed through interfaces in `types.ts`:

- `BaseModalProps`: Base props for modal components
- `VariableHighlight`: Type for tracking highlighted variables
- `CorrelationCoefficientType`: Type for correlation coefficient configuration
- Component-specific props interfaces:
  - `VariablesTabProps`
  - `CorrelationCoefficientsTabProps`
  - `PartialCorrelationTabProps`
- `BivariateAnalysisParams`: Parameters passed to analysis functions
