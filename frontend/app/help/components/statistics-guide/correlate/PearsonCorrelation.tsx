import React from 'react';
import { Target, Calculator, AlertTriangle, CheckCircle, TrendingUp, TrendingDown } from 'lucide-react';
import StandardizedGuideLayout from '../shared/StandardizedGuideLayout';

// Custom Quick Start Guide for Pearson Correlation
const PearsonCorrelationQuickStart = () => (
  <div className="space-y-6">
    <div className="bg-blue-50 dark:bg-blue-950/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-blue-900 dark:text-blue-100">
        <TrendingDown className="h-5 w-5" />
        Kapan Menggunakan Pearson Correlation?
      </h3>
      <ul className="space-y-2 text-blue-800 dark:text-blue-200">
        <li>• Mengukur kekuatan hubungan linear antara dua variabel</li>
        <li>• Kedua variabel berskala interval atau rasio</li>
        <li>• Data berdistribusi normal</li>
        <li>• Hubungan bersifat linear</li>
        <li>• Tidak ada outlier yang ekstrem</li>
      </ul>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Langkah-langkah Analisis:</h3>
        <ol className="space-y-3 text-sm">
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">1</span>
            <span>Pilih variabel pertama (X)</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">2</span>
            <span>Pilih variabel kedua (Y)</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">3</span>
            <span>Pilih tingkat signifikansi (α = 0.05)</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">4</span>
            <span>Jalankan analisis dan interpretasi hasil</span>
          </li>
        </ol>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Interpretasi Koefisien:</h3>
        <div className="space-y-3 text-sm">
          <div className="p-3 bg-green-50 dark:bg-green-950/20 rounded border border-green-200 dark:border-green-800">
            <div className="font-medium text-green-900 dark:text-green-100">Korelasi Positif (r &gt; 0)</div>
            <div className="text-green-800 dark:text-green-200">Semakin tinggi X, semakin tinggi Y</div>
          </div>
          <div className="p-3 bg-red-50 dark:bg-red-950/20 rounded border border-red-200 dark:border-red-800">
            <div className="font-medium text-red-900 dark:text-red-100">Korelasi Negatif (r &lt; 0)</div>
            <div className="text-red-800 dark:text-red-200">Semakin tinggi X, semakin rendah Y</div>
          </div>
          <div className="p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded border border-yellow-200 dark:border-yellow-800">
            <div className="font-medium text-yellow-900 dark:text-yellow-100">Tidak Ada Korelasi (r ≈ 0)</div>
            <div className="text-yellow-800 dark:text-yellow-200">Tidak ada hubungan linear</div>
          </div>
        </div>
      </div>
    </div>

    <div className="bg-amber-50 dark:bg-amber-950/20 p-6 rounded-lg border border-amber-200 dark:border-amber-800">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-amber-900 dark:text-amber-100">
        <AlertTriangle className="h-5 w-5" />
        Asumsi yang Harus Dipenuhi
      </h3>
      <ul className="space-y-2 text-amber-800 dark:text-amber-200">
        <li>• Kedua variabel berskala interval atau rasio</li>
        <li>• Data berdistribusi normal</li>
        <li>• Hubungan bersifat linear</li>
        <li>• Tidak ada outlier yang ekstrem</li>
        <li>• Observasi independen</li>
      </ul>
    </div>
  </div>
);

