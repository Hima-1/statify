# Fitur Analisis: Paired Samples T Test

Dokumen ini memberikan panduan lengkap mengenai fungsionalitas, komponen, dan detail teknis dari fitur "Paired Samples T Test".

## 1. Gambaran Umum

Fitur "Paired Samples T Test" digunakan untuk membandingkan rata-rata antara dua kelompok yang berhubungan atau berpasangan. Analisis ini sangat penting untuk menguji hipotesis tentang perbedaan rata-rata dalam desain within-subject atau repeated measures.

Fitur ini menyediakan antarmuka berbasis tab yang intuitif:
-   **Tab Variables**: Untuk memilih variabel berpasangan yang akan dianalisis.
-   **Tab Options**: Untuk mengkonfigurasi opsi analisis seperti estimasi effect size.

## 2. Komponen Antarmuka & Fungsionalitas

### a. Tab Variables

Halaman utama untuk mendefinisikan variabel analisis.
-   **Daftar Variabel (Available Variables)**: Menampilkan semua variabel yang tersedia.
-   **Variable 1**: Tempat untuk meletakkan variabel pertama dari pasangan.
-   **Variable 2**: Tempat untuk meletakkan variabel kedua dari pasangan.
-   **Interaksi**: Pengguna dapat memindahkan variabel menggunakan *drag-and-drop* atau dengan tombol panah.

### b. Tab Options

Tab ini memungkinkan konfigurasi detail analisis.
-   **Options**:
    -   `Confidence level`: Mengatur tingkat kepercayaan untuk interval kepercayaan.
    -   `Estimate effect size`: Menghitung ukuran efek (Cohen's d) - **Saat ini dinonaktifkan**.

### c. Tombol Aksi

-   **OK**: Menjalankan analisis dan menampilkan hasilnya di jendela output.
-   **Cancel**: Menutup dialog tanpa menyimpan perubahan atau menjalankan analisis.
-   **Reset**: Mengembalikan semua pilihan ke kondisi awal.
-   **Help**: Memulai tur interaktif yang memandu pengguna melalui setiap fungsi.

## 3. Alur Kerja Analisis

1.  Pengguna memilih dua variabel berpasangan dari daftar "Available".
2.  Pengguna mengkonfigurasi opsi analisis di tab "Options".
3.  Pengguna menekan tombol "OK".
4.  `usePairedSamplesTTestAnalysis` hook dipicu, mengirimkan konfigurasi dan data ke Web Worker untuk diproses di latar belakang.
5.  Worker menghitung statistik deskriptif, korelasi berpasangan, dan t-test.
6.  Setelah selesai, `formatters` mengubah hasil mentah menjadi tabel yang terstruktur (Paired Samples Statistics, Paired Samples Correlations, dan Paired Samples Test).
7.  Hasil akhir ditambahkan ke `ResultStore` dan ditampilkan kepada pengguna.

## 4. Detail Teknis

-   **Arsitektur**: Menggunakan arsitektur modal terpusat, membuatnya dapat dirender di dalam `dialog` atau `sidebar`.
-   **State Management**: Menggunakan `useState` untuk state lokal dan `useVariableStore` / `useResultStore` (Zustand) untuk state global.
-   **Analisis Latar Belakang**: Operasi analisis yang intensif dijalankan pada Web Worker (`/workers/CompareMeans/manager.js`) untuk menjaga responsivitas antarmuka.

## 5. Rencana Pengembangan (Future Enhancements)

-   **Estimate Effect Size**: Mengaktifkan perhitungan ukuran efek (Cohen's d) untuk analisis yang lebih komprehensif.
-   **Calculate Standard Method**: Implementasi metode perhitungan standar untuk berbagai jenis analisis statistik.
-   **Fitur Alpha**: Implementasi fitur alpha untuk pengaturan tingkat signifikansi yang fleksibel.
-   **Missing Values Treatment**: Penanganan nilai yang hilang dengan opsi listwise deletion, pairwise deletion, dan imputation methods.
-   **Bootstrap**: Implementasi metode bootstrap untuk estimasi interval kepercayaan dan p-value yang lebih robust.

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
   - Manages variable selection for paired variables
   - Supports drag-and-drop and double-click interactions

3. **Options Tab**:
   - Controls analysis options and settings
   - Manages confidence level and effect size settings

## Usage

The Paired Samples T Test component is designed to work with the central modal registry:

```tsx
// Register in ModalRegistry
import PairedSamplesTTest from '@/components/Modals/Analyze/CompareMeans/PairedSamplesTTest';

ModalRegistry.register('paired-samples-t-test', PairedSamplesTTest);

// Use in application
openModal('paired-samples-t-test', { 
  onClose: () => console.log('Modal closed'), 
  containerType: 'dialog' 
});
```

## Types

All component props are properly typed through interfaces in `types.ts`:

- `BaseModalProps`: Base props for modal components
- `VariableHighlight`: Type for tracking highlighted variables
- `PairedVariablesType`: Type for paired variables configuration
- Component-specific props interfaces:
  - `VariablesTabProps`
  - `OptionsTabProps`
- `PairedSamplesTTestAnalysisParams`: Parameters passed to analysis functions
