import React from "react";
import { Zap, BookOpen, TrendingUp, Target } from "lucide-react";
import StandardizedGuideLayout from "../shared/StandardizedGuideLayout";

const DuncanTest: React.FC = () => {
  const QuickStartGuide = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          Kapan Menggunakan Duncan Test?
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200">
          <li>• Post hoc test setelah ANOVA signifikan</li>
          <li>• Multiple range test untuk perbandingan berpasangan</li>
          <li>• Lebih powerful dari Tukey test</li>
          <li>• Menggunakan studentized range statistic</li>
          <li>• Cocok untuk penelitian eksperimental</li>
          <li>• Mengorbankan kontrol family-wise error rate</li>
        </ul>
      </div>

      <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-3">
          Langkah-Langkah Penggunaan
        </h3>
        <ol className="space-y-2 text-green-800 dark:text-green-200">
          <li>1. Jalankan One-Way ANOVA terlebih dahulu</li>
          <li>2. Pastikan hasil ANOVA signifikan (p &lt; 0.05)</li>
          <li>3. Pilih "Post Hoc Tests" → "Duncan"</li>
          <li>4. Klik "OK" untuk menjalankan analisis</li>
          <li>5. Interpretasi hasil homogeneous subsets</li>
        </ol>
      </div>

      <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-yellow-900 dark:text-yellow-100 mb-3">
          Interpretasi Hasil
        </h3>
        <ul className="space-y-2 text-yellow-800 dark:text-yellow-200">
          <li>• <strong>Homogeneous Subsets:</strong> Kelompok yang tidak berbeda signifikan</li>
          <li>• <strong>Alpha Level:</strong> Tingkat signifikansi yang digunakan</li>
          <li>• <strong>N:</strong> Ukuran sampel setiap kelompok</li>
          <li>• <strong>Subset 1, 2, 3:</strong> Pengelompokan berdasarkan perbedaan mean</li>
          <li>• <strong>Sig.:</strong> Tingkat signifikansi antar subset</li>
        </ul>
      </div>
    </div>
  );

  const BasicGuideTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Konsep Dasar</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Duncan's Multiple Range Test adalah post hoc test yang digunakan setelah ANOVA signifikan 
          untuk mengidentifikasi kelompok mana yang berbeda secara signifikan. Test ini lebih powerful 
          dari Tukey test tetapi mengorbankan kontrol family-wise error rate untuk meningkatkan power.
        </p>
        
        <h4 className="text-lg font-semibold mb-3">Asumsi:</h4>
        <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
          <li>Data berdistribusi normal dalam setiap kelompok</li>
          <li>Homogenitas varian antar kelompok</li>
          <li>Observasi independen</li>
          <li>ANOVA sebelumnya signifikan</li>
          <li>Ukuran sampel bisa sama atau berbeda</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Prosedur Perhitungan</h3>
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Langkah 1: Mengurutkan Mean</h4>
          <p className="text-gray-700 dark:text-gray-300 mb-3">
            Urutkan rata-rata kelompok dari yang terkecil ke terbesar.
          </p>
          
          <h4 className="font-semibold mb-3">Langkah 2: Menghitung Mean Square Error (MSE)</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              MSE = SS<sub>within</sub> / df<sub>within</sub>
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Dimana: SS<sub>within</sub> = sum of squares within groups, df<sub>within</sub> = degrees of freedom within groups
          </p>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 3: Menghitung Standard Error</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              SE = √(MSE × (1/n₁ + 1/n₂))
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Dimana: n₁, n₂ = ukuran sampel kelompok 1 dan 2
          </p>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 4: Menghitung Critical Range</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              R<sub>p</sub> = r<sub>α,p,df</sub> × SE
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Dimana: r<sub>α,p,df</sub> = critical value dari studentized range distribution, p = jumlah mean dalam range
          </p>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 5: Membandingkan Range</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              Jika |x̄<sub>max</sub> - x̄<sub>min</sub>| &gt; R<sub>p</sub>, maka range signifikan
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Dimana: x̄<sub>max</sub>, x̄<sub>min</sub> = rata-rata tertinggi dan terendah dalam range
          </p>
        </div>
      </div>
    </div>
  );

  const AdvancedTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Studentized Range Distribution</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Duncan test menggunakan distribusi studentized range dengan critical values yang berbeda 
          untuk setiap ukuran range (p).
        </p>
        
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Critical Values:</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              r<sub>α,p,df</sub> = Q<sup>-1</sup>(1 - α, p, df)
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Dimana: Q<sup>-1</sup> = inverse cumulative distribution function dari studentized range
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Homogeneous Subsets</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Duncan test mengelompokkan mean ke dalam homogeneous subsets berdasarkan perbedaan signifikansi:
        </p>
        <div className="bg-white dark:bg-gray-700 p-3 rounded border">
          <p className="text-sm font-mono">
            Subset i = {'{'}x̄<sub>j</sub> : |x̄<sub>j</sub> - x̄<sub>k</sub>| ≤ R<sub>p</sub> untuk semua j,k dalam subset{'}'}
          </p>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
          Kelompok dalam subset yang sama tidak berbeda signifikan
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Power vs Family-Wise Error Rate</h3>
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Keunggulan Duncan Test:</h4>
          <ul className="space-y-2 text-blue-800 dark:text-blue-200">
            <li>• Lebih powerful dibanding Tukey HSD</li>
            <li>• Menggunakan critical values yang berbeda untuk setiap range</li>
            <li>• Cocok untuk penelitian eksperimental</li>
            <li>• Memberikan pengelompokan yang lebih detail</li>
          </ul>
        </div>
        
        <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg mt-4">
          <h4 className="font-semibold mb-3">Keterbatasan:</h4>
          <ul className="space-y-2 text-red-800 dark:text-red-200">
            <li>• Tidak mengontrol family-wise error rate secara ketat</li>
            <li>• Lebih liberal dibanding Tukey HSD</li>
            <li>• Dapat menghasilkan false positive yang lebih banyak</li>
          </ul>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Effect Size</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Effect size dapat dihitung menggunakan Cohen's d:
        </p>
        <div className="bg-white dark:bg-gray-700 p-3 rounded border">
          <p className="text-sm font-mono">
            d = (x̄₁ - x̄₂) / √MSE
          </p>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
          Interpretasi: d &lt; 0.2 (kecil), 0.2 ≤ d &lt; 0.5 (sedang), d ≥ 0.5 (besar)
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
          <li>• Selalu jalankan ANOVA terlebih dahulu</li>
          <li>• Perhatikan homogenitas varian sebelum menggunakan</li>
          <li>• Interpretasikan berdasarkan homogeneous subsets</li>
          <li>• Gunakan untuk penelitian eksperimental</li>
          <li>• Pertimbangkan trade-off antara power dan error rate</li>
        </ul>
      </div>

      <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-red-900 dark:text-red-100 mb-3">
          Hal yang Perlu Diperhatikan
        </h3>
        <ul className="space-y-2 text-red-800 dark:text-red-200">
          <li>• Tidak boleh digunakan jika ANOVA tidak signifikan</li>
          <li>• Tidak mengontrol family-wise error rate secara ketat</li>
          <li>• Memerlukan asumsi normalitas dan homogenitas varian</li>
          <li>• Dapat menghasilkan false positive yang lebih banyak</li>
          <li>• Kurang konservatif dibanding Tukey HSD</li>
        </ul>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          Alternatif Lain
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200">
          <li>• <strong>Tukey HSD:</strong> Lebih konservatif, kontrol FWER</li>
          <li>• <strong>Scheffe Test:</strong> Untuk perbandingan kompleks</li>
          <li>• <strong>Newman-Keuls:</strong> Similar to Duncan, stepwise approach</li>
          <li>• <strong>Fisher's LSD:</strong> Untuk perbandingan yang direncanakan</li>
          <li>• <strong>Games-Howell:</strong> Jika homogenitas varian tidak terpenuhi</li>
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
      title="Duncan Test"
      description="Duncan's Multiple Range Test adalah post hoc test yang lebih powerful dari Tukey test untuk perbandingan berpasangan"
      tabs={tabs}
      defaultTab="quick-start"
    />
  );
};

export default DuncanTest;
