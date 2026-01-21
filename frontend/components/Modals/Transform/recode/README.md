# Recode Module

## Deskripsi

Modal Recode adalah fitur untuk mengubah nilai-nilai dalam variabel berdasarkan aturan yang ditentukan pengguna. Module ini mendukung dua mode: Recode Same Variables (mengubah variabel yang sama) dan Recode Different Variables (membuat variabel baru dari hasil recode).

## Fungsi Utama

- **Recode Same Variables**: Mengubah nilai dalam variabel yang sudah ada
- **Recode Different Variables**: Membuat variabel baru berdasarkan hasil recode
- **Flexible Value Mapping**: Mendukung berbagai tipe mapping (value, range, missing values)
- **Batch Processing**: Dapat memproses multiple variabel sekaligus
- **Rule Management**: Interface untuk mengelola aturan recode yang kompleks

## Struktur File

recode/
├── index.tsx # Export utama module
├── Types.ts # Type definitions
├── RecodeSameVariables/
│ └── index.tsx # Modal untuk recode same variables
├── RecodeDifferentVariables/
│ ├── index.tsx # Modal untuk recode different variables
│ ├── VariableMappingEditor.tsx # Editor untuk mapping variabel
│ └── OutputOptions.tsx # Konfigurasi output
├── components/
│ ├── RecodeVariablesTab.tsx # Tab untuk pemilihan variabel
│ └── OldNewValuesSetup.tsx # Setup mapping nilai lama ke baru
└── tests / # Unit tests
├── RecodeAdditional.test.tsx
├── RecodeCommon.simple.test.tsx
├── RecodeDifferentVariables.simple.test.tsx
├── RecodeDifferentVariables.test.tsx
├── RecodeSameVariables.simple.test.tsx
└── RecodeSameVariables.test.tsx

## Dependensi

### Internal Dependencies

- `@/stores/useVariableStore` - Manajemen state variabel
- `@/stores/useDataStore` - Manajemen state data
- `@/stores/useResultStore` - Manajemen state hasil
- `@/types/Variable` - Type definitions untuk variabel
- `@/types/modalTypes` - Type definitions untuk modal
- `@/components/ui/*` - Komponen UI
- `@/components/Common/VariableListManager` - Manajemen daftar variabel

### External Dependencies

- `React` - Framework utama
- `lucide-react` - Icon library
- `sonner` - Toast notifications

## Cara Penggunaan

### Recode Same Variables

```typescript
import { RecodeSameVariablesModal } from "./recode";

<RecodeSameVariablesModal
  onClose={() => setShowModal(false)}
  containerType="dialog"
/>;
```

### Recode Different Variables

```typescript
import { RecodeDifferentVariablesModal } from "./recode";

<RecodeDifferentVariablesModal
  onClose={() => setShowModal(false)}
  containerType="dialog"
/>;
```

### Workflow Pengguna

1. **Pilih Mode**: Same Variables atau Different Variables
2. **Pilih Variabel**: Drag & drop variabel yang akan di-recode
3. **Setup Rules**: Buat aturan mapping nilai lama ke nilai baru
4. **Configure Output**: (Untuk Different Variables) Tentukan nama dan label variabel baru
5. **Preview**: Lihat preview hasil recode
6. **Apply**: Terapkan recode ke dataset

## Type Definitions

### RecodeRule

```typescript
interface RecodeRule {
  id: string;
  oldValueType:
    | "value"
    | "systemMissing"
    | "systemOrUserMissing"
    | "range"
    | "rangeLowest"
    | "rangeHighest"
    | "else";
  oldValue: string | number | [number | null, number | null] | null;
  oldValueDisplay: string;
  newValueType: "value" | "systemMissing";
  newValue: string | number | null;
  newValueDisplay: string;
}
```

### RecodeMapping

```typescript
interface RecodeMapping {
  sourceVariable: Variable;
  targetName: string;
  targetLabel: string;
}
```

## Pengembangan

### Menambah Tipe Recode Baru

1. Tambahkan enum baru di `Types.ts`:

```typescript
export enum RecodeMode {
  SAME_VARIABLES = "recodeSameVariables",
  DIFFERENT_VARIABLES = "recodeDifferentVariables",
  NEW_MODE = "newRecodeMode", // Tambahan baru
}
```

2. Buat komponen modal baru:

```typescript
export const NewRecodeModal: FC<Props> = ({ onClose }) => {
  // Implementasi modal baru
};
```

3. Export di `index.tsx`:

```typescript
export { default as NewRecodeModal } from "./NewMode/index";
```

### Menambah Rule Type Baru

Edit interface `RecodeRule` di `Types.ts`:

```typescript
oldValueType: "value" | "systemMissing" | "newRuleType";
```

### Testing

```bash
# Menjalankan semua tests
npm test recode

# Menjalankan specific test
npm test RecodeSameVariables.test.tsx
```

### Best Practices

- Validasi input sebelum apply recode
- Backup data sebelum melakukan transformasi
- Provide clear feedback untuk setiap operasi
- Handle edge cases untuk missing values
- Maintain consistency antara Same dan Different Variables mode
