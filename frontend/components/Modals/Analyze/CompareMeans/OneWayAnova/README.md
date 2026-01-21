# Fitur Analisis: One Way ANOVA

Dokumen ini memberikan panduan lengkap mengenai fungsionalitas, komponen, dan detail teknis dari fitur "One Way ANOVA".

## 1. Gambaran Umum

Fitur "One Way ANOVA" digunakan untuk membandingkan rata-rata antara tiga atau lebih kelompok yang independen. Analisis ini sangat penting untuk menguji hipotesis tentang perbedaan rata-rata antara beberapa populasi.

Fitur ini menyediakan antarmuka berbasis tab yang intuitif:
-   **Tab Variables**: Untuk memilih variabel dependen dan variabel faktor.
-   **Tab Post Hoc**: Untuk mengkonfigurasi uji post-hoc seperti Tukey dan Duncan.

## 2. Komponen Antarmuka & Fungsionalitas

### a. Tab Variables

Halaman utama untuk mendefinisikan variabel analisis.
-   **Daftar Variabel (Available Variables)**: Menampilkan semua variabel yang tersedia.
-   **Dependent Variable**: Tempat untuk meletakkan variabel yang akan dianalisis (variabel dependen).
-   **Factor Variable**: Tempat untuk meletakkan variabel yang akan digunakan untuk mengelompokkan data.
-   **Interaksi**: Pengguna dapat memindahkan variabel menggunakan *drag-and-drop* atau dengan tombol panah.

### b. Tab Post Hoc

Tab ini memungkinkan konfigurasi uji post-hoc.
-   **Post Hoc Tests**:
    -   `Tukey`: Uji Tukey HSD untuk perbandingan berpasangan.
    -   `Duncan`: Uji Duncan untuk perbandingan berpasangan.
-   **Significance Level**: Mengatur tingkat signifikansi untuk uji post-hoc.

### c. Tombol Aksi

-   **OK**: Menjalankan analisis dan menampilkan hasilnya di jendela output.
-   **Cancel**: Menutup dialog tanpa menyimpan perubahan atau menjalankan analisis.
-   **Reset**: Mengembalikan semua pilihan ke kondisi awal.
-   **Help**: Memulai tur interaktif yang memandu pengguna melalui setiap fungsi.

## 3. Alur Kerja Analisis

1.  Pengguna memilih variabel dependen dan variabel faktor dari daftar "Available".
2.  Pengguna mengkonfigurasi uji post-hoc di tab "Post Hoc".
3.  Pengguna menekan tombol "OK".
4.  `useOneWayAnovaAnalysis` hook dipicu, mengirimkan konfigurasi dan data ke Web Worker untuk diproses di latar belakang.
5.  Worker menghitung statistik deskriptif, uji homogenitas varian, ANOVA, dan uji post-hoc.
6.  Setelah selesai, `formatters` mengubah hasil mentah menjadi tabel yang terstruktur (Descriptives, Test of Homogeneity of Variances, ANOVA, dan Post Hoc Tests).
7.  Hasil akhir ditambahkan ke `ResultStore` dan ditampilkan kepada pengguna.

## 4. Detail Teknis

-   **Arsitektur**: Menggunakan arsitektur modal terpusat, membuatnya dapat dirender di dalam `dialog` atau `sidebar`.
-   **State Management**: Menggunakan `useState` untuk state lokal dan `useVariableStore` / `useResultStore` (Zustand) untuk state global.
-   **Analisis Latar Belakang**: Operasi analisis yang intensif dijalankan pada Web Worker (`/workers/CompareMeans/manager.js`) untuk menjaga responsivitas antarmuka.

## 5. Rencana Pengembangan (Future Enhancements)

-   **Estimate Effect Size**: Mengaktifkan perhitungan ukuran efek (Cohen's d) untuk analisis yang lebih komprehensif.
-   **Fitur Alpha**: Implementasi fitur alpha untuk pengaturan tingkat signifikansi yang fleksibel.
-   **Missing Values Treatment**: Penanganan nilai yang hilang dengan opsi listwise deletion, pairwise deletion, dan imputation methods.
-   **Bootstrap**: Implementasi metode bootstrap untuk estimasi interval kepercayaan dan p-value yang lebih robust.
-   **Contrast**: Menambahkan fitur contrast untuk perbandingan khusus antar kelompok.
-   **Post Hoc Tests Lainnya**: Menambahkan uji post-hoc tambahan seperti Scheffe, Bonferroni, dan Sidak.
-   **Statistical Tests Lainnya**: Mengintegrasikan uji statistik tambahan seperti Welch's ANOVA dan Brown-Forsythe test.
-   **Means Plot**: Menambahkan visualisasi plot means untuk membandingkan rata-rata antar kelompok secara grafis.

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
   - Manages variable selection for dependent and factor variables
   - Supports drag-and-drop and double-click interactions

3. **Post Hoc Tab**:
   - Controls post-hoc test configuration
   - Manages significance level settings

## Usage

The One Way ANOVA component is designed to work with the central modal registry:

```tsx
// Register in ModalRegistry
import OneWayAnova from '@/components/Modals/Analyze/CompareMeans/OneWayAnova';

ModalRegistry.register('one-way-anova', OneWayAnova);

// Use in application
openModal('one-way-anova', { 
  onClose: () => console.log('Modal closed'), 
  containerType: 'dialog' 
});
```

## Types

All component props are properly typed through interfaces in `types.ts`:

- `BaseModalProps`: Base props for modal components
- `VariableHighlight`: Type for tracking highlighted variables
- `PostHocTestType`: Type for post-hoc test configuration
- Component-specific props interfaces:
  - `VariablesTabProps`
  - `PostHocTabProps`
- `OneWayAnovaAnalysisParams`: Parameters passed to analysis functions
