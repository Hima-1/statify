import React from "react";
import { Zap, BookOpen, TrendingUp, Target } from "lucide-react";
import StandardizedGuideLayout from "../shared/StandardizedGuideLayout";

const TukeyTest: React.FC = () => {
  const QuickStartGuide = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          Kapan Menggunakan Tukey HSD Test?
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200">
          <li>• Post hoc test setelah ANOVA signifikan</li>
          <li>• Membandingkan semua pasangan kelompok secara berpasangan</li>
          <li>• Mengontrol family-wise error rate (FWER)</li>
          <li>• Ukuran sampel sama atau berbeda antar kelompok</li>
          <li>• Homogenitas varian terpenuhi</li>
          <li>• Lebih konservatif dibanding Duncan test</li>
        </ul>
      </div>

      <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-3">
          Langkah-Langkah Penggunaan
        </h3>
        <ol className="space-y-2 text-green-800 dark:text-green-200">
          <li>1. Jalankan One-Way ANOVA terlebih dahulu</li>
          <li>2. Pastikan hasil ANOVA signifikan (p &lt; 0.05)</li>
          <li>3. Pilih "Post Hoc Tests" → "Tukey HSD"</li>
          <li>4. Klik "OK" untuk menjalankan analisis</li>
          <li>5. Interpretasi hasil perbandingan berpasangan</li>
        </ol>
      </div>

      <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-yellow-900 dark:text-yellow-100 mb-3">
          Interpretasi Hasil
        </h3>
        <ul className="space-y-2 text-yellow-800 dark:text-yellow-200">
          <li>• <strong>Mean Difference:</strong> Selisih rata-rata antar kelompok</li>
          <li>• <strong>Std. Error:</strong> Standar error dari perbedaan mean</li>
          <li>• <strong>Sig. (p-value):</strong> Tingkat signifikansi perbandingan</li>
          <li>• <strong>Lower/Upper Bound:</strong> Interval kepercayaan 95%</li>
          <li>• <strong>Signifikan:</strong> p &lt; 0.05 menunjukkan perbedaan yang signifikan</li>
        </ul>
      </div>
    </div>
  );

  const BasicGuideTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Konsep Dasar</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Tukey's Honestly Significant Difference (HSD) adalah post hoc test yang digunakan setelah 
          ANOVA signifikan untuk mengidentifikasi kelompok mana yang berbeda secara signifikan. 
          Test ini mengontrol family-wise error rate dan memberikan interval kepercayaan yang akurat.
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
          <h4 className="font-semibold mb-3">Langkah 1: Menghitung Mean dan Ukuran Sampel</h4>
          <p className="text-gray-700 dark:text-gray-300 mb-3">
            Hitung rata-rata dan ukuran sampel untuk setiap kelompok.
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
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 4: Menghitung q Statistic</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              q = |x̄₁ - x̄₂| / (SE / √2)
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Dimana: x̄₁, x̄₂ = rata-rata kelompok 1 dan 2
          </p>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 5: Menghitung Critical Value</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              q<sub>critical</sub> = q<sub>α,k,df</sub>
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Dimana: α = tingkat signifikansi, k = jumlah kelompok, df = degrees of freedom within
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
          Tukey HSD menggunakan distribusi studentized range untuk menghitung critical values dan p-values.
        </p>
        
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">P-Value Calculation:</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              p-value = 1 - Q(q, k, df)
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Dimana: Q = cumulative distribution function dari studentized range distribution
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Confidence Interval</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Interval kepercayaan 95% untuk perbedaan mean:
        </p>
        <div className="bg-white dark:bg-gray-700 p-3 rounded border">
          <p className="text-sm font-mono">
            CI = (x̄₁ - x̄₂) ± (q<sub>critical</sub> / √2) × SE
          </p>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
          Jika interval tidak mencakup 0, maka perbedaan signifikan
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Family-Wise Error Rate Control</h3>
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Keunggulan Tukey HSD:</h4>
          <ul className="space-y-2 text-blue-800 dark:text-blue-200">
            <li>• Mengontrol FWER pada tingkat α yang ditentukan</li>
            <li>• Lebih powerful dibanding Bonferroni correction</li>
            <li>• Memberikan interval kepercayaan simultan</li>
            <li>• Robust untuk berbagai ukuran sampel</li>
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
          <li>• Interpretasikan berdasarkan interval kepercayaan</li>
          <li>• Gunakan untuk perbandingan berpasangan yang direncanakan</li>
          <li>• Pertimbangkan effect size untuk interpretasi praktis</li>
        </ul>
      </div>

      <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-red-900 dark:text-red-100 mb-3">
          Hal yang Perlu Diperhatikan
        </h3>
        <ul className="space-y-2 text-red-800 dark:text-red-200">
          <li>• Tidak boleh digunakan jika ANOVA tidak signifikan</li>
          <li>• Lebih konservatif dibanding Duncan test</li>
          <li>• Memerlukan asumsi normalitas dan homogenitas varian</li>
          <li>• Tidak menguji perbedaan spesifik antar kelompok</li>
          <li>• Power berkurang jika ada banyak perbandingan</li>
        </ul>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          Alternatif Lain
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200">
          <li>• <strong>Duncan Test:</strong> Lebih powerful tapi kurang konservatif</li>
          <li>• <strong>Scheffe Test:</strong> Untuk perbandingan kompleks</li>
          <li>• <strong>Bonferroni Correction:</strong> Lebih konservatif</li>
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
      title="Tukey HSD Test"
      description="Tukey's Honestly Significant Difference (HSD) adalah post hoc test untuk membandingkan semua pasangan kelompok setelah ANOVA signifikan"
      tabs={tabs}
      defaultTab="quick-start"
    />
  );
};

export default TukeyTest;