// Custom Basic Guide for Pearson Correlation
const PearsonCorrelationBasic = () => (
  <div className="space-y-6">
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">Konsep Dasar Pearson Correlation</h3>
      <p className="text-muted-foreground">
        Pearson Correlation adalah ukuran statistik yang mengukur kekuatan dan arah hubungan linear 
        antara dua variabel kontinu. Koefisien korelasi Pearson (r) berkisar dari -1 hingga +1, 
        dimana nilai absolut menunjukkan kekuatan hubungan dan tanda menunjukkan arah hubungan.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-4">
        <h4 className="text-lg font-medium">Rumus Pearson Correlation:</h4>
        <div className="bg-muted p-4 rounded-lg font-mono text-sm">
          r = Σ((x - xbar)(y - ybar)) / sqrt(Σ(x - xbar)² × Σ(y - ybar)²)
        </div>
        <div className="text-sm text-muted-foreground space-y-1">
          <p>Dimana:</p>
          <p>• x, y = nilai variabel X dan Y</p>
          <p>• xbar, ybar = rata-rata variabel X dan Y</p>
          <p>• r = koefisien korelasi Pearson</p>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-lg font-medium">Interpretasi Kekuatan:</h4>
        <div className="space-y-3">
          <div className="p-3 bg-muted rounded">
            <div className="font-medium">Kekuatan Korelasi:</div>
            <div className="text-sm text-muted-foreground">• |r| = 0.00 - 0.19: Sangat lemah</div>
            <div className="text-sm text-muted-foreground">• |r| = 0.20 - 0.39: Lemah</div>
            <div className="text-sm text-muted-foreground">• |r| = 0.40 - 0.59: Sedang</div>
            <div className="text-sm text-muted-foreground">• |r| = 0.60 - 0.79: Kuat</div>
            <div className="text-sm text-muted-foreground">• |r| = 0.80 - 1.00: Sangat kuat</div>
          </div>
        </div>
      </div>
    </div>

    <div className="space-y-4">
      <h4 className="text-lg font-medium">Contoh Aplikasi:</h4>
      <div className="space-y-3">
        <div className="p-4 bg-muted/50 rounded-lg">
          <h5 className="font-medium mb-2">Contoh 1: Hubungan Tinggi dan Berat Badan</h5>
          <p className="text-sm text-muted-foreground">
            Mengukur korelasi antara tinggi badan dan berat badan pada sekelompok orang.
          </p>
        </div>
        <div className="p-4 bg-muted/50 rounded-lg">
          <h5 className="font-medium mb-2">Contoh 2: Hubungan Nilai Matematika dan Fisika</h5>
          <p className="text-sm text-muted-foreground">
            Mengukur korelasi antara nilai matematika dan fisika pada siswa.
          </p>
        </div>
      </div>
    </div>
  </div>
);

// Custom Advanced Guide for Pearson Correlation
const PearsonCorrelationAdvanced = () => (
  <div className="space-y-6">
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">Analisis Lanjutan Pearson Correlation</h3>
      <p className="text-muted-foreground">
        Pearson Correlation menyediakan informasi tambahan yang penting untuk analisis yang lebih mendalam.
      </p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-4">
        <h4 className="text-lg font-medium">Coefficient of Determination (R²):</h4>
        <div className="space-y-3">
          <div className="p-3 bg-muted rounded">
            <div className="font-medium">Rumus:</div>
            <div className="font-mono text-sm">R² = r²</div>
          </div>
          <div className="text-sm text-muted-foreground">
            R² menunjukkan proporsi varians dalam variabel Y yang dapat dijelaskan oleh variabel X.
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-lg font-medium">Confidence Interval:</h4>
        <div className="space-y-3">
          <div className="p-3 bg-muted rounded">
            <div className="font-medium">Fisher's Z Transformation:</div>
            <div className="text-sm text-muted-foreground">
              Menggunakan transformasi Fisher's Z untuk menghitung confidence interval korelasi populasi.
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="space-y-4">
      <h4 className="text-lg font-medium">Uji Normalitas:</h4>
      <div className="space-y-3">
        <div className="p-4 bg-muted/50 rounded-lg">
          <h5 className="font-medium mb-2">Metode Pengujian:</h5>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Shapiro-Wilk Test untuk setiap variabel</li>
            <li>• Kolmogorov-Smirnov Test untuk sampel besar</li>
            <li>• Q-Q Plot untuk visualisasi</li>
            <li>• Histogram untuk distribusi</li>
          </ul>
        </div>
      </div>
    </div>

    <div className="space-y-4">
      <h4 className="text-lg font-medium">Alternatif Non-parametrik:</h4>
      <div className="p-4 bg-muted/50 rounded-lg">
        <p className="text-sm text-muted-foreground mb-3">
          Jika asumsi normalitas tidak terpenuhi, gunakan alternatif non-parametrik:
        </p>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>• Spearman's Rank Correlation</li>
          <li>• Kendall's Tau</li>
        </ul>
      </div>
    </div>
  </div>
);

