import React from "react";
import { Zap, BookOpen, TrendingUp, Target } from "lucide-react";
import StandardizedGuideLayout from "../shared/StandardizedGuideLayout";

const FriedmanTest: React.FC = () => {
  const QuickStartGuide = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          Kapan Menggunakan Friedman Test?
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200">
          <li>• Membandingkan tiga atau lebih kondisi berpasangan</li>
          <li>• Data ordinal atau interval/rasio yang tidak normal</li>
          <li>• Alternatif non-parametrik untuk Repeated Measures ANOVA</li>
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
          <li>3. Pilih test type: Friedman</li>
          <li>4. Klik "OK" untuk menjalankan analisis</li>
        </ol>
      </div>

      <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-yellow-900 dark:text-yellow-100 mb-3">
          Interpretasi Hasil
        </h3>
        <ul className="space-y-2 text-yellow-800 dark:text-yellow-200">
          <li>• <strong>Chi-Square:</strong> Nilai statistik Friedman chi-square</li>
          <li>• <strong>P-Value:</strong> Probabilitas hasil terjadi secara kebetulan</li>
          <li>• <strong>Degrees of Freedom:</strong> Derajat kebebasan</li>
          <li>• <strong>Mean Ranks:</strong> Rata-rata rank untuk setiap kondisi</li>
          <li>• <strong>N:</strong> Jumlah subjek/blok</li>
        </ul>
      </div>
    </div>
  );

  const BasicGuideTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Konsep Dasar</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Friedman test adalah uji non-parametrik untuk membandingkan tiga atau lebih kondisi berpasangan. 
          Test ini menguji apakah ada perbedaan signifikan dalam distribusi nilai antara kondisi-kondisi 
          pada subjek yang sama tanpa mengasumsikan normalitas data.
        </p>
        
        <h4 className="text-lg font-semibold mb-3">Asumsi:</h4>
        <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
          <li>Data berskala ordinal, interval, atau rasio</li>
          <li>Tiga atau lebih kondisi pada subjek yang sama</li>
          <li>Observasi independen antar subjek</li>
          <li>Distribusi selisih simetris (tidak perlu normal)</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Prosedur Perhitungan</h3>
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Langkah 1: Menghitung Rank dalam Blok</h4>
          <p className="text-gray-700 dark:text-gray-300 mb-3">
            Untuk setiap subjek/blok, berikan rank pada nilai dari yang terkecil ke terbesar.
          </p>
          
          <h4 className="font-semibold mb-3">Langkah 2: Menghitung Rata-rata Rank</h4>
          <p className="text-gray-700 dark:text-gray-300 mb-3">
            Hitung rata-rata rank untuk setiap kondisi.
          </p>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 3: Menghitung Chi-Square Statistic</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              χ²ᵣ = [12 / (Nk(k+1))] × Σ(Rᵢ²) - 3N(k+1)<br/>
              Dimana: N = jumlah blok, k = jumlah kondisi, Rᵢ = jumlah rank kondisi i
            </p>
          </div>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 4: Menghitung Degrees of Freedom</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              df = k - 1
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
          Ketika ada nilai yang sama (ties) dalam blok, chi-square statistic perlu dikoreksi.
        </p>
        
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Formula Koreksi Ties:</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              χ²ᵣ_corrected = χ²ᵣ / [1 - Σ(t³ - t) / (Nk(k² - 1))]<br/>
              Dimana: t = jumlah observasi dengan nilai yang sama dalam blok
            </p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Interpretasi Hasil</h3>
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Chi-Square Signifikan (p &lt; 0.05):</h4>
          <ul className="space-y-2 text-blue-800 dark:text-blue-200">
            <li>• Ada perbedaan signifikan antara setidaknya dua kondisi</li>
            <li>• Perlu post-hoc test untuk identifikasi kondisi yang berbeda</li>
            <li>• Distribusi nilai tidak sama antar kondisi</li>
          </ul>
        </div>
        
        <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg mt-4">
          <h4 className="font-semibold mb-3">Chi-Square Tidak Signifikan (p ≥ 0.05):</h4>
          <ul className="space-y-2 text-green-800 dark:text-green-200">
            <li>• Tidak ada perbedaan signifikan antar kondisi</li>
            <li>• Distribusi nilai relatif sama</li>
            <li>• Tidak perlu post-hoc test</li>
          </ul>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Post-Hoc Tests</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Jika chi-square statistic signifikan, post-hoc tests dapat dilakukan:
        </p>
        <div className="bg-white dark:bg-gray-700 p-3 rounded border">
          <p className="text-sm font-mono">
            • Wilcoxon Signed-Rank test (dengan Bonferroni correction)<br/>
            • Nemenyi test<br/>
            • Conover test
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Effect Size</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Effect size dapat dihitung menggunakan Kendall's W:
        </p>
        <div className="bg-white dark:bg-gray-700 p-3 rounded border">
          <p className="text-sm font-mono">
            W = χ²ᵣ / [N(k - 1)]
          </p>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
          Interpretasi: W &lt; 0.1 (kecil), 0.1 ≤ W &lt; 0.3 (sedang), W ≥ 0.3 (besar)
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
          <li>• Lebih robust terhadap outlier dibanding Repeated Measures ANOVA</li>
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
          <li>• Kurang powerful dibanding Repeated Measures ANOVA jika data normal</li>
          <li>• Perlu sampel yang cukup untuk power yang baik</li>
          <li>• Tidak memberikan informasi tentang arah perbedaan</li>
        </ul>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          Alternatif Lain
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200">
          <li>• <strong>Repeated Measures ANOVA:</strong> Jika data normal</li>
          <li>• <strong>Cochran's Q Test:</strong> Untuk data kategorikal</li>
          <li>• <strong>Page's Trend Test:</strong> Untuk trend terurut</li>
          <li>• <strong>Quade Test:</strong> Alternatif lain untuk data berpasangan</li>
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
      title="Friedman Test"
      description="Uji non-parametrik untuk membandingkan tiga atau lebih kondisi berpasangan"
      tabs={tabs}
      defaultTab="quick-start"
    />
  );
};

export default FriedmanTest;
