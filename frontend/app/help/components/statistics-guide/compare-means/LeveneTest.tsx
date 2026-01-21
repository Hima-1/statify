import React from 'react';
import { Target, Calculator, AlertTriangle, CheckCircle, TrendingUp, BarChart3 } from 'lucide-react';
import StandardizedGuideLayout from '../shared/StandardizedGuideLayout';

// Custom Quick Start Guide for Levene Test
const LeveneTestQuickStart = () => (
  <div className="space-y-6">
    <div className="bg-blue-50 dark:bg-blue-950/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-blue-900 dark:text-blue-100">
        <BarChart3 className="h-5 w-5" />
        Kapan Menggunakan Levene Test?
      </h3>
      <ul className="space-y-2 text-blue-800 dark:text-blue-200">
        <li>• Menguji homogenitas varian antar kelompok</li>
        <li>• Asumsi untuk Independent Samples T Test dan ANOVA</li>
        <li>• Dapat digunakan untuk dua atau lebih kelompok</li>
        <li>• Robust terhadap non-normalitas</li>
        <li>• Menggunakan deviasi absolut dari median</li>
      </ul>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Langkah-langkah Analisis:</h3>
        <ol className="space-y-3 text-sm">
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">1</span>
            <span>Pilih variabel dependen (yang akan diuji variannya)</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">2</span>
            <span>Pilih variabel faktor (pembeda kelompok)</span>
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
            <div className="text-green-800 dark:text-green-200">Varian tidak homogen (gunakan Equal variances not assumed)</div>
          </div>
          <div className="p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded border border-yellow-200 dark:border-yellow-800">
            <div className="font-medium text-yellow-900 dark:text-yellow-100">Tidak Signifikan (p ≥ 0.05)</div>
            <div className="text-yellow-800 dark:text-yellow-200">Varian homogen (gunakan Equal variances assumed)</div>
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
        <li>• Dua atau lebih kelompok independen</li>
        <li>• Variabel dependen berskala interval atau rasio</li>
        <li>• Kelompok independen (tidak saling berhubungan)</li>
        <li>• Tidak memerlukan normalitas data</li>
        <li>• Robust terhadap outliers</li>
      </ul>
    </div>
  </div>
);

// Custom Basic Guide for Levene Test
const LeveneTestBasic = () => (
  <div className="space-y-6">
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">Konsep Dasar Levene Test</h3>
      <p className="text-muted-foreground">
        Levene Test adalah uji statistik yang digunakan untuk menguji homogenitas varian antar kelompok. 
        Uji ini sangat penting sebagai asumsi untuk Independent Samples T Test dan ANOVA. Levene Test 
        menggunakan deviasi absolut dari median, sehingga lebih robust terhadap non-normalitas.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-4">
        <h4 className="text-lg font-medium">Rumus Levene Test:</h4>
        <div className="bg-muted p-4 rounded-lg font-mono text-sm">
          W = (N-k) / (k-1) × Σni(z̄i - z̄)² / ΣΣ(zij - z̄i)²
        </div>
        <div className="text-sm text-muted-foreground space-y-1">
          <p>Dimana:</p>
          <p>• N = total observasi</p>
          <p>• k = jumlah kelompok</p>
          <p>• ni = ukuran sampel kelompok i</p>
          <p>• zij = deviasi absolut dari median</p>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-lg font-medium">Hipotesis:</h4>
        <div className="space-y-3">
          <div className="p-3 bg-muted rounded">
            <div className="font-medium">H0 (Hipotesis Nol):</div>
            <div className="text-sm text-muted-foreground">σ₁² = σ₂² = ... = σk² (varian homogen)</div>
          </div>
          <div className="p-3 bg-muted rounded">
            <div className="font-medium">H1 (Hipotesis Alternatif):</div>
            <div className="text-sm text-muted-foreground">Minimal ada satu varian yang berbeda</div>
          </div>
        </div>
      </div>
    </div>

    <div className="space-y-4">
      <h4 className="text-lg font-medium">Contoh Aplikasi:</h4>
      <div className="space-y-3">
        <div className="p-4 bg-muted/50 rounded-lg">
          <h5 className="font-medium mb-2">Contoh 1: Uji Asumsi T Test</h5>
          <p className="text-sm text-muted-foreground">
            Menguji homogenitas varian sebelum melakukan Independent Samples T Test.
          </p>
        </div>
        <div className="p-4 bg-muted/50 rounded-lg">
          <h5 className="font-medium mb-2">Contoh 2: Uji Asumsi ANOVA</h5>
          <p className="text-sm text-muted-foreground">
            Menguji homogenitas varian sebelum melakukan One Way ANOVA.
          </p>
        </div>
      </div>
    </div>
  </div>
);