// Custom Tips for Pearson Correlation
const PearsonCorrelationTips = () => (
  <div className="space-y-6">
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">Tips &amp; Trik Pearson Correlation</h3>
      <p className="text-muted-foreground">
        Berikut adalah tips praktis untuk menggunakan Pearson Correlation secara efektif.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-4">
        <h4 className="text-lg font-medium">Persiapan Data:</h4>
        <div className="space-y-3">
          <div className="p-3 bg-green-50 dark:bg-green-950/20 rounded border border-green-200 dark:border-green-800">
            <div className="font-medium text-green-900 dark:text-green-100">✓ Yang Harus Dilakukan:</div>
            <ul className="text-sm text-green-800 dark:text-green-200 space-y-1 mt-2">
              <li>• Periksa missing values</li>
              <li>• Uji normalitas untuk setiap variabel</li>
              <li>• Periksa linearitas hubungan</li>
              <li>• Identifikasi dan handle outliers</li>
              <li>• Pastikan variabel berskala interval/rasio</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-lg font-medium">Interpretasi:</h4>
        <div className="space-y-3">
          <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded border border-blue-200 dark:border-blue-800">
            <div className="font-medium text-blue-900 dark:text-blue-100">💡 Tips Interpretasi:</div>
            <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1 mt-2">
              <li>• Perhatikan kekuatan dan arah korelasi</li>
              <li>• Gunakan R² untuk interpretasi praktis</li>
              <li>• Perhatikan confidence interval</li>
              <li>• Dokumentasikan semua asumsi</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div className="space-y-4">
      <h4 className="text-lg font-medium">Kesalahan Umum:</h4>
      <div className="space-y-3">
        <div className="p-3 bg-red-50 dark:bg-red-950/20 rounded border border-red-200 dark:border-red-800">
          <div className="font-medium text-red-900 dark:text-red-100">❌ Yang Harus Dihindari:</div>
          <ul className="text-sm text-red-800 dark:text-red-200 space-y-1 mt-2">
            <li>• Mengabaikan uji normalitas</li>
            <li>• Menggunakan data yang tidak linear</li>
            <li>• Mengabaikan outliers</li>
            <li>• Menggunakan variabel kategorikal</li>
            <li>• Menyimpulkan kausalitas dari korelasi</li>
          </ul>
        </div>
      </div>
    </div>

    <div className="space-y-4">
      <h4 className="text-lg font-medium">Best Practices:</h4>
      <div className="p-4 bg-muted/50 rounded-lg">
        <ul className="text-sm space-y-2">
          <li>• <strong>Sample Size:</strong> Minimal 30 observasi untuk normalitas yang baik</li>
          <li>• <strong>Significance Level:</strong> Gunakan α = 0.05 sebagai standar</li>
          <li>• <strong>Effect Size:</strong> Selalu laporkan R²</li>
          <li>• <strong>Confidence Interval:</strong> Gunakan CI 95%</li>
          <li>• <strong>Documentation:</strong> Catat semua asumsi dan keputusan</li>
        </ul>
      </div>
    </div>
  </div>
);

export const PearsonCorrelation = () => {
  const tabs = [
    {
      id: 'quick-start',
      label: 'Quick Start',
      icon: TrendingUp,
      component: PearsonCorrelationQuickStart
    },
    {
      id: 'basic',
      label: 'Panduan Dasar',
      icon: Calculator,
      component: PearsonCorrelationBasic
    },
    {
      id: 'advanced',
      label: 'Analisis Lanjutan',
      icon: Target,
      component: PearsonCorrelationAdvanced
    },
    {
      id: 'tips',
      label: 'Tips &amp; Trik',
      icon: CheckCircle,
      component: PearsonCorrelationTips
    }
  ];

  return (
    <StandardizedGuideLayout
      title="Pearson Correlation"
      description="Korelasi Pearson mengukur kekuatan dan arah hubungan linear antara dua variabel kontinu."
      tabs={tabs}
      defaultTab="quick-start"
    />
  );
};

export default PearsonCorrelation;
