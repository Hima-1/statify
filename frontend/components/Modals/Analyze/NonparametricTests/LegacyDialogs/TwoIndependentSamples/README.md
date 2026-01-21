# Fitur Analisis: Two Independent Samples

Dokumen ini memberikan panduan lengkap mengenai fungsionalitas, komponen, dan detail teknis dari fitur "Two Independent Samples".

## 1. Gambaran Umum

Fitur "Two Independent Samples" digunakan untuk melakukan uji nonparametrik pada dua sampel independen. Analisis ini sangat penting untuk menguji hipotesis tentang perbedaan distribusi antara dua populasi yang tidak berhubungan ketika asumsi parametrik tidak terpenuhi.

Fitur ini menyediakan antarmuka berbasis tab yang intuitif:
-   **Tab Variables**: Untuk memilih variabel yang akan dianalisis dan variabel pengelompokan.
-   **Tab Test Types**: Untuk memilih jenis uji nonparametrik (Mann-Whitney U, Kolmogorov-Smirnov Z).

## 2. Komponen Antarmuka & Fungsionalitas

### a. Tab Variables

Halaman utama untuk mendefinisikan variabel analisis.
-   **Daftar Variabel (Available Variables)**: Menampilkan semua variabel yang tersedia.
-   **Test Variable**: Tempat untuk meletakkan variabel yang akan dianalisis.
-   **Grouping Variable**: Tempat untuk meletakkan variabel yang akan digunakan untuk mengelompokkan data.
-   **Interaksi**: Pengguna dapat memindahkan variabel menggunakan *drag-and-drop* atau dengan tombol panah.

### b. Tab Test Types

Tab ini memungkinkan pemilihan jenis uji nonparametrik.
-   **Test Types**:
    -   `Mann-Whitney U`: Uji untuk membandingkan median antara dua kelompok independen.
    -   `Kolmogorov-Smirnov Z`: Uji untuk membandingkan distribusi antara dua kelompok independen.
-   **Group Values**: Menentukan nilai yang akan digunakan untuk mendefinisikan kelompok 1 dan 2.

### c. Tombol Aksi

-   **OK**: Menjalankan analisis dan menampilkan hasilnya di jendela output.
-   **Cancel**: Menutup dialog tanpa menyimpan perubahan atau menjalankan analisis.
-   **Reset**: Mengembalikan semua pilihan ke kondisi awal.
-   **Help**: Memulai tur interaktif yang memandu pengguna melalui setiap fungsi.

## 3. Alur Kerja Analisis

1.  Pengguna memilih variabel test dan variabel pengelompokan dari daftar "Available".
2.  Pengguna memilih jenis uji nonparametrik di tab "Test Types".
3.  Pengguna menekan tombol "OK".
4.  `useTwoIndependentSamplesAnalysis` hook dipicu, mengirimkan konfigurasi dan data ke Web Worker untuk diproses di latar belakang.
5.  Worker menghitung frekuensi, rank, dan statistik uji nonparametrik.
6.  Setelah selesai, `formatters` mengubah hasil mentah menjadi tabel yang terstruktur (Frequencies, Ranks, dan Test Statistics).
7.  Hasil akhir ditambahkan ke `ResultStore` dan ditampilkan kepada pengguna.

## 4. Detail Teknis

-   **Arsitektur**: Menggunakan arsitektur modal terpusat, membuatnya dapat dirender di dalam `dialog` atau `sidebar`.
-   **State Management**: Menggunakan `useState` untuk state lokal dan `useVariableStore` / `useResultStore` (Zustand) untuk state global.
-   **Analisis Latar Belakang**: Operasi analisis yang intensif dijalankan pada Web Worker (`/workers/NonparametricTests/manager.js`) untuk menjaga responsivitas antarmuka.

## 5. Rencana Pengembangan (Future Enhancements)

-   **Menambahkan Exact Test**: Implementasi exact test untuk analisis two independent samples yang lebih akurat.
-   **Menambahkan Metode Missing Value**: Penanganan nilai yang hilang dengan berbagai metode imputation.
-   **Menambahkan Test Type Moses Extreme Reactions**: Implementasi uji Moses untuk extreme reactions.
-   **Menambahkan Test Type Wald-Wolfowitz Runs**: Implementasi uji Wald-Wolfowitz runs untuk analisis runs.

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
   - Manages variable selection for test and grouping variables
   - Supports drag-and-drop and double-click interactions

3. **Test Types Tab**:
   - Controls nonparametric test type selection
   - Manages group value configuration

## Usage

The Two Independent Samples component is designed to work with the central modal registry:

```tsx
// Register in ModalRegistry
import TwoIndependentSamples from '@/components/Modals/Analyze/NonparametricTests/LegacyDialogs/TwoIndependentSamples';

ModalRegistry.register('two-independent-samples', TwoIndependentSamples);

// Use in application
openModal('two-independent-samples', { 
  onClose: () => console.log('Modal closed'), 
  containerType: 'dialog' 
});
```

## Types

All component props are properly typed through interfaces in `types.ts`:

- `BaseModalProps`: Base props for modal components
- `VariableHighlight`: Type for tracking highlighted variables
- `TestTypeType`: Type for test type configuration
- Component-specific props interfaces:
  - `VariablesTabProps`
  - `TestTypesTabProps`
- `TwoIndependentSamplesAnalysisParams`: Parameters passed to analysis functions
