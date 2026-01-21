import React from "react";
import { Zap, BookOpen, TrendingUp, Target } from "lucide-react";
import StandardizedGuideLayout from "../shared/StandardizedGuideLayout";

const MannWhitneyU: React.FC = () => {
  const QuickStartGuide = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          Kapan Menggunakan Mann-Whitney U Test?
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200">
          <li>• Membandingkan dua kelompok independen</li>
          <li>• Data ordinal atau interval/rasio yang tidak normal</li>
          <li>• Alternatif non-parametrik untuk Independent Samples T-Test</li>
          <li>• Tidak memerlukan asumsi normalitas</li>
          <li>• Lebih robust terhadap outlier</li>
        </ul>
      </div>

      <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-3">
          Langkah-Langkah Penggunaan
        </h3>
        <ol className="space-y-2 text-green-800 dark:text-green-200">
          <li>1. Pilih variabel dependen (skala)</li>
          <li>2. Pilih variabel pengelompokan (nominal)</li>
          <li>3. Pilih test type: Mann-Whitney U</li>
          <li>4. Klik "OK" untuk menjalankan analisis</li>
        </ol>
      </div>

      <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-yellow-900 dark:text-yellow-100 mb-3">
          Interpretasi Hasil
        </h3>
        <ul className="space-y-2 text-yellow-800 dark:text-yellow-200">
          <li>• <strong>U Statistic:</strong> Nilai statistik Mann-Whitney U</li>
          <li>• <strong>Z Score:</strong> Nilai Z untuk pengujian signifikansi</li>
          <li>• <strong>P-Value:</strong> Probabilitas hasil terjadi secara kebetulan</li>
          <li>• <strong>P-Value Exact:</strong> P-value eksak untuk sampel kecil</li>
        </ul>
      </div>
    </div>
  );

  const BasicGuideTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Konsep Dasar</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Mann-Whitney U test adalah uji non-parametrik untuk membandingkan dua kelompok independen. 
          Test ini menguji apakah ada perbedaan signifikan dalam distribusi nilai antara dua kelompok 
          tanpa mengasumsikan normalitas data.
        </p>
        
        <h4 className="text-lg font-semibold mb-3">Asumsi:</h4>
        <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
          <li>Data berskala ordinal, interval, atau rasio</li>
          <li>Dua kelompok independen</li>
          <li>Observasi dalam setiap kelompok independen</li>
          <li>Distribusi bentuk sama (tidak perlu normal)</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Prosedur Perhitungan</h3>
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Langkah 1: Menghitung Rank</h4>
          <p className="text-gray-700 dark:text-gray-300 mb-3">
            Gabungkan data dari kedua kelompok dan berikan rank dari yang terkecil ke terbesar.
          </p>
          
          <h4 className="font-semibold mb-3">Langkah 2: Menghitung U Statistic</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              U₁ = R₁ - (n₁ × (n₁ + 1)) / 2<br/>
              U₂ = n₁ × n₂ - U₁<br/>
              U = min(U₁, U₂)
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Dimana: R₁ = jumlah rank kelompok 1, n₁ = ukuran sampel kelompok 1, n₂ = ukuran sampel kelompok 2
          </p>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 3: Menghitung Z Score</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              μᵤ = (n₁ × n₂) / 2<br/>
              σᵤ² = (n₁ × n₂ × (N + 1)) / 12<br/>
              Z = (U - μᵤ) / √σᵤ²
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Dimana: N = total sampel (n₁ + n₂)
          </p>
        </div>
      </div>
    </div>
  );

  const AdvancedTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Koreksi Ties</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Ketika ada nilai yang sama (ties), variance perlu dikoreksi untuk akurasi yang lebih baik.
        </p>
        
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Formula Koreksi Ties:</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              σᵤ² = (n₁ × n₂ × (N + 1)) / 12 - (n₁ × n₂ × Σ(t³ - t)) / (12 × N × (N - 1))
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Dimana: t = jumlah observasi dengan nilai yang sama
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">P-Value Exact vs Asymptotic</h3>
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">P-Value Exact:</h4>
          <ul className="space-y-2 text-blue-800 dark:text-blue-200">
            <li>• Digunakan untuk sampel kecil (n₁ × n₂ &lt; 400)</li>
            <li>• Menghitung probabilitas eksak berdasarkan distribusi U</li>
            <li>• Lebih akurat untuk sampel kecil</li>
          </ul>
        </div>
        
        <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg mt-4">
          <h4 className="font-semibold mb-3">P-Value Asymptotic:</h4>
          <ul className="space-y-2 text-green-800 dark:text-green-200">
            <li>• Menggunakan pendekatan normal untuk sampel besar</li>
            <li>• Z-score dikonversi ke p-value menggunakan distribusi normal</li>
            <li>• P-value = 2 × (1 - Φ(|Z|))</li>
          </ul>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Effect Size</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Effect size dapat dihitung menggunakan r dari Z-score:
        </p>
        <div className="bg-white dark:bg-gray-700 p-3 rounded border">
          <p className="text-sm font-mono">
            r = |Z| / √N
          </p>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
          Interpretasi: r &lt; 0.1 (kecil), 0.1 ≤ r &lt; 0.3 (sedang), r ≥ 0.3 (besar)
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
          <li>• Gunakan untuk data yang tidak normal atau ordinal</li>
          <li>• Lebih robust terhadap outlier dibanding t-test</li>
          <li>• Perhatikan p-value exact untuk sampel kecil</li>
          <li>• Interpretasikan berdasarkan arah perbedaan</li>
        </ul>
      </div>

      <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-red-900 dark:text-red-100 mb-3">
          Hal yang Perlu Diperhatikan
        </h3>
        <ul className="space-y-2 text-red-800 dark:text-red-200">
          <li>• Tidak menguji perbedaan mean, tapi perbedaan distribusi</li>
          <li>• Kurang powerful dibanding t-test jika data normal</li>
          <li>• Perlu sampel yang cukup untuk power yang baik</li>
          <li>• Tidak memberikan estimasi besarnya perbedaan</li>
        </ul>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          Alternatif Lain
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200">
          <li>• <strong>Independent Samples T-Test:</strong> Jika data normal</li>
          <li>• <strong>Kolmogorov-Smirnov Test:</strong> Untuk perbedaan distribusi</li>
          <li>• <strong>Moses Extreme Reactions:</strong> Untuk outlier</li>
          <li>• <strong>Wald-Wolfowitz Runs Test:</strong> Untuk randomness</li>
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
      title="Mann-Whitney U Test"
      description="Uji non-parametrik untuk membandingkan dua kelompok independen"
      tabs={tabs}
      defaultTab="quick-start"
    />
  );
};

export default MannWhitneyU;