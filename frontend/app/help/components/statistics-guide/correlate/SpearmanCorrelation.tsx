import React from "react";
import { Zap, BookOpen, TrendingUp, Target } from "lucide-react";
import StandardizedGuideLayout from "../shared/StandardizedGuideLayout";

const SpearmanCorrelation: React.FC = () => {
  const QuickStartGuide = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          Kapan Menggunakan Spearman Correlation?
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200">
          <li>• Mengukur hubungan monotonic antara dua variabel</li>
          <li>• Alternatif non-parametrik untuk Pearson correlation</li>
          <li>• Data tidak berdistribusi normal</li>
          <li>• Variabel ordinal atau interval/rasio</li>
          <li>• Hubungan tidak harus linear</li>
          <li>• Robust terhadap outlier</li>
        </ul>
      </div>

      <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-3">
          Langkah-Langkah Penggunaan
        </h3>
        <ol className="space-y-2 text-green-800 dark:text-green-200">
          <li>1. Pilih dua variabel yang akan dikorelasikan</li>
          <li>2. Pilih "Correlation Coefficients" → "Spearman"</li>
          <li>3. Pilih "Test of Significance" (two-tailed/one-tailed)</li>
          <li>4. Klik "OK" untuk menjalankan analisis</li>
          <li>5. Interpretasi koefisien korelasi dan p-value</li>
        </ol>
      </div>

      <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-yellow-900 dark:text-yellow-100 mb-3">
          Interpretasi Hasil
        </h3>
        <ul className="space-y-2 text-yellow-800 dark:text-yellow-200">
          <li>• <strong>Spearman's Rho (ρ):</strong> Koefisien korelasi (-1 hingga +1)</li>
          <li>• <strong>P-Value:</strong> Tingkat signifikansi korelasi</li>
          <li>• <strong>N:</strong> Jumlah observasi yang valid</li>
          <li>• <strong>Interpretasi ρ:</strong> |ρ| &lt; 0.1 (lemah), 0.1 ≤ |ρ| &lt; 0.3 (sedang), |ρ| ≥ 0.3 (kuat)</li>
          <li>• <strong>Signifikan:</strong> p &lt; 0.05 menunjukkan korelasi signifikan</li>
        </ul>
      </div>
    </div>
  );

  const BasicGuideTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Konsep Dasar</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Spearman Correlation adalah ukuran statistik non-parametrik yang mengukur kekuatan dan 
          arah hubungan monotonic antara dua variabel. Koefisien korelasi Spearman (ρ) berkisar dari 
          -1 hingga +1, dimana nilai absolut menunjukkan kekuatan hubungan dan tanda menunjukkan arah hubungan.
        </p>
        
        <h4 className="text-lg font-semibold mb-3">Asumsi:</h4>
        <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
          <li>Data berskala ordinal, interval, atau rasio</li>
          <li>Hubungan monotonic (tidak harus linear)</li>
          <li>Observasi independen</li>
          <li>Tidak memerlukan normalitas data</li>
          <li>Robust terhadap outlier</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Prosedur Perhitungan</h3>
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Langkah 1: Menghitung Rank</h4>
          <p className="text-gray-700 dark:text-gray-300 mb-3">
            Berikan rank untuk setiap nilai dalam kedua variabel, dengan penanganan ties (average rank).
          </p>
          
          <h4 className="font-semibold mb-3">Langkah 2: Menghitung Selisih Rank</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              d<sub>i</sub> = rank(x<sub>i</sub>) - rank(y<sub>i</sub>)
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Dimana: d<sub>i</sub> = selisih rank untuk observasi ke-i
          </p>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 3: Menghitung Sum of Squared Differences</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              Σd² = Σ(d<sub>i</sub>)²
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Jumlah kuadrat selisih rank
          </p>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 4: Menghitung Tie Correction Factors</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              ST<sub>x</sub> = Σ(t³ - t)<sub>x</sub><br/>
              ST<sub>y</sub> = Σ(t³ - t)<sub>y</sub>
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Dimana: t = jumlah observasi dengan nilai yang sama (ties)
          </p>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 5: Menghitung T<sub>x</sub> dan T<sub>y</sub></h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              T<sub>x</sub> = (n³ - n - ST<sub>x</sub>) / 12<br/>
              T<sub>y</sub> = (n³ - n - ST<sub>y</sub>) / 12
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Dimana: n = jumlah observasi
          </p>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 6: Menghitung Spearman's Rho</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              ρ = (T<sub>x</sub> + T<sub>y</sub> - Σd²) / (2 × √(T<sub>x</sub> × T<sub>y</sub>))
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Formula SPSS yang menangani ties dengan akurat
          </p>
        </div>
      </div>
    </div>
  );

  const AdvancedTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Penanganan Ties</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Spearman correlation menggunakan average rank untuk menangani nilai yang sama (ties).
        </p>
        
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Average Rank Method:</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              Jika ada t nilai yang sama pada posisi i sampai j:<br/>
              Average Rank = (i + j) / 2
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Contoh: Nilai 5, 5, 5 pada posisi 2, 3, 4 → Average Rank = (2 + 4) / 2 = 3
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Uji Signifikansi</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Uji signifikansi menggunakan t-test dengan degrees of freedom n-2:
        </p>
        <div className="bg-white dark:bg-gray-700 p-3 rounded border">
          <p className="text-sm font-mono">
            t = ρ × √((n - 2) / (1 - ρ²))
          </p>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
          P-value dihitung dari distribusi t dengan df = n-2
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Interpretasi Koefisien</h3>
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Kekuatan Korelasi:</h4>
          <ul className="space-y-2 text-blue-800 dark:text-blue-200">
            <li>• |ρ| &lt; 0.1: Korelasi sangat lemah</li>
            <li>• 0.1 ≤ |ρ| &lt; 0.3: Korelasi lemah</li>
            <li>• 0.3 ≤ |ρ| &lt; 0.5: Korelasi sedang</li>
            <li>• 0.5 ≤ |ρ| &lt; 0.7: Korelasi kuat</li>
            <li>• 0.7 ≤ |ρ| &lt; 0.9: Korelasi sangat kuat</li>
            <li>• |ρ| ≥ 0.9: Korelasi hampir sempurna</li>
          </ul>
        </div>
        
        <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg mt-4">
          <h4 className="font-semibold mb-3">Arah Korelasi:</h4>
          <ul className="space-y-2 text-green-800 dark:text-green-200">
            <li>• ρ &gt; 0: Korelasi positif (searah)</li>
            <li>• ρ &lt; 0: Korelasi negatif (berlawanan arah)</li>
            <li>• ρ = 0: Tidak ada korelasi</li>
          </ul>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Keunggulan Spearman</h3>
        <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Keunggulan:</h4>
          <ul className="space-y-2 text-yellow-800 dark:text-yellow-200">
            <li>• Tidak memerlukan asumsi normalitas</li>
            <li>• Robust terhadap outlier</li>
            <li>• Dapat mendeteksi hubungan monotonic non-linear</li>
            <li>• Cocok untuk data ordinal</li>
            <li>• Menangani ties dengan baik</li>
          </ul>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Effect Size</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Koefisien Spearman ρ sendiri sudah merupakan effect size:
        </p>
        <div className="bg-white dark:bg-gray-700 p-3 rounded border">
          <p className="text-sm font-mono">
            r² = ρ² (coefficient of determination)
          </p>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
          r² menunjukkan proporsi varians yang dapat dijelaskan oleh hubungan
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
          <li>• Pilih two-tailed test untuk eksplorasi umum</li>
          <li>• Perhatikan arah dan kekuatan korelasi</li>
          <li>• Interpretasikan berdasarkan konteks penelitian</li>
          <li>• Pertimbangkan effect size untuk interpretasi praktis</li>
        </ul>
      </div>

      <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-red-900 dark:text-red-100 mb-3">
          Hal yang Perlu Diperhatikan
        </h3>
        <ul className="space-y-2 text-red-800 dark:text-red-200">
          <li>• Tidak mengukur hubungan kausal</li>
          <li>• Sensitif terhadap ties (nilai yang sama)</li>
          <li>• Kurang powerful dibanding Pearson jika data normal</li>
          <li>• Perlu sampel yang cukup untuk power yang baik</li>
          <li>• Tidak mengukur kekuatan hubungan linear</li>
        </ul>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          Alternatif Lain
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200">
          <li>• <strong>Pearson Correlation:</strong> Jika data normal dan hubungan linear</li>
          <li>• <strong>Kendall's Tau:</strong> Untuk data ordinal dengan banyak ties</li>
          <li>• <strong>Point-Biserial:</strong> Untuk variabel dikotomik</li>
          <li>• <strong>Biserial:</strong> Untuk variabel dikotomik yang underlying normal</li>
          <li>• <strong>Polychoric:</strong> Untuk variabel ordinal yang underlying normal</li>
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
      title="Spearman Correlation"
      description="Korelasi Spearman mengukur kekuatan dan arah hubungan monotonic antara dua variabel"
      tabs={tabs}
      defaultTab="quick-start"
    />
  );
};

export default SpearmanCorrelation;
