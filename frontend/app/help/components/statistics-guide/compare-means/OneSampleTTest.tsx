import React from 'react';
import { Target, Calculator, AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react';
import StandardizedGuideLayout from '../shared/StandardizedGuideLayout';

// Custom Quick Start Guide for One Sample T Test
const OneSampleTTestQuickStart = () => (
  <div className="space-y-6">
    <div className="bg-blue-50 dark:bg-blue-950/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-blue-900 dark:text-blue-100">
        <Target className="h-5 w-5" />
        Kapan Menggunakan One Sample T Test?
      </h3>
      <ul className="space-y-2 text-blue-800 dark:text-blue-200">
        <li>• Membandingkan rata-rata sampel dengan nilai teoritis</li>
        <li>• Menguji apakah rata-rata berbeda dari nilai tertentu</li>
        <li>• Data berdistribusi normal atau sampel besar (n ≥ 30)</li>
        <li>• Variabel dependen berskala interval atau rasio</li>
      </ul>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Langkah-langkah Analisis:</h3>
        <ol className="space-y-3 text-sm">
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">1</span>
            <span>Pilih variabel yang akan diuji</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">2</span>
            <span>Tentukan nilai hipotesis (Test Value)</span>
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
        <h3 className="text-lg font-semibold">Interpretasi Hasil:</h3>
        <div className="space-y-3 text-sm">
          <div className="p-3 bg-green-50 dark:bg-green-950/20 rounded border border-green-200 dark:border-green-800">
            <div className="font-medium text-green-900 dark:text-green-100">Signifikan (p &lt; 0.05)</div>
            <div className="text-green-800 dark:text-green-200">Rata-rata sampel berbeda dari nilai hipotesis</div>
          </div>
          <div className="p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded border border-yellow-200 dark:border-yellow-800">
            <div className="font-medium text-yellow-900 dark:text-yellow-100">Tidak Signifikan (p ≥ 0.05)</div>
            <div className="text-yellow-800 dark:text-yellow-200">Tidak ada perbedaan yang signifikan</div>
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
        <li>• Data berdistribusi normal (atau sampel besar n ≥ 30)</li>
        <li>• Observasi independen</li>
        <li>• Variabel berskala interval atau rasio</li>
        <li>• Tidak ada outlier yang ekstrem</li>
      </ul>
    </div>
  </div>
);

// Custom Basic Guide for One Sample T Test
const OneSampleTTestBasic = () => (
  <div className="space-y-6">
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">Konsep Dasar One Sample T Test</h3>
      <p className="text-muted-foreground">
        One Sample T Test adalah uji statistik parametrik yang digunakan untuk membandingkan rata-rata 
        dari satu sampel dengan nilai hipotesis yang telah ditentukan. Uji ini sangat berguna dalam 
        penelitian untuk menguji apakah rata-rata populasi berbeda dari nilai tertentu.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-4">
        <h4 className="text-lg font-medium">Rumus T Test:</h4>
        <div className="bg-muted p-4 rounded-lg font-mono text-sm">
          t = (xbar - mu0) / (s/sqrt(n))
        </div>
        <div className="text-sm text-muted-foreground space-y-1">
          <p>Dimana:</p>
          <p>• xbar = rata-rata sampel</p>
          <p>• mu0 = nilai hipotesis</p>
          <p>• s = standar deviasi sampel</p>
          <p>• n = ukuran sampel</p>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-lg font-medium">Hipotesis:</h4>
        <div className="space-y-3">
          <div className="p-3 bg-muted rounded">
            <div className="font-medium">H0 (Hipotesis Nol):</div>
            <div className="text-sm text-muted-foreground">mu = mu0 (rata-rata sama dengan nilai hipotesis)</div>
          </div>
          <div className="p-3 bg-muted rounded">
            <div className="font-medium">H1 (Hipotesis Alternatif):</div>
            <div className="text-sm text-muted-foreground">mu ≠ mu0 (rata-rata berbeda dari nilai hipotesis)</div>
          </div>
        </div>
      </div>
    </div>

    <div className="space-y-4">
      <h4 className="text-lg font-medium">Contoh Aplikasi:</h4>
      <div className="space-y-3">
        <div className="p-4 bg-muted/50 rounded-lg">
          <h5 className="font-medium mb-2">Contoh 1: Pengujian Kualitas Produk</h5>
          <p className="text-sm text-muted-foreground">
            Menguji apakah rata-rata berat produk (mu = 100g) berbeda dari standar yang ditetapkan (mu0 = 95g).
          </p>
        </div>
        <div className="p-4 bg-muted/50 rounded-lg">
          <h5 className="font-medium mb-2">Contoh 2: Pengujian Prestasi Akademik</h5>
          <p className="text-sm text-muted-foreground">
            Menguji apakah rata-rata nilai siswa (mu = 75) berbeda dari nilai standar minimum (mu0 = 70).
          </p>
        </div>
      </div>
    </div>
  </div>
);

// Custom Advanced Guide for One Sample T Test
const OneSampleTTestAdvanced = () => (
  <div className="space-y-6">
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">Analisis Lanjutan One Sample T Test</h3>
      <p className="text-muted-foreground">
        Selain interpretasi dasar, One Sample T Test juga menyediakan informasi tambahan yang penting 
        untuk analisis yang lebih mendalam.
      </p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-4">
        <h4 className="text-lg font-medium">Effect Size (Cohen's d):</h4>
        <div className="space-y-3">
          <div className="p-3 bg-muted rounded">
            <div className="font-medium">Rumus:</div>
            <div className="font-mono text-sm">d = (xbar - mu0) / s</div>
          </div>
          <div className="text-sm space-y-2">
            <div>• d &lt; 0.2: Effect size kecil</div>
            <div>• 0.2 ≤ d &lt; 0.5: Effect size sedang</div>
            <div>• d ≥ 0.5: Effect size besar</div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-lg font-medium">Confidence Interval:</h4>
        <div className="space-y-3">
          <div className="p-3 bg-muted rounded">
            <div className="font-medium">Rumus:</div>
            <div className="font-mono text-sm">CI = xbar ± t(α/2, df) × (s/sqrt(n))</div>
          </div>
          <div className="text-sm text-muted-foreground">
            Confidence interval memberikan rentang nilai yang kemungkinan besar 
            mengandung rata-rata populasi yang sebenarnya.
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
            <li>• Shapiro-Wilk Test (n ≤ 50)</li>
            <li>• Kolmogorov-Smirnov Test (n &gt; 50)</li>
            <li>• Q-Q Plot</li>
            <li>• Histogram</li>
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
          <li>• Wilcoxon Signed-Rank Test</li>
          <li>• Sign Test</li>
        </ul>
      </div>
    </div>
  </div>
);

// Custom Tips for One Sample T Test
const OneSampleTTestTips = () => (
  <div className="space-y-6">
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">Tips &amp; Trik One Sample T Test</h3>
      <p className="text-muted-foreground">
        Berikut adalah tips praktis untuk menggunakan One Sample T Test secara efektif.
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
              <li>• Identifikasi dan handle outliers</li>
              <li>• Uji normalitas data</li>
              <li>• Pastikan ukuran sampel memadai</li>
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
              <li>• Perhatikan effect size, bukan hanya p-value</li>
              <li>• Gunakan confidence interval</li>
              <li>• Pertimbangkan signifikansi praktis</li>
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
            <li>• Menggunakan sampel yang terlalu kecil</li>
            <li>• Menginterpretasi p-value tanpa effect size</li>
            <li>• Tidak memeriksa outliers</li>
            <li>• Menggunakan data yang tidak independen</li>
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
          <li>• <strong>Effect Size:</strong> Selalu laporkan Cohen's d</li>
          <li>• <strong>Confidence Interval:</strong> Gunakan CI 95%</li>
          <li>• <strong>Documentation:</strong> Catat semua asumsi dan keputusan</li>
        </ul>
      </div>
    </div>
  </div>
);

export const OneSampleTTest = () => {
  const tabs = [
    {
      id: 'quick-start',
      label: 'Quick Start',
      icon: TrendingUp,
      component: OneSampleTTestQuickStart
    },
    {
      id: 'basic',
      label: 'Panduan Dasar',
      icon: Calculator,
      component: OneSampleTTestBasic
    },
    {
      id: 'advanced',
      label: 'Analisis Lanjutan',
      icon: Target,
      component: OneSampleTTestAdvanced
    },
    {
      id: 'tips',
      label: 'Tips &amp; Trik',
      icon: CheckCircle,
      component: OneSampleTTestTips
    }
  ];

  return (
    <StandardizedGuideLayout
      title="One Sample T Test"
      description="Uji t satu sampel digunakan untuk membandingkan rata-rata sampel dengan nilai hipotesis atau nilai teoritis yang telah ditentukan sebelumnya."
      tabs={tabs}
      defaultTab="quick-start"
    />
  );
};

export default OneSampleTTest;
