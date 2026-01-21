# ChartBuilder Modal

This document provides an overview of the ChartBuilder modal component, its functionality, mechanism, and guidelines for future development.

## Component Overview

The `ChartBuilder` modal is a user interface component that allows users to create various types of charts and graphs from their data. It provides a step-by-step process for selecting a chart type, choosing variables, and customizing the chart's appearance.

## Functionality

The primary functions of the `ChartBuilder` modal are:

- **Chart Type Selection**: Allows users to choose from a variety of chart types, such as bar charts, line charts, scatter plots, and more.
- **Variable Selection**: Enables users to select the variables from their dataset to be plotted on the chart.
- **Chart Customization**: Provides options to customize the chart's title, colors, labels, and other visual elements.
- **Live Preview**: Displays a real-time preview of the chart as the user makes changes.
- **Chart Generation**: Generates the final chart, which can then be displayed or exported.

## Mechanism

The `ChartBuilder` modal is composed of several sub-components that work together to provide its functionality:

- **`ChartBuilderModal.tsx`**: The main component that orchestrates the entire chart building process. It manages the state of the chart and coordinates the interactions between the other sub-components.
- **`ChartSelection.tsx`**: A component that displays the available chart types and allows the user to select one.
- **`VariableSelection.tsx`**: A component that lists the available variables and allows the user to assign them to different roles in the chart (e.g., X-axis, Y-axis).
- **`CustomizationPanel.tsx`**: A component that provides a set of controls for customizing the chart's appearance.
- **`ChartPreview.tsx`**: A component that renders a preview of the chart based on the current selections and customizations.

The modal follows a state management pattern where the main `ChartBuilderModal` component holds the state for the selected chart type, variables, and customization options. This state is passed down to the sub-components, which then render the appropriate UI and handle user interactions. When the user makes a change, the sub-component notifies the main component, which updates the state and re-renders the necessary parts of the UI.

## Development Guide

To extend the `ChartBuilder` modal with new features or chart types, follow these steps:

1.  **Add a New Chart Type**:
    - Create a new utility file in the `ChartUtilities/chartTypes` directory for the new chart type (e.g., `newChartUtils.ts`). This file should contain the logic for creating the chart, such as setting up the scales, axes, and data points.
    - Add the new chart type to the `CHART_TYPES` configuration in `ChartConfigOptions.ts`.
    - Update the `ChartSelection` component to include the new chart type in the list of options.
2.  **Add a New Customization Option**:
    - Add the new option to the `CustomizationPanel` component, including the necessary UI controls (e.g., a color picker, a text input).
    - Update the state in the `ChartBuilderModal` component to include the new option.
    - Pass the new option down to the `ChartPreview` component and use it to customize the chart.
3.  **Add a New Variable Role**:
    - Update the `VariableSelection` component to include a new drop zone for the new variable role.
    - Update the state in the `ChartBuilderModal` component to include the new variable.
    - Pass the new variable down to the `ChartPreview` component and use it to plot the data.

When making changes, ensure that you follow the existing coding style and conventions. Also, be sure to add unit tests for any new functionality to maintain code quality.

## Deskripsi

`ChartBuilderModal` adalah komponen modal interaktif yang memungkinkan pengguna untuk membuat berbagai jenis grafik secara dinamis. Komponen ini menyediakan antarmuka yang ramah pengguna untuk memilih jenis grafik, variabel dari dataset, dan menyesuaikan berbagai aspek visual dari grafik.

## Fungsionalitas

- **Pemilihan Jenis Grafik**: Pengguna dapat memilih dari berbagai jenis grafik yang tersedia (misalnya, diagram batang, garis, lingkaran, dll.).
- **Pemilihan Variabel**: Pengguna dapat memilih variabel dari dataset yang akan divisualisasikan pada grafik.
- **Kustomisasi Grafik**: Pengguna dapat menyesuaikan properti grafik seperti judul, label sumbu, warna, dan legenda.
- **Pratinjau Langsung**: Komponen ini menyediakan pratinjau langsung dari grafik saat pengguna melakukan perubahan pada konfigurasi.
- **Konfigurasi Berbasis Langkah**: Proses pembuatan grafik dibagi menjadi beberapa langkah terpandu untuk memudahkan pengguna.

## Mekanisme

`ChartBuilderModal` diimplementasikan sebagai komponen modal yang terdiri dari beberapa sub-komponen yang bekerja sama:

- **`ChartSelection`**: Bertanggung jawab untuk menampilkan opsi jenis grafik yang tersedia dan menangani pemilihan pengguna.
- **`VariableSelection`**: Memungkinkan pengguna untuk memilih variabel yang relevan untuk jenis grafik yang dipilih.
- **`CustomizationPanel`**: Menyediakan berbagai kontrol antarmuka (seperti input teks, pemilih warna, dll.) untuk kustomisasi grafik.
- **`ChartPreview`**: Merender pratinjau grafik menggunakan pustaka visualisasi data (seperti D3.js atau Chart.js) berdasarkan konfigurasi saat ini.

Status konfigurasi grafik (seperti jenis grafik, variabel yang dipilih, dan opsi kustomisasi) dikelola dalam `ChartBuilderModal` dan dioperasikan ke sub-komponen yang relevan.

## Panduan Pengembangan

Untuk memperluas atau memodifikasi fungsionalitas `ChartBuilderModal`, ikuti panduan berikut:

- **Menambahkan Jenis Grafik Baru**:

  1.  Buat utilitas grafik baru di dalam direktori `ChartUtilities/chartTypes`.
  2.  Tambahkan opsi baru di `ChartSelection` untuk jenis grafik baru.
  3.  Perbarui logika di `ChartBuilderModal` untuk menangani jenis grafik baru dan meneruskan data dan konfigurasi yang sesuai ke `ChartPreview`.

- **Menambahkan Opsi Kustomisasi Baru**:

  1.  Tambahkan elemen antarmuka baru di `CustomizationPanel` untuk opsi kustomisasi baru.
  2.  Perbarui status di `ChartBuilderModal` untuk melacak nilai dari opsi baru.
  3.  Terapkan logika di `ChartPreview` untuk menerapkan kustomisasi pada grafik.

- **Mengintegrasikan dengan Sumber Data Baru**:
  - Pastikan data yang diteruskan ke `ChartBuilderModal` memiliki format yang konsisten. Jika perlu, lakukan transformasi data sebelum meneruskannya ke modal.
