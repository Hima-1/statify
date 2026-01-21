import React from "react";
import { Zap, BookOpen, TrendingUp, Target } from "lucide-react";
import StandardizedGuideLayout from "../shared/StandardizedGuideLayout";

const GoodnessOfFit: React.FC = () => {
  const QuickStartGuide = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          Kapan Menggunakan Chi-Square Goodness of Fit Test?
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200">
          <li>• Menguji apakah data mengikuti distribusi tertentu</li>
          <li>• Membandingkan frekuensi observasi dengan frekuensi harapan</li>
          <li>• Data kategorikal atau diskrit</li>
          <li>• Menguji asumsi distribusi teoritis</li>
          <li>• Quality control dan penelitian sosial</li>
        </ul>
      </div>

      <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-3">
          Langkah-Langkah Penggunaan
        </h3>
        <ol className="space-y-2 text-green-800 dark:text-green-200">
          <li>1. Pilih variabel kategorikal (nominal)</li>
          <li>2. Pilih expected range (all categories equal atau specified range)</li>
          <li>3. Jika specified range, tentukan lower dan upper value</li>
          <li>4. Klik "OK" untuk menjalankan analisis</li>
        </ol>
      </div>

      <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-yellow-900 dark:text-yellow-100 mb-3">
          Interpretasi Hasil
        </h3>
        <ul className="space-y-2 text-yellow-800 dark:text-yellow-200">
          <li>• <strong>Chi-Square Value:</strong> Nilai statistik chi-square</li>
          <li>• <strong>Degrees of Freedom:</strong> Derajat kebebasan</li>
          <li>• <strong>P-Value:</strong> Probabilitas hasil terjadi secara kebetulan</li>
          <li>• <strong>Expected Frequencies:</strong> Frekuensi yang diharapkan</li>
          <li>• <strong>Residuals:</strong> Selisih observasi - harapan</li>
        </ul>
      </div>
    </div>
  );

  const BasicGuideTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Konsep Dasar</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Chi-Square Goodness of Fit test adalah uji non-parametrik untuk menguji apakah 
          data observasi mengikuti distribusi teoritis tertentu. Test ini membandingkan 
          frekuensi observasi dengan frekuensi yang diharapkan berdasarkan hipotesis nol.
        </p>
        
        <h4 className="text-lg font-semibold mb-3">Asumsi:</h4>
        <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
          <li>Data kategorikal atau diskrit</li>
          <li>Observasi independen</li>
          <li>Frekuensi harapan ≥ 5 untuk setiap kategori</li>
          <li>Sampel acak dari populasi</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Prosedur Perhitungan</h3>
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Langkah 1: Menentukan Frekuensi Harapan</h4>
          <p className="text-gray-700 dark:text-gray-300 mb-3">
            Tentukan frekuensi yang diharapkan berdasarkan hipotesis nol:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-4">
            <li><strong>All Categories Equal:</strong> E = N / k</li>
            <li><strong>Specified Range:</strong> E = N × p_i</li>
          </ul>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Dimana: N = total observasi, k = jumlah kategori, p_i = proporsi harapan kategori i
          </p>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 2: Menghitung Chi-Square Statistic</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              χ² = Σ[(O - E)² / E]
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Dimana: O = frekuensi observasi, E = frekuensi harapan
          </p>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 3: Menghitung Degrees of Freedom</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              df = k - 1 (untuk all categories equal)<br/>
              df = upper - lower (untuk specified range)
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const AdvancedTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Residual Analysis</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Residual membantu mengidentifikasi kategori mana yang berkontribusi paling besar 
          terhadap perbedaan signifikan.
        </p>
        
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Formula Residual:</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              Residual = O - E<br/>
              Standardized Residual = (O - E) / √E
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Standardized residual &gt; 2 atau &lt; -2 menunjukkan kontribusi signifikan
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Expected Range Options</h3>
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">All Categories Equal:</h4>
          <ul className="space-y-2 text-blue-800 dark:text-blue-200">
            <li>• Setiap kategori memiliki probabilitas yang sama</li>
            <li>• Frekuensi harapan = N / k</li>
            <li>• df = k - 1</li>
            <li>• Cocok untuk menguji distribusi uniform</li>
          </ul>
        </div>
        
        <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg mt-4">
          <h4 className="font-semibold mb-3">Specified Range:</h4>
          <ul className="space-y-2 text-green-800 dark:text-green-200">
            <li>• Menentukan range nilai yang spesifik</li>
            <li>• Frekuensi harapan berdasarkan distribusi teoritis</li>
            <li>• df = upper - lower</li>
            <li>• Cocok untuk menguji distribusi tertentu</li>
          </ul>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Effect Size</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Effect size untuk chi-square goodness of fit dapat dihitung menggunakan Cramer's V:
        </p>
        <div className="bg-white dark:bg-gray-700 p-3 rounded border">
          <p className="text-sm font-mono">
            Cramer's V = √(χ² / (N × (k - 1)))
          </p>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
          Interpretasi: V &lt; 0.1 (kecil), 0.1 ≤ V &lt; 0.3 (sedang), V ≥ 0.3 (besar)
        </p>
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
          <li>• Pastikan frekuensi harapan ≥ 5 untuk setiap kategori</li>
          <li>• Gunakan Fisher's Exact Test untuk sampel kecil</li>
          <li>• Perhatikan standardized residuals untuk interpretasi detail</li>
          <li>• Pilih expected range yang sesuai dengan hipotesis</li>
        </ul>
      </div>

      <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-red-900 dark:text-red-100 mb-3">
          Hal yang Perlu Diperhatikan
        </h3>
        <ul className="space-y-2 text-red-800 dark:text-red-200">
          <li>• Tidak menguji arah perbedaan</li>
          <li>• Sensitif terhadap ukuran sampel</li>
          <li>• Perlu frekuensi harapan yang cukup</li>
          <li>• Tidak memberikan informasi tentang kekuatan hubungan</li>
        </ul>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          Aplikasi Praktis
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200">
          <li>• <strong>Quality Control:</strong> Menguji distribusi cacat produk</li>
          <li>• <strong>Genetics:</strong> Menguji rasio Mendel</li>
          <li>• <strong>Marketing:</strong> Menguji preferensi konsumen</li>
          <li>• <strong>Psychology:</strong> Menguji distribusi respons</li>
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
      title="Chi-Square Goodness of Fit Test"
      description="Uji non-parametrik untuk menguji kesesuaian data dengan distribusi teoritis"
      tabs={tabs}
      defaultTab="quick-start"
    />
  );
};

export default GoodnessOfFit;
