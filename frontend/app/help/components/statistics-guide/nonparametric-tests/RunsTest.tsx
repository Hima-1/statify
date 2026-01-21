import React from "react";
import { Zap, BookOpen, TrendingUp, Target } from "lucide-react";
import StandardizedGuideLayout from "../shared/StandardizedGuideLayout";

const RunsTest: React.FC = () => {
  const QuickStartGuide = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          Kapan Menggunakan Runs Test?
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200">
          <li>• Menguji randomness dalam urutan data</li>
          <li>• Mendeteksi pola atau tren dalam data</li>
          <li>• Menguji independensi observasi</li>
          <li>• Data berskala nominal atau ordinal</li>
          <li>• Alternatif untuk uji randomness</li>
        </ul>
      </div>

      <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-3">
          Langkah-Langkah Penggunaan
        </h3>
        <ol className="space-y-2 text-green-800 dark:text-green-200">
          <li>1. Pilih variabel yang akan diuji (skala)</li>
          <li>2. Pilih cut point (median, mean, mode, atau custom)</li>
          <li>3. Klik "OK" untuk menjalankan analisis</li>
          <li>4. Interpretasi hasil berdasarkan Z-score dan p-value</li>
        </ol>
      </div>

      <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-yellow-900 dark:text-yellow-100 mb-3">
          Interpretasi Hasil
        </h3>
        <ul className="space-y-2 text-yellow-800 dark:text-yellow-200">
          <li>• <strong>Test Value:</strong> Nilai cut point yang digunakan</li>
          <li>• <strong>Cases Below/Above:</strong> Jumlah data di bawah/di atas cut point</li>
          <li>• <strong>Runs:</strong> Jumlah runs yang teramati</li>
          <li>• <strong>Z Score:</strong> Nilai Z untuk pengujian signifikansi</li>
          <li>• <strong>P-Value:</strong> Probabilitas hasil terjadi secara kebetulan</li>
        </ul>
      </div>
    </div>
  );

  const BasicGuideTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Konsep Dasar</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Runs Test adalah uji non-parametrik untuk menguji randomness dalam urutan data. 
          Test ini menghitung jumlah "runs" (urutan nilai yang sama) dan membandingkannya 
          dengan jumlah runs yang diharapkan jika data benar-benar random.
        </p>
        
        <h4 className="text-lg font-semibold mb-3">Asumsi:</h4>
        <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
          <li>Data berskala nominal, ordinal, interval, atau rasio</li>
          <li>Observasi independen</li>
          <li>Distribusi data tidak perlu normal</li>
          <li>Cut point dapat dipilih secara fleksibel</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Prosedur Perhitungan</h3>
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Langkah 1: Menentukan Cut Point</h4>
          <p className="text-gray-700 dark:text-gray-300 mb-3">
            Pilih nilai cut point berdasarkan:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-4">
            <li><strong>Median:</strong> Nilai tengah dari data</li>
            <li><strong>Mean:</strong> Rata-rata aritmatika</li>
            <li><strong>Mode:</strong> Nilai yang paling sering muncul</li>
            <li><strong>Custom:</strong> Nilai yang ditentukan sendiri</li>
          </ul>
          
          <h4 className="font-semibold mb-3">Langkah 2: Menghitung Runs</h4>
          <p className="text-gray-700 dark:text-gray-300 mb-3">
            Klasifikasikan setiap nilai sebagai "above" atau "below" cut point, 
            kemudian hitung jumlah runs (urutan nilai yang sama).
          </p>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 3: Menghitung Statistik</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              μᵣ = 1 + (2 × n₁ × n₂) / N<br/>
              σᵣ = √[(2 × n₁ × n₂ × (2 × n₁ × n₂ - N)) / (N² × (N - 1))]<br/>
              Z = (R - μᵣ) / σᵣ
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Dimana: n₁ = cases below, n₂ = cases above, N = total cases, R = observed runs
          </p>
        </div>
      </div>
    </div>
  );

  const AdvancedTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Koreksi Kontinuitas</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Untuk meningkatkan akurasi pendekatan normal, koreksi kontinuitas diterapkan:
        </p>
        
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Formula Koreksi:</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              Jika R &lt; μᵣ: R_corrected = R + 0.5<br/>
              Jika R &gt; μᵣ: R_corrected = R - 0.5<br/>
              Z = (R_corrected - μᵣ) / σᵣ
            </p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Interpretasi Z-Score</h3>
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Z-Score Negatif:</h4>
          <ul className="space-y-2 text-blue-800 dark:text-blue-200">
            <li>• Jumlah runs lebih sedikit dari yang diharapkan</li>
            <li>• Menunjukkan adanya clustering atau tren</li>
            <li>• Data tidak random</li>
          </ul>
        </div>
        
        <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg mt-4">
          <h4 className="font-semibold mb-3">Z-Score Positif:</h4>
          <ul className="space-y-2 text-green-800 dark:text-green-200">
            <li>• Jumlah runs lebih banyak dari yang diharapkan</li>
            <li>• Menunjukkan adanya alternasi atau osilasi</li>
            <li>• Data tidak random</li>
          </ul>
        </div>
        
        <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg mt-4">
          <h4 className="font-semibold mb-3">Z-Score Mendekati 0:</h4>
          <ul className="space-y-2 text-yellow-800 dark:text-yellow-200">
            <li>• Jumlah runs sesuai dengan yang diharapkan</li>
            <li>• Menunjukkan data random</li>
            <li>• Tidak ada pola yang signifikan</li>
          </ul>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Pemilihan Cut Point</h3>
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Strategi Pemilihan:</h4>
          <ul className="space-y-2 text-gray-700 dark:text-gray-300">
            <li>• <strong>Median:</strong> Paling robust terhadap outlier</li>
            <li>• <strong>Mean:</strong> Sensitif terhadap outlier</li>
            <li>• <strong>Mode:</strong> Berguna untuk data diskrit</li>
            <li>• <strong>Custom:</strong> Berdasarkan teori atau konteks</li>
          </ul>
        </div>
      </div>
    </div>
  );

  const TipsTab = () => (
    <div className="space-y-6">
      <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-yellow-900 dark:text-yellow-100 mb-3">
          Tips Penggunaan
        </h3>
        <ul className="space-y-2 text-yellow-800 dark:text-yellow-200">
          <li>• Gunakan untuk menguji randomness dalam time series</li>
          <li>• Pilih cut point yang relevan dengan konteks penelitian</li>
          <li>• Perhatikan ukuran sampel (minimal 10 observasi)</li>
          <li>• Interpretasikan berdasarkan arah Z-score</li>
        </ul>
      </div>

      <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-red-900 dark:text-red-100 mb-3">
          Hal yang Perlu Diperhatikan
        </h3>
        <ul className="space-y-2 text-red-800 dark:text-red-200">
          <li>• Tidak menguji normalitas distribusi</li>
          <li>• Sensitif terhadap urutan data</li>
          <li>• Tidak memberikan informasi tentang jenis pola</li>
          <li>• Perlu interpretasi yang hati-hati</li>
        </ul>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          Aplikasi Praktis
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200">
          <li>• <strong>Quality Control:</strong> Menguji randomness dalam produksi</li>
          <li>• <strong>Financial Data:</strong> Menguji efisiensi pasar</li>
          <li>• <strong>Biological Data:</strong> Menguji pola dalam urutan genetik</li>
          <li>• <strong>Survey Data:</strong> Menguji bias dalam pengumpulan data</li>
        </ul>
      </div>
    </div>
  );

  const tabs = [
    {
      id: 'quick-start',
      label: 'Quick Start',
      icon: Zap,
      component: QuickStartGuide
    },
    {
      id: 'basic',
      label: 'Panduan Dasar',
      icon: BookOpen,
      component: BasicGuideTab
    },
    {
      id: 'advanced',
      label: 'Analisis Lanjutan',
      icon: TrendingUp,
      component: AdvancedTab
    },
    {
      id: 'tips',
      label: 'Tips & Trik',
      icon: Target,
      component: TipsTab
    }
  ];

  return (
    <StandardizedGuideLayout
      title="Runs Test"
      description="Uji non-parametrik untuk menguji randomness dalam urutan data"
      tabs={tabs}
      defaultTab="quick-start"
    />
  );
};

export default RunsTest;
