import React from "react";
import { Zap, BookOpen, TrendingUp, Target } from "lucide-react";
import StandardizedGuideLayout from "../shared/StandardizedGuideLayout";

const WilcoxonSignedRank: React.FC = () => {
  const QuickStartGuide = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          Kapan Menggunakan Wilcoxon Signed-Rank Test?
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200">
          <li>• Membandingkan dua kelompok berpasangan</li>
          <li>• Data ordinal atau interval/rasio yang tidak normal</li>
          <li>• Alternatif non-parametrik untuk Paired Samples T-Test</li>
          <li>• Tidak memerlukan asumsi normalitas</li>
          <li>• Lebih robust terhadap outlier</li>
        </ul>
      </div>

      <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-3">
          Langkah-Langkah Penggunaan
        </h3>
        <ol className="space-y-2 text-green-800 dark:text-green-200">
          <li>1. Pilih variabel dependen pertama (skala)</li>
          <li>2. Pilih variabel dependen kedua (skala)</li>
          <li>3. Pilih test type: Wilcoxon Signed-Rank</li>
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
          <li>• <strong>Positive Ranks:</strong> Jumlah rank positif</li>
          <li>• <strong>Negative Ranks:</strong> Jumlah rank negatif</li>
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
          Wilcoxon Signed-Rank test adalah uji non-parametrik untuk membandingkan dua kelompok berpasangan. 
          Test ini menguji apakah ada perbedaan signifikan dalam distribusi nilai antara dua pengukuran 
          pada subjek yang sama tanpa mengasumsikan normalitas data.
        </p>
        
        <h4 className="text-lg font-semibold mb-3">Asumsi:</h4>
        <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
          <li>Data berskala ordinal, interval, atau rasio</li>
          <li>Dua pengukuran pada subjek yang sama</li>
          <li>Observasi independen antar subjek</li>
          <li>Distribusi selisih simetris (tidak perlu normal)</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Prosedur Perhitungan</h3>
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Langkah 1: Menghitung Selisih</h4>
          <p className="text-gray-700 dark:text-gray-300 mb-3">
            Hitung selisih antara pengukuran kedua dan pertama: d = x₂ - x₁
          </p>
          
          <h4 className="font-semibold mb-3">Langkah 2: Menghitung Rank</h4>
          <p className="text-gray-700 dark:text-gray-300 mb-3">
            Berikan rank pada nilai absolut selisih, abaikan selisih yang sama dengan 0.
          </p>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 3: Menghitung T Statistic</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              T = min(ΣR⁺, ΣR⁻)<br/>
              Dimana: R⁺ = rank untuk selisih positif, R⁻ = rank untuk selisih negatif
            </p>
          </div>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 4: Menghitung Z Score</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              μₜ = n(n + 1) / 4<br/>
              σₜ² = n(n + 1)(2n + 1) / 24<br/>
              Z = (T - μₜ) / √σₜ²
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
        <h3 className="text-xl font-semibold mb-4">Koreksi Ties</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Ketika ada nilai absolut selisih yang sama (ties), variance perlu dikoreksi untuk akurasi yang lebih baik.
        </p>
        
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Formula Koreksi Ties:</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              σₜ² = [n(n + 1)(2n + 1) / 24] - [Σ(t³ - t) / 48]<br/>
              Dimana: t = jumlah observasi dengan nilai absolut selisih yang sama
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
            <li>• Arah perbedaan ditentukan oleh jumlah rank positif vs negatif</li>
            <li>• Lebih banyak rank positif: pengukuran kedua lebih tinggi</li>
            <li>• Lebih banyak rank negatif: pengukuran pertama lebih tinggi</li>
          </ul>
        </div>
        
        <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg mt-4">
          <h4 className="font-semibold mb-3">Z-Score Tidak Signifikan (p ≥ 0.05):</h4>
          <ul className="space-y-2 text-green-800 dark:text-green-200">
            <li>• Tidak ada perbedaan signifikan antara dua pengukuran</li>
            <li>• Distribusi nilai pada kedua pengukuran relatif sama</li>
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
          <li>• Lebih robust terhadap outlier dibanding t-test</li>
          <li>• Perhatikan arah perbedaan berdasarkan rank</li>
          <li>• Interpretasikan berdasarkan konteks penelitian</li>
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
          Aplikasi Praktis
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200">
          <li>• <strong>Before-After Studies:</strong> Efektivitas intervensi</li>
          <li>• <strong>Medical Research:</strong> Perbandingan pengobatan</li>
          <li>• <strong>Education:</strong> Perbandingan pre-test dan post-test</li>
          <li>• <strong>Psychology:</strong> Perbandingan skor sebelum dan sesudah terapi</li>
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
      title="Wilcoxon Signed-Rank Test"
      description="Uji non-parametrik untuk membandingkan dua kelompok berpasangan"
      tabs={tabs}
      defaultTab="quick-start"
    />
  );
};

export default WilcoxonSignedRank;