// Custom Advanced Guide for Levene Test
const LeveneTestAdvanced = () => (
  <div className="space-y-6">
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">Analisis Lanjutan Levene Test</h3>
      <p className="text-muted-foreground">
        Levene Test menyediakan informasi tambahan yang penting untuk analisis yang lebih mendalam.
      </p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-4">
        <h4 className="text-lg font-medium">Keunggulan Levene Test:</h4>
        <div className="space-y-3">
          <div className="p-3 bg-muted rounded">
            <div className="font-medium">Keunggulan:</div>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Robust terhadap non-normalitas</li>
              <li>• Menggunakan deviasi absolut dari median</li>
              <li>• Dapat digunakan untuk lebih dari dua kelompok</li>
              <li>• Lebih powerful dari Bartlett's test</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-lg font-medium">Alternatif Uji:</h4>
        <div className="space-y-3">
          <div className="p-3 bg-muted rounded">
            <div className="font-medium">Uji Homogenitas Lainnya:</div>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Bartlett's Test (memerlukan normalitas)</li>
              <li>• Brown-Forsythe Test</li>
              <li>• O'Brien's Test</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div className="space-y-4">
      <h4 className="text-lg font-medium">Keputusan Berdasarkan Hasil:</h4>
      <div className="space-y-3">
        <div className="p-4 bg-muted/50 rounded-lg">
          <h5 className="font-medium mb-2">Jika Varian Homogen (p ≥ 0.05):</h5>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Gunakan Equal variances assumed</li>
            <li>• T Test: pooled variance</li>
            <li>• ANOVA: standard F test</li>
          </ul>
        </div>
        <div className="p-4 bg-muted/50 rounded-lg">
          <h5 className="font-medium mb-2">Jika Varian Tidak Homogen (p &lt; 0.05):</h5>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Gunakan Equal variances not assumed</li>
            <li>• T Test: Welch's t-test</li>
            <li>• ANOVA: Welch's F test</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

// Custom Tips for Levene Test
const LeveneTestTips = () => (
  <div className="space-y-6">
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">Tips &amp; Trik Levene Test</h3>
      <p className="text-muted-foreground">
        Berikut adalah tips praktis untuk menggunakan Levene Test secara efektif.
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
              <li>• Pastikan kelompok independen</li>
              <li>• Periksa ukuran sampel</li>
              <li>• Identifikasi outliers</li>
              <li>• Periksa skala pengukuran</li>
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
              <li>• Perhatikan p-value dengan teliti</li>
              <li>• Gunakan α = 0.05 sebagai cutoff</li>
              <li>• Pertimbangkan ukuran sampel</li>
              <li>• Dokumentasikan keputusan</li>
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
            <li>• Mengabaikan hasil Levene test</li>
            <li>• Menggunakan cutoff yang salah</li>
            <li>• Mengabaikan ukuran sampel</li>
            <li>• Tidak mempertimbangkan alternatif</li>
            <li>• Mengabaikan robust alternatives</li>
          </ul>
        </div>
      </div>
    </div>

    <div className="space-y-4">
      <h4 className="text-lg font-medium">Best Practices:</h4>
      <div className="p-4 bg-muted/50 rounded-lg">
        <ul className="text-sm space-y-2">
          <li>• <strong>Sample Size:</strong> Minimal 10 observasi per kelompok</li>
          <li>• <strong>Significance Level:</strong> Gunakan α = 0.05 sebagai standar</li>
          <li>• <strong>Robust Alternatives:</strong> Pertimbangkan Welch's test</li>
          <li>• <strong>Documentation:</strong> Catat semua asumsi dan keputusan</li>
          <li>• <strong>Consistency:</strong> Gunakan metode yang sama secara konsisten</li>
        </ul>
      </div>
    </div>
  </div>
);

export const LeveneTest = () => {
  const tabs = [
    {
      id: 'quick-start',
      label: 'Quick Start',
      icon: TrendingUp,
      component: LeveneTestQuickStart
    },
    {
      id: 'basic',
      label: 'Panduan Dasar',
      icon: Calculator,
      component: LeveneTestBasic
    },
    {
      id: 'advanced',
      label: 'Analisis Lanjutan',
      icon: Target,
      component: LeveneTestAdvanced
    },
    {
      id: 'tips',
      label: 'Tips &amp; Trik',
      icon: CheckCircle,
      component: LeveneTestTips
    }
  ];

  return (
    <StandardizedGuideLayout
      title="Levene Test"
      description="Uji Levene menguji homogenitas varian antar kelompok untuk asumsi T Test dan ANOVA."
      tabs={tabs}
      defaultTab="quick-start"
    />
  );
};

export default LeveneTest;
