import React from "react";
import { Zap, BookOpen, TrendingUp, Target } from "lucide-react";
import StandardizedGuideLayout from "../shared/StandardizedGuideLayout";

const KolmogorovSmirnov: React.FC = () => {
  const QuickStartGuide = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          Kapan Menggunakan Kolmogorov-Smirnov Test?
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200">
          <li>• Menguji apakah data berdistribusi normal</li>
          <li>• Membandingkan distribusi sampel dengan distribusi teoritis</li>
          <li>• Sampel besar (n &gt; 50)</li>
          <li>• Variabel kontinu</li>
          <li>• Asumsi untuk uji parametrik</li>
        </ul>
      </div>

      <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-3">
          Langkah-Langkah Penggunaan
        </h3>
        <ol className="space-y-2 text-green-800 dark:text-green-200">
          <li>1. Pilih variabel yang akan diuji (skala)</li>
          <li>2. Pilih distribusi teoritis yang akan dibandingkan</li>
          <li>3. Klik "OK" untuk menjalankan analisis</li>
          <li>4. Interpretasi hasil berdasarkan D-statistic dan p-value</li>
        </ol>
      </div>

      <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-yellow-900 dark:text-yellow-100 mb-3">
          Interpretasi Hasil
        </h3>
        <ul className="space-y-2 text-yellow-800 dark:text-yellow-200">
          <li>• <strong>D Statistic:</strong> Maksimum selisih antara CDF empiris dan teoritis</li>
          <li>• <strong>P-Value:</strong> Probabilitas hasil terjadi secara kebetulan</li>
          <li>• <strong>Critical Value:</strong> Nilai kritis untuk tingkat signifikansi tertentu</li>
          <li>• <strong>Decision:</strong> Tolak atau terima hipotesis nol</li>
        </ul>
      </div>
    </div>
  );

  const BasicGuideTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Konsep Dasar</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Kolmogorov-Smirnov test adalah uji non-parametrik untuk menguji apakah sampel data 
          mengikuti distribusi teoritis tertentu. Test ini membandingkan fungsi distribusi kumulatif 
          empiris (ECDF) dengan fungsi distribusi kumulatif teoritis (CDF).
        </p>
        
        <h4 className="text-lg font-semibold mb-3">Asumsi:</h4>
        <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
          <li>Data berskala interval atau rasio</li>
          <li>Observasi independen</li>
          <li>Distribusi kontinu</li>
          <li>Sampel acak dari populasi</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Prosedur Perhitungan</h3>
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Langkah 1: Menghitung ECDF</h4>
          <p className="text-gray-700 dark:text-gray-300 mb-3">
            Fungsi distribusi kumulatif empiris dihitung sebagai:
          </p>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              Fₙ(x) = (jumlah observasi ≤ x) / n
            </p>
          </div>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 2: Menghitung CDF Teoritis</h4>
          <p className="text-gray-700 dark:text-gray-300 mb-3">
            Fungsi distribusi kumulatif teoritis berdasarkan distribusi yang dihipotesiskan.
          </p>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 3: Menghitung D Statistic</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              D = max |Fₙ(x) - F(x)|
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Dimana: Fₙ(x) = ECDF, F(x) = CDF teoritis
          </p>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 4: Menghitung P-Value</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              Untuk sampel besar: p-value ≈ 2 × exp(-2nD²)
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const AdvancedTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Distribusi Teoritis</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Kolmogorov-Smirnov test dapat digunakan untuk menguji berbagai distribusi teoritis:
        </p>
        
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Distribusi Normal:</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              F(x) = Φ((x - μ) / σ)<br/>
              Dimana: Φ = CDF normal standar, μ = mean, σ = standard deviation
            </p>
          </div>
          
          <h4 className="font-semibold mb-3 mt-4">Distribusi Uniform:</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              F(x) = (x - a) / (b - a) untuk a ≤ x ≤ b
            </p>
          </div>
          
          <h4 className="font-semibold mb-3 mt-4">Distribusi Eksponensial:</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              F(x) = 1 - exp(-λx) untuk x ≥ 0
            </p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Interpretasi D Statistic</h3>
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">D Statistic Kecil (D ≈ 0):</h4>
          <ul className="space-y-2 text-blue-800 dark:text-blue-200">
            <li>• Distribusi sampel sangat mirip dengan distribusi teoritis</li>
            <li>• Hipotesis nol tidak ditolak</li>
            <li>• Data mengikuti distribusi yang dihipotesiskan</li>
          </ul>
        </div>
        
        <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg mt-4">
          <h4 className="font-semibold mb-3">D Statistic Besar (D &gt; 0):</h4>
          <ul className="space-y-2 text-green-800 dark:text-green-200">
            <li>• Distribusi sampel berbeda dari distribusi teoritis</li>
            <li>• Hipotesis nol ditolak</li>
            <li>• Data tidak mengikuti distribusi yang dihipotesiskan</li>
          </ul>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Critical Values</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Nilai kritis untuk Kolmogorov-Smirnov test:
        </p>
        <div className="bg-white dark:bg-gray-700 p-3 rounded border">
          <p className="text-sm font-mono">
            α = 0.10: D_crit = 1.22 / √n<br/>
            α = 0.05: D_crit = 1.36 / √n<br/>
            α = 0.01: D_crit = 1.63 / √n
          </p>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
          Tolak H₀ jika D &gt; D_crit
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
          <li>• Gunakan untuk sampel besar (n &gt; 50)</li>
          <li>• Pilih distribusi teoritis yang sesuai dengan hipotesis</li>
          <li>• Perhatikan D statistic dan p-value</li>
          <li>• Gunakan untuk menguji normalitas sebelum uji parametrik</li>
        </ul>
      </div>

      <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-red-900 dark:text-red-100 mb-3">
          Hal yang Perlu Diperhatikan
        </h3>
        <ul className="space-y-2 text-red-800 dark:text-red-200">
          <li>• Sensitif terhadap ukuran sampel</li>
          <li>• Kurang powerful untuk sampel kecil</li>
          <li>• Tidak memberikan informasi tentang jenis penyimpangan</li>
          <li>• Perlu parameter distribusi yang akurat</li>
        </ul>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          Alternatif Lain
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200">
          <li>• <strong>Shapiro-Wilk Test:</strong> Lebih powerful untuk normalitas</li>
          <li>• <strong>Anderson-Darling Test:</strong> Lebih sensitif terhadap ekor distribusi</li>
          <li>• <strong>Lilliefors Test:</strong> Khusus untuk normalitas dengan parameter tidak diketahui</li>
          <li>• <strong>Chi-Square Goodness of Fit:</strong> Untuk data diskrit</li>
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
      title="Kolmogorov-Smirnov Test"
      description="Uji non-parametrik untuk menguji kesesuaian data dengan distribusi teoritis"
      tabs={tabs}
      defaultTab="quick-start"
    />
  );
};

export default KolmogorovSmirnov;
