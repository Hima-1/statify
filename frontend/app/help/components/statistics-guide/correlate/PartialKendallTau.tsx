import React from "react";
import { Zap, BookOpen, TrendingUp, Target } from "lucide-react";
import StandardizedGuideLayout from "../shared/StandardizedGuideLayout";

const PartialKendallTau: React.FC = () => {
  const QuickStartGuide = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          Kapan Menggunakan Partial Kendall Tau?
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200">
          <li>• Mengukur hubungan antara dua variabel dengan mengontrol variabel ketiga</li>
          <li>• Alternatif non-parametrik untuk partial correlation</li>
          <li>• Data tidak berdistribusi normal</li>
          <li>• Variabel ordinal atau interval/rasio</li>
          <li>• Menghilangkan pengaruh variabel confounding</li>
          <li>• Robust terhadap outlier</li>
        </ul>
      </div>

      <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-3">
          Langkah-Langkah Penggunaan
        </h3>
        <ol className="space-y-2 text-green-800 dark:text-green-200">
          <li>1. Pilih dua variabel yang akan dikorelasikan</li>
          <li>2. Pilih variabel kontrol (control variable)</li>
          <li>3. Pilih "Correlation Coefficients" → "Kendall's Tau-b"</li>
          <li>4. Aktifkan "Partial Correlation" → "Kendall's Tau-b"</li>
          <li>5. Pilih "Test of Significance" (two-tailed/one-tailed)</li>
          <li>6. Klik "OK" untuk menjalankan analisis</li>
        </ol>
      </div>

      <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-yellow-900 dark:text-yellow-100 mb-3">
          Interpretasi Hasil
        </h3>
        <ul className="space-y-2 text-yellow-800 dark:text-yellow-200">
          <li>• <strong>Partial Kendall's Tau-b:</strong> Koefisien korelasi parsial (-1 hingga +1)</li>
          <li>• <strong>P-Value:</strong> Tingkat signifikansi korelasi parsial</li>
          <li>• <strong>N:</strong> Jumlah observasi yang valid</li>
          <li>• <strong>Control Variable:</strong> Variabel yang dikontrol</li>
          <li>• <strong>Interpretasi:</strong> Hubungan setelah mengontrol variabel ketiga</li>
        </ul>
      </div>
    </div>
  );

  const BasicGuideTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Konsep Dasar</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Partial Kendall's Tau-b adalah ukuran statistik non-parametrik yang mengukur kekuatan dan 
          arah hubungan antara dua variabel setelah mengontrol pengaruh variabel ketiga. Koefisien ini 
          berguna untuk menghilangkan pengaruh variabel confounding dan mengisolasi hubungan langsung 
          antara dua variabel utama.
        </p>
        
        <h4 className="text-lg font-semibold mb-3">Asumsi:</h4>
        <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
          <li>Data berskala ordinal, interval, atau rasio</li>
          <li>Hubungan monotonic antara variabel</li>
          <li>Observasi independen</li>
          <li>Tidak memerlukan normalitas data</li>
          <li>Variabel kontrol tidak berkorelasi sempurna dengan variabel utama</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Prosedur Perhitungan</h3>
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Langkah 1: Menghitung Kendall's Tau-b untuk Semua Pasangan</h4>
          <p className="text-gray-700 dark:text-gray-300 mb-3">
            Hitung Kendall's Tau-b untuk pasangan variabel: (X,Y), (X,Z), dan (Y,Z).
          </p>
          
          <h4 className="font-semibold mb-3">Langkah 2: Menghitung S (Concordant-Discordant Pairs)</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              S = Σ sign((x<sub>i</sub> - x<sub>j</sub>) × (y<sub>i</sub> - y<sub>j</sub>))
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Dimana: sign() = 1 jika positif, -1 jika negatif, 0 jika nol
          </p>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 3: Menghitung Tie Correction Factors</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              τ<sub>x</sub> = Σ(t² - t)<sub>x</sub><br/>
              τ<sub>y</sub> = Σ(t² - t)<sub>y</sub>
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Dimana: t = jumlah observasi dengan nilai yang sama (ties)
          </p>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 4: Menghitung Kendall's Tau-b</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              τ<sub>b</sub> = S / √((n² - n - τ<sub>x</sub>) × (n² - n - τ<sub>y</sub>))
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Dimana: n = jumlah observasi
          </p>
          
          <h4 className="font-semibold mb-3 mt-4">Langkah 5: Menghitung Partial Correlation</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              τ<sub>12.3</sub> = (τ<sub>12</sub> - τ<sub>13</sub> × τ<sub>23</sub>) / √((1 - τ<sub>13</sub>²) × (1 - τ<sub>23</sub>²))
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Dimana: τ<sub>12</sub> = korelasi X-Y, τ<sub>13</sub> = korelasi X-Z, τ<sub>23</sub> = korelasi Y-Z
          </p>
        </div>
      </div>
    </div>
  );

  const AdvancedTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Uji Signifikansi</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Uji signifikansi menggunakan Z-test dengan varians yang dikoreksi untuk ties:
        </p>
        
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Variance Calculation:</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              Var(S) = (1/18) × (K × (2n + 5) - τ<sub>x</sub>″ - τ<sub>y</sub>″) +<br/>
              (τ<sub>x</sub>′ × τ<sub>y</sub>′) / (9 × K × (n - 2)) +<br/>
              (τ<sub>x</sub> × τ<sub>y</sub>) / (2 × K)
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Dimana: K = n² - n, τ′ dan τ″ = tie correction factors tingkat tinggi
          </p>
          
          <h4 className="font-semibold mb-3 mt-4">Z-Score:</h4>
          <div className="bg-white dark:bg-gray-700 p-3 rounded border">
            <p className="text-sm font-mono">
              Z = S / √Var(S)
            </p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            P-value dihitung dari distribusi normal standar
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Interpretasi Partial Correlation</h3>
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Kekuatan Korelasi Parsial:</h4>
          <ul className="space-y-2 text-blue-800 dark:text-blue-200">
            <li>• |τ<sub>12.3</sub>| &lt; 0.1: Korelasi parsial sangat lemah</li>
            <li>• 0.1 ≤ |τ<sub>12.3</sub>| &lt; 0.3: Korelasi parsial lemah</li>
            <li>• 0.3 ≤ |τ<sub>12.3</sub>| &lt; 0.5: Korelasi parsial sedang</li>
            <li>• 0.5 ≤ |τ<sub>12.3</sub>| &lt; 0.7: Korelasi parsial kuat</li>
            <li>• |τ<sub>12.3</sub>| ≥ 0.7: Korelasi parsial sangat kuat</li>
          </ul>
        </div>
        
        <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg mt-4">
          <h4 className="font-semibold mb-3">Arah Korelasi Parsial:</h4>
          <ul className="space-y-2 text-green-800 dark:text-green-200">
            <li>• τ<sub>12.3</sub> &gt; 0: Korelasi parsial positif</li>
            <li>• τ<sub>12.3</sub> &lt; 0: Korelasi parsial negatif</li>
            <li>• τ<sub>12.3</sub> = 0: Tidak ada korelasi parsial</li>
          </ul>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Perbandingan dengan Zero-Order Correlation</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Membandingkan korelasi parsial dengan korelasi zero-order dapat memberikan insight penting:
        </p>
        <div className="bg-white dark:bg-gray-700 p-3 rounded border">
          <p className="text-sm font-mono">
            Jika |τ<sub>12.3</sub>| &lt; |τ<sub>12</sub>|: Variabel kontrol menekan hubungan<br/>
            Jika |τ<sub>12.3</sub>| &gt; |τ<sub>12</sub>|: Variabel kontrol menekan hubungan<br/>
            Jika τ<sub>12.3</sub> ≈ 0 dan τ<sub>12</sub> ≠ 0: Hubungan semu (spurious)
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Keunggulan Partial Kendall Tau</h3>
        <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
          <h4 className="font-semibold mb-3">Keunggulan:</h4>
          <ul className="space-y-2 text-yellow-800 dark:text-yellow-200">
            <li>• Tidak memerlukan asumsi normalitas</li>
            <li>• Robust terhadap outlier</li>
            <li>• Menangani ties dengan baik</li>
            <li>• Mengontrol variabel confounding</li>
            <li>• Cocok untuk data ordinal</li>
          </ul>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Effect Size</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          Koefisien partial Kendall's Tau-b sendiri sudah merupakan effect size:
        </p>
        <div className="bg-white dark:bg-gray-700 p-3 rounded border">
          <p className="text-sm font-mono">
            τ<sub>12.3</sub>² = coefficient of partial determination
          </p>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
          Menunjukkan proporsi varians yang dapat dijelaskan setelah mengontrol variabel ketiga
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
          <li>• Pilih variabel kontrol yang relevan secara teoritis</li>
          <li>• Perhatikan korelasi antara variabel kontrol dan variabel utama</li>
          <li>• Bandingkan dengan korelasi zero-order</li>
          <li>• Interpretasikan dalam konteks penelitian</li>
          <li>• Pertimbangkan multiple control variables jika perlu</li>
        </ul>
      </div>

      <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-red-900 dark:text-red-100 mb-3">
          Hal yang Perlu Diperhatikan
        </h3>
        <ul className="space-y-2 text-red-800 dark:text-red-200">
          <li>• Tidak mengukur hubungan kausal</li>
          <li>• Variabel kontrol tidak boleh berkorelasi sempurna</li>
          <li>• Perlu sampel yang cukup untuk power yang baik</li>
          <li>• Sensitif terhadap pilihan variabel kontrol</li>
          <li>• Tidak mengatasi masalah omitted variable bias</li>
        </ul>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
          Alternatif Lain
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200">
          <li>• <strong>Partial Pearson:</strong> Jika data normal dan hubungan linear</li>
          <li>• <strong>Partial Spearman:</strong> Untuk korelasi rank-based</li>
          <li>• <strong>Multiple Regression:</strong> Untuk analisis multivariat</li>
          <li>• <strong>Path Analysis:</strong> Untuk model kausal</li>
          <li>• <strong>Structural Equation Modeling:</strong> Untuk model kompleks</li>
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
      title="Partial Kendall Tau"
      description="Partial Kendall Tau mengukur hubungan antara dua variabel dengan mengontrol variabel ketiga"
      tabs={tabs}
      defaultTab="quick-start"
    />
  );
};

export default PartialKendallTau;
