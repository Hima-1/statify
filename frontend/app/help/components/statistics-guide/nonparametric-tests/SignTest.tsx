import React from "react";
import { Zap, BookOpen, TrendingUp, Target } from "lucide-react";
import StandardizedGuideLayout from "../shared/StandardizedGuideLayout";

const SignTest: React.FC = () => {
  const QuickStartGuide = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          Kapan Menggunakan Sign Test?
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200">
          <li>• Membandingkan dua kelompok berpasangan</li>
          <li>• Data ordinal atau interval/rasio</li>
          <li>• Alternatif non-parametrik untuk Paired Samples T-Test</li>
          <li>• Tidak memerlukan asumsi normalitas</li>
          <li>• Hanya mempertimbangkan arah perbedaan</li>
        </ul>
      </div>

      <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-3">
          Langkah-Langkah Penggunaan
        </h3>
        <ol className="space-y-2 text-green-800 dark:text-green-200">
          <li>1. Pilih variabel dependen pertama (skala)</li>
          <li>2. Pilih variabel dependen kedua (skala)</li>
          <li>3. Pilih test type: Sign Test</li>
          <li>4. Klik "OK" untuk menjalankan analisis</li>
        </ol>
      </div>

      <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-yellow-900 dark:text-yellow-100 mb-3">
          Interpretasi Hasil
        </h3>
        <ul className="space-y-2 text-yellow-800 dark:text-yellow-200">
          <li>• <strong>Z Score:</strong> Nilai Z untuk pengujian signifikansi</li>
          <li>• <strong>P-Value:</strong> Probabilitas hasil terjadi secara kebetulan</li>
          <li>• <strong>Positive Signs:</strong> Jumlah selisih positif</li>
          <li>• <strong>Negative Signs:</strong> Jumlah selisih negatif</li>
          <li>• <strong>Ties:</strong> Jumlah pasangan dengan selisih 0</li>
        </ul>
      </div>
    </div>
  );

  const BasicGuideTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Konsep Dasar</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Sign Test adalah uji non-parametrik untuk membandingkan dua kelompok berpasangan. 
          Test ini menguji apakah median dari selisih dua pengukuran berpasangan sama dengan nol. 
          Sign Test hanya mempertimbangkan arah perbedaan (positif atau negatif), bukan besarnya.
        </p>
        
        <h4 className="text-lg font-semibold mb-3">Asumsi:</h4>
        <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
          <li>Data berskala ordinal, interval, atau rasio</li>
          <li>Dua pengukuran pada subjek yang sama</li>
          <li>Observasi independen antar subjek</li>
          <li>Distribusi selisih simetris di sekitar median</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Prosedur Perhitungan</h3>
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Langkah 1: Menghitung Selisih</h4>
          <p className="text-gray-700 dark:text-gray-300 mb-3">
            Hitung selisih antara pengukuran kedua dan pertama: d = x₂ - x₁
          </p>
          
          <h4 className="font-semibold mb-3">Langkah 2: Menghitung Signs</h4>
          <p className="text-gray-700 dark:text-gray-300 mb-3">
            Berikan tanda + untuk selisih positif, - untuk selisih negatif, dan abaikan selisih = 0.
          </p>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 3: Menghitung Statistik</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              n = n⁺ + n⁻ (jumlah pasangan dengan selisih ≠ 0)<br/>
              S = min(n⁺, n⁻)<br/>
              Dimana: n⁺ = jumlah selisih positif, n⁻ = jumlah selisih negatif
            </p>
          </div>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 4: Menghitung Z Score</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              μₛ = n / 2<br/>
              σₛ = √(n / 4)<br/>
              Z = (S - μₛ) / σₛ
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Dimana: n = jumlah pasangan dengan selisih ≠ 0
          </p>
        </div>
      </div>
    </div>
  );

  const AdvancedTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">P-Value Calculation</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          P-value dapat dihitung menggunakan dua pendekatan tergantung ukuran sampel:
        </p>
        
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Untuk Sampel Kecil (n ≤ 25):</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              Menggunakan distribusi binomial eksak:<br/>
              P-value = 2 × min(P(X ≤ n⁺), P(X ≥ n⁺))
            </p>
          </div>
          
          <h4 className="font-semibold mb-3 mt-4">Untuk Sampel Besar (n &gt; 25):</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              Menggunakan pendekatan normal:<br/>
              P-value = 2 × (1 - Φ(|Z|))
            </p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Interpretasi Hasil</h3>
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Z-Score Signifikan (p &lt; 0.05):</h4>
          <ul className="space-y-2 text-blue-800 dark:text-blue-200">
            <li>• Ada perbedaan signifikan antara dua pengukuran</li>
            <li>• Arah perbedaan ditentukan oleh jumlah tanda positif vs negatif</li>
            <li>• Lebih banyak tanda positif: pengukuran kedua lebih tinggi</li>
            <li>• Lebih banyak tanda negatif: pengukuran pertama lebih tinggi</li>
          </ul>
        </div>
        
        <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg mt-4">
          <h4 className="font-semibold mb-3">Z-Score Tidak Signifikan (p ≥ 0.05):</h4>
          <ul className="space-y-2 text-green-800 dark:text-green-200">
            <li>• Tidak ada perbedaan signifikan antara dua pengukuran</li>
            <li>• Median selisih tidak berbeda dari nol</li>
            <li>• Perubahan yang terjadi tidak signifikan secara statistik</li>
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
          <li>• Gunakan untuk data berpasangan yang tidak normal</li>
          <li>• Lebih sederhana dibanding Wilcoxon Signed-Rank</li>
          <li>• Perhatikan arah perbedaan berdasarkan tanda</li>
          <li>• Interpretasikan berdasarkan konteks penelitian</li>
        </ul>
      </div>

      <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-red-900 dark:text-red-100 mb-3">
          Hal yang Perlu Diperhatikan
        </h3>
        <ul className="space-y-2 text-red-800 dark:text-red-200">
          <li>• Tidak mempertimbangkan besarnya perbedaan</li>
          <li>• Kurang powerful dibanding Wilcoxon Signed-Rank</li>
          <li>• Perlu sampel yang cukup untuk power yang baik</li>
          <li>• Tidak memberikan estimasi besarnya perbedaan</li>
        </ul>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          Perbandingan dengan Test Lain
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200">
          <li>• <strong>Sign Test:</strong> Hanya arah perbedaan</li>
          <li>• <strong>Wilcoxon Signed-Rank:</strong> Arah + besarnya perbedaan</li>
          <li>• <strong>Paired T-Test:</strong> Jika data normal</li>
          <li>• <strong>McNemar Test:</strong> Untuk data kategorikal</li>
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
      title="Sign Test"
      description="Uji non-parametrik untuk membandingkan dua kelompok berpasangan berdasarkan arah perbedaan"
      tabs={tabs}
      defaultTab="quick-start"
    />
  );
};

export default SignTest;
