import React from "react";
import { Zap, BookOpen, TrendingUp, Target } from "lucide-react";
import StandardizedGuideLayout from "../shared/StandardizedGuideLayout";

const KruskalWallis: React.FC = () => {
  const QuickStartGuide = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          Kapan Menggunakan Kruskal-Wallis Test?
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200">
          <li>• Membandingkan tiga atau lebih kelompok independen</li>
          <li>• Data ordinal atau interval/rasio yang tidak normal</li>
          <li>• Alternatif non-parametrik untuk One-Way ANOVA</li>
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
          <li>3. Pilih test type: Kruskal-Wallis</li>
          <li>4. Klik "OK" untuk menjalankan analisis</li>
        </ol>
      </div>

      <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-yellow-900 dark:text-yellow-100 mb-3">
          Interpretasi Hasil
        </h3>
        <ul className="space-y-2 text-yellow-800 dark:text-yellow-200">
          <li>• <strong>H Statistic:</strong> Nilai statistik Kruskal-Wallis H</li>
          <li>• <strong>Chi-Square:</strong> Nilai chi-square untuk pengujian signifikansi</li>
          <li>• <strong>P-Value:</strong> Probabilitas hasil terjadi secara kebetulan</li>
          <li>• <strong>Degrees of Freedom:</strong> Derajat kebebasan</li>
          <li>• <strong>Mean Ranks:</strong> Rata-rata rank untuk setiap kelompok</li>
        </ul>
      </div>
    </div>
  );

  const BasicGuideTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Konsep Dasar</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Kruskal-Wallis test adalah uji non-parametrik untuk membandingkan tiga atau lebih kelompok independen. 
          Test ini menguji apakah ada perbedaan signifikan dalam distribusi nilai antara kelompok-kelompok 
          tanpa mengasumsikan normalitas data.
        </p>
        
        <h4 className="text-lg font-semibold mb-3">Asumsi:</h4>
        <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
          <li>Data berskala ordinal, interval, atau rasio</li>
          <li>Tiga atau lebih kelompok independen</li>
          <li>Observasi dalam setiap kelompok independen</li>
          <li>Distribusi bentuk sama (tidak perlu normal)</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Prosedur Perhitungan</h3>
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Langkah 1: Menghitung Rank</h4>
          <p className="text-gray-700 dark:text-gray-300 mb-3">
            Gabungkan data dari semua kelompok dan berikan rank dari yang terkecil ke terbesar.
          </p>
          
          <h4 className="font-semibold mb-3">Langkah 2: Menghitung Rata-rata Rank</h4>
          <p className="text-gray-700 dark:text-gray-300 mb-3">
            Hitung rata-rata rank untuk setiap kelompok.
          </p>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 3: Menghitung H Statistic</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              H = [12 / (N(N+1))] × Σ[nᵢ(R̄ᵢ - R̄)²]<br/>
              Dimana: N = total sampel, nᵢ = ukuran sampel kelompok i, R̄ᵢ = rata-rata rank kelompok i, R̄ = rata-rata rank total
            </p>
          </div>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 4: Menghitung Chi-Square</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              χ² = H (mengikuti distribusi chi-square dengan df = k - 1)<br/>
              Dimana: k = jumlah kelompok
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const AdvancedTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Koreksi Ties</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Ketika ada nilai yang sama (ties), H statistic perlu dikoreksi untuk akurasi yang lebih baik.
        </p>
        
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Formula Koreksi Ties:</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              H_corrected = H / [1 - Σ(t³ - t) / (N³ - N)]<br/>
              Dimana: t = jumlah observasi dengan nilai yang sama
            </p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Interpretasi Hasil</h3>
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">H Statistic Signifikan (p &lt; 0.05):</h4>
          <ul className="space-y-2 text-blue-800 dark:text-blue-200">
            <li>• Ada perbedaan signifikan antara setidaknya dua kelompok</li>
            <li>• Perlu post-hoc test untuk identifikasi kelompok yang berbeda</li>
            <li>• Distribusi nilai tidak sama antar kelompok</li>
          </ul>
        </div>
        
        <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg mt-4">
          <h4 className="font-semibold mb-3">H Statistic Tidak Signifikan (p ≥ 0.05):</h4>
          <ul className="space-y-2 text-green-800 dark:text-green-200">
            <li>• Tidak ada perbedaan signifikan antar kelompok</li>
            <li>• Distribusi nilai relatif sama</li>
            <li>• Tidak perlu post-hoc test</li>
          </ul>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Post-Hoc Tests</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Jika H statistic signifikan, post-hoc tests dapat dilakukan untuk mengidentifikasi kelompok mana yang berbeda:
        </p>
        <div className="bg-white dark:bg-gray-700 p-3 rounded border">
          <p className="text-sm font-mono">
            • Mann-Whitney U test (dengan Bonferroni correction)<br/>
            • Dunn's test<br/>
            • Conover-Iman test
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Effect Size</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Effect size dapat dihitung menggunakan epsilon-squared:
        </p>
        <div className="bg-white dark:bg-gray-700 p-3 rounded border">
          <p className="text-sm font-mono">
            ε² = (H - k + 1) / (N - k)
          </p>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
          Interpretasi: ε² &lt; 0.06 (kecil), 0.06 ≤ ε² &lt; 0.14 (sedang), ε² ≥ 0.14 (besar)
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
          <li>• Lebih robust terhadap outlier dibanding ANOVA</li>
          <li>• Perhatikan post-hoc tests jika hasil signifikan</li>
          <li>• Interpretasikan berdasarkan mean ranks</li>
        </ul>
      </div>

      <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-red-900 dark:text-red-100 mb-3">
          Hal yang Perlu Diperhatikan
        </h3>
        <ul className="space-y-2 text-red-800 dark:text-red-200">
          <li>• Tidak menguji perbedaan mean, tapi perbedaan distribusi</li>
          <li>• Kurang powerful dibanding ANOVA jika data normal</li>
          <li>• Perlu sampel yang cukup untuk power yang baik</li>
          <li>• Tidak memberikan informasi tentang arah perbedaan</li>
        </ul>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          Alternatif Lain
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200">
          <li>• <strong>One-Way ANOVA:</strong> Jika data normal</li>
          <li>• <strong>Jonckheere-Terpstra Test:</strong> Untuk trend terurut</li>
          <li>• <strong>Median Test:</strong> Untuk perbedaan median</li>
          <li>• <strong>Mood's Median Test:</strong> Alternatif lain untuk median</li>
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
      title="Kruskal-Wallis Test"
      description="Uji non-parametrik untuk membandingkan tiga atau lebih kelompok independen"
      tabs={tabs}
      defaultTab="quick-start"
    />
  );
};

export default KruskalWallis;
