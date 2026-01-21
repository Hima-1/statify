# Fitur Analisis: Chi-Square Test

Dokumen ini memberikan panduan lengkap mengenai fungsionalitas, komponen, dan detail teknis dari fitur "Chi-Square Test".

## 1. Gambaran Umum

Fitur "Chi-Square Test" digunakan untuk menguji independensi antara dua variabel kategorikal atau untuk menguji goodness of fit. Analisis ini sangat penting untuk menguji hipotesis tentang hubungan antar variabel kategorikal dan kesesuaian distribusi data dengan distribusi teoritis.

Fitur ini menyediakan antarmuka berbasis tab yang intuitif:
-   **Tab Variables**: Untuk memilih variabel yang akan dianalisis.
-   **Tab Options**: Untuk mengkonfigurasi pengaturan analisis seperti expected range, expected values, dan display statistics.

## 2. Komponen Antarmuka & Fungsionalitas

### a. Tab Variables

Halaman utama untuk mendefinisikan variabel analisis.
-   **Daftar Variabel (Available Variables)**: Menampilkan semua variabel yang tersedia.
-   **Test Variables**: Tempat untuk meletakkan variabel yang akan dianalisis.
-   **Interaksi**: Pengguna dapat memindahkan variabel menggunakan *drag-and-drop* atau dengan tombol panah.

### b. Tab Options

Tab ini memungkinkan konfigurasi detail analisis.
-   **Expected Range**:
    -   `Get from data`: Menggunakan range dari data yang tersedia.
    -   `Use specified range`: Menggunakan range yang ditentukan pengguna.
-   **Range Value**: Menentukan nilai lower dan upper untuk range yang ditentukan.
-   **Expected Value**:
    -   `All categories equal`: Mengasumsikan semua kategori memiliki frekuensi yang sama.
    -   `Values`: Menggunakan nilai yang ditentukan pengguna.
-   **Expected Value List**: Daftar nilai yang diharapkan untuk setiap kategori.
-   **Display Statistics**:
    -   `Descriptive`: Menampilkan statistik deskriptif.
    -   `Quartiles`: Menampilkan kuartil data.

### c. Tombol Aksi

-   **OK**: Menjalankan analisis dan menampilkan hasilnya di jendela output.
-   **Cancel**: Menutup dialog tanpa menyimpan perubahan atau menjalankan analisis.
-   **Reset**: Mengembalikan semua pilihan ke kondisi awal.
-   **Help**: Memulai tur interaktif yang memandu pengguna melalui setiap fungsi.

## 3. Alur Kerja Analisis

1.  Pengguna memilih variabel test dari daftar "Available".
2.  Pengguna mengkonfigurasi pengaturan analisis di tab "Options".
3.  Pengguna menekan tombol "OK".
4.  `useChiSquareAnalysis` hook dipicu, mengirimkan konfigurasi dan data ke Web Worker untuk diproses di latar belakang.
5.  Worker menghitung frekuensi observasi, frekuensi yang diharapkan, dan statistik chi-square.
6.  Setelah selesai, `formatters` mengubah hasil mentah menjadi tabel yang terstruktur (Observed Frequencies, Expected Frequencies, dan Chi-Square Test).
7.  Hasil akhir ditambahkan ke `ResultStore` dan ditampilkan kepada pengguna.

## 4. Detail Teknis

-   **Arsitektur**: Menggunakan arsitektur modal terpusat, membuatnya dapat dirender di dalam `dialog` atau `sidebar`.
-   **State Management**: Menggunakan `useState` untuk state lokal dan `useVariableStore` / `useResultStore` (Zustand) untuk state global.
-   **Analisis Latar Belakang**: Operasi analisis yang intensif dijalankan pada Web Worker (`/workers/NonparametricTests/manager.js`) untuk menjaga responsivitas antarmuka.

## 5. Rencana Pengembangan (Future Enhancements)

-   **Menambahkan Exact Test**: Implementasi exact test untuk analisis chi-square yang lebih akurat.
-   **Menambahkan Metode Missing Value**: Penanganan nilai yang hilang dengan berbagai metode imputation.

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
   - Manages variable selection for chi-square analysis
   - Supports drag-and-drop and double-click interactions

3. **Options Tab**:
   - Controls expected range and value configuration
   - Manages display statistics settings

## Usage

The Chi-Square Test component is designed to work with the central modal registry:

```tsx
// Register in ModalRegistry
import ChiSquare from '@/components/Modals/Analyze/NonparametricTests/LegacyDialogs/ChiSquare';

ModalRegistry.register('chi-square', ChiSquare);

// Use in application
openModal('chi-square', { 
  onClose: () => console.log('Modal closed'), 
  containerType: 'dialog' 
});
```

## Types

All component props are properly typed through interfaces in `types.ts`:

- `BaseModalProps`: Base props for modal components
- `HighlightedVariable`: Type for tracking highlighted variables
- `ExpectedRangeOptions`: Type for expected range configuration
- `ExpectedValueOptions`: Type for expected value configuration
- `DisplayStatisticsOptions`: Type for display statistics settings
- Component-specific props interfaces:
  - `VariablesTabProps`
  - `OptionsTabProps`
- `ChiSquareAnalysisParams`: Parameters passed to analysis functions
