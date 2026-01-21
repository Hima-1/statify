# ComputeVariable Module

## Deskripsi

Modal ComputeVariable adalah fitur untuk membuat variabel baru berdasarkan perhitungan matematis dari variabel yang sudah ada. Modal ini menyediakan interface yang user-friendly dengan kalkulator built-in, daftar fungsi matematika, dan daftar variabel yang tersedia.

## Fungsi Utama

- **Pembuatan Variabel Baru**: Membuat variabel baru dengan nama dan label yang dapat dikustomisasi
- **Kalkulator Interaktif**: Interface kalkulator dengan tombol untuk operasi matematika dasar
- **Fungsi Matematika**: Akses ke berbagai fungsi matematika yang dikelompokkan berdasarkan kategori
- **Validasi Input**: Validasi nama variabel untuk menghindari konflik dengan fungsi yang sudah ada
- **Preview Hasil**: Menampilkan preview hasil perhitungan sebelum diterapkan

## Struktur File

ComputeVariable/
├── ComputeVariableModal.tsx # Komponen utama modal
├── Calculator.tsx # Komponen kalkulator interaktif
├── FunctionsList.tsx # Daftar fungsi matematika yang tersedia
├── VariablesList.tsx # Daftar variabel yang dapat digunakan
├── reservedFunctionNames.ts # Definisi fungsi matematika dan validasi
├── ComputeVariablesTab.tsx # Tab untuk konfigurasi variabel
└── tests / # Unit tests
├── ComputeVariable.test.tsx
└── ComputeVariable.unit.test.tsx

## Dependensi

### Internal Dependencies

- `@/stores/useVariableStore` - Manajemen state variabel
- `@/stores/useDataStore` - Manajemen state data
- `@/stores/useResultStore` - Manajemen state hasil
- `@/types/Variable` - Type definitions untuk variabel
- `@/components/ui/*` - Komponen UI (Button, Dialog, Input, Select, dll.)

### External Dependencies

- `React` - Framework utama
- `lucide-react` - Icon library

### Data Dependencies

- `public/data/functionGroups.json` - Definisi grup fungsi matematika
- `public/workers/ComputeVariable/reservedFunctions.js` - Web worker untuk perhitungan

## Cara Penggunaan

### Basic Usage

```typescript
import ComputeVariableModal from "./ComputeVariable/ComputeVariableModal";

// Dalam komponen React
<ComputeVariableModal
  onClose={() => setShowModal(false)}
  containerType="dialog" // atau "sidebar"
/>;
```

### Workflow Pengguna

1. **Buka Modal**: Pengguna membuka modal ComputeVariable
2. **Input Nama**: Masukkan nama untuk variabel baru
3. **Pilih Tipe**: Pilih tipe data (Numeric/String)
4. **Buat Formula**: Gunakan kalkulator, fungsi, dan variabel untuk membuat formula
5. **Validasi**: Sistem memvalidasi formula dan nama variabel
6. **Preview**: Lihat preview hasil perhitungan
7. **Apply**: Terapkan perhitungan ke dataset

## Pengembangan

### Menambah Fungsi Matematika Baru

1. Edit `public/data/functionGroups.json`:

```json
{
  "Arithmetic": {
    "newFunction": "newFunction(param1, param2)"
  }
}
```

2. Edit `public/workers/ComputeVariable/reservedFunctions.js`:

```javascript
const FUNCTION_GROUPS = {
  Arithmetic: {
    newFunction: "newFunction(param1, param2)",
  },
};
```

3. Implementasikan logika fungsi di web worker

### Menambah Validasi Baru

Edit `reservedFunctionNames.ts` untuk menambah validasi khusus:

```typescript
export const customValidation = (name: string): boolean => {
  // Implementasi validasi custom
  return true;
};
```

### Testing

```bash
# Menjalankan unit tests
npm test ComputeVariable

# Menjalankan specific test
npm test ComputeVariable.test.tsx
```

### Best Practices

- Selalu validasi input sebelum mengirim ke web worker
- Gunakan error handling yang proper untuk operasi async
- Maintain sinkronisasi antara JSON config dan web worker
- Test formula dengan berbagai edge cases
