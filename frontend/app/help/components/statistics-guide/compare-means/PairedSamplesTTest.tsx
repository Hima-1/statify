import React from 'react';
import { Target, Calculator, AlertTriangle, CheckCircle, TrendingUp, Link } from 'lucide-react';
import StandardizedGuideLayout from '../shared/StandardizedGuideLayout';

// Custom Quick Start Guide for Paired Samples T Test
const PairedSamplesTTestQuickStart = () => (
  <div className="space-y-6">
    <div className="bg-blue-50 dark:bg-blue-950/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-blue-900 dark:text-blue-100">
        <Link className="h-5 w-5" />
        Kapan Menggunakan Paired Samples T Test?
      </h3>
      <ul className="space-y-2 text-blue-800 dark:text-blue-200">
        <li>• Membandingkan rata-rata dua pengukuran pada subjek yang sama</li>
        <li>• Menguji efek sebelum dan sesudah intervensi</li>
        <li>• Data berdistribusi normal atau sampel besar (n ≥ 30)</li>
        <li>• Variabel dependen berskala interval atau rasio</li>
        <li>• Pengukuran berpasangan (matched pairs)</li>
      </ul>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Langkah-langkah Analisis:</h3>
        <ol className="space-y-3 text-sm">
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">1</span>
            <span>Pilih variabel sebelum (pre-test)</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">2</span>
            <span>Pilih variabel sesudah (post-test)</span>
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
            <div className="text-green-800 dark:text-green-200">Ada perbedaan rata-rata yang signifikan antara sebelum dan sesudah</div>
          </div>
          <div className="p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded border border-yellow-200 dark:border-yellow-800">
            <div className="font-medium text-yellow-900 dark:text-yellow-100">Tidak Signifikan (p ≥ 0.05)</div>
            <div className="text-yellow-800 dark:text-yellow-200">Tidak ada perbedaan rata-rata yang signifikan</div>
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
        <li>• Data berdistribusi normal</li>
        <li>• Observasi berpasangan (matched pairs)</li>
        <li>• Variabel dependen berskala interval atau rasio</li>
        <li>• Tidak ada outlier yang ekstrem</li>
        <li>• Sampel yang sama diukur dua kali</li>
      </ul>
    </div>
  </div>
);

// Custom Basic Guide for Paired Samples T Test
const PairedSamplesTTestBasic = () => (
  <div className="space-y-6">
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">Konsep Dasar Paired Samples T Test</h3>
      <p className="text-muted-foreground">
        Paired Samples T Test adalah uji statistik parametrik yang digunakan untuk membandingkan 
        rata-rata dari dua pengukuran yang berpasangan pada subjek yang sama. Uji ini sangat berguna 
        dalam penelitian eksperimental untuk menguji efektivitas intervensi atau perlakuan.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-4">
        <h4 className="text-lg font-medium">Rumus T Test:</h4>
        <div className="bg-muted p-4 rounded-lg font-mono text-sm">
          t = dbar / (sd / sqrt(n))
        </div>
        <div className="text-sm text-muted-foreground space-y-1">
          <p>Dimana:</p>
          <p>• dbar = rata-rata selisih (post - pre)</p>
          <p>• sd = standar deviasi selisih</p>
          <p>• n = jumlah pasangan</p>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-lg font-medium">Hipotesis:</h4>
        <div className="space-y-3">
          <div className="p-3 bg-muted rounded">
            <div className="font-medium">H0 (Hipotesis Nol):</div>
            <div className="text-sm text-muted-foreground">mu_d = 0 (tidak ada perbedaan rata-rata)</div>
          </div>
          <div className="p-3 bg-muted rounded">
            <div className="font-medium">H1 (Hipotesis Alternatif):</div>
            <div className="text-sm text-muted-foreground">mu_d ≠ 0 (ada perbedaan rata-rata)</div>
          </div>
        </div>
      </div>
    </div>

    <div className="space-y-4">
      <h4 className="text-lg font-medium">Contoh Aplikasi:</h4>
      <div className="space-y-3">
        <div className="p-4 bg-muted/50 rounded-lg">
          <h5 className="font-medium mb-2">Contoh 1: Efektivitas Program Pelatihan</h5>
          <p className="text-sm text-muted-foreground">
            Membandingkan skor tes sebelum dan sesudah program pelatihan pada peserta yang sama.
          </p>
        </div>
        <div className="p-4 bg-muted/50 rounded-lg">
          <h5 className="font-medium mb-2">Contoh 2: Efektivitas Pengobatan</h5>
          <p className="text-sm text-muted-foreground">
            Membandingkan tekanan darah sebelum dan sesudah pemberian obat pada pasien yang sama.
          </p>
        </div>
      </div>
    </div>
  </div>
);

// Custom Advanced Guide for Paired Samples T Test
const PairedSamplesTTestAdvanced = () => (
  <div className="space-y-6">
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">Analisis Lanjutan Paired Samples T Test</h3>
      <p className="text-muted-foreground">
        Paired Samples T Test menyediakan informasi tambahan yang penting untuk analisis yang lebih mendalam.
      </p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-4">
        <h4 className="text-lg font-medium">Effect Size (Cohen's d):</h4>
        <div className="space-y-3">
          <div className="p-3 bg-muted rounded">
            <div className="font-medium">Rumus:</div>
            <div className="font-mono text-sm">d = dbar / sd</div>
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
            <div className="font-mono text-sm">CI = dbar ± t(α/2, df) × (sd/sqrt(n))</div>
          </div>
          <div className="text-sm text-muted-foreground">
            Confidence interval memberikan rentang nilai yang kemungkinan besar 
            mengandung rata-rata selisih populasi yang sebenarnya.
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
            <li>• Shapiro-Wilk Test pada selisih (d)</li>
            <li>• Kolmogorov-Smirnov Test untuk sampel besar</li>
            <li>• Q-Q Plot untuk visualisasi</li>
            <li>• Histogram untuk distribusi selisih</li>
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

// Custom Tips for Paired Samples T Test
const PairedSamplesTTestTips = () => (
  <div className="space-y-6">
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">Tips &amp; Trik Paired Samples T Test</h3>
      <p className="text-muted-foreground">
        Berikut adalah tips praktis untuk menggunakan Paired Samples T Test secara efektif.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-4">
        <h4 className="text-lg font-medium">Persiapan Data:</h4>
        <div className="space-y-3">
          <div className="p-3 bg-green-50 dark:bg-green-950/20 rounded border border-green-200 dark:border-green-800">
            <div className="font-medium text-green-900 dark:text-green-100">✓ Yang Harus Dilakukan:</div>
            <ul className="text-sm text-green-800 dark:text-green-200 space-y-1 mt-2">
              <li>• Pastikan data berpasangan dengan benar</li>
              <li>• Periksa missing values</li>
              <li>• Uji normalitas pada selisih</li>
              <li>• Identifikasi dan handle outliers</li>
              <li>• Pastikan urutan pengukuran konsisten</li>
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
              <li>• Perhatikan arah perubahan (positif/negatif)</li>
              <li>• Gunakan effect size untuk interpretasi praktis</li>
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
            <li>• Menggunakan data yang tidak berpasangan</li>
            <li>• Mengabaikan uji normalitas</li>
            <li>• Menggunakan sampel yang terlalu kecil</li>
            <li>• Tidak memeriksa outliers</li>
            <li>• Mengabaikan urutan pengukuran</li>
          </ul>
        </div>
      </div>
    </div>

    <div className="space-y-4">
      <h4 className="text-lg font-medium">Best Practices:</h4>
      <div className="p-4 bg-muted/50 rounded-lg">
        <ul className="text-sm space-y-2">
          <li>• <strong>Sample Size:</strong> Minimal 30 pasangan untuk normalitas yang baik</li>
          <li>• <strong>Significance Level:</strong> Gunakan α = 0.05 sebagai standar</li>
          <li>• <strong>Effect Size:</strong> Selalu laporkan Cohen's d</li>
          <li>• <strong>Confidence Interval:</strong> Gunakan CI 95%</li>
          <li>• <strong>Documentation:</strong> Catat semua asumsi dan keputusan</li>
        </ul>
      </div>
    </div>
  </div>
);

export const PairedSamplesTTest = () => {
  const tabs = [
    {
      id: 'quick-start',
      label: 'Quick Start',
      icon: TrendingUp,
      component: PairedSamplesTTestQuickStart
    },
    {
      id: 'basic',
      label: 'Panduan Dasar',
      icon: Calculator,
      component: PairedSamplesTTestBasic
    },
    {
      id: 'advanced',
      label: 'Analisis Lanjutan',
      icon: Target,
      component: PairedSamplesTTestAdvanced
    },
    {
      id: 'tips',
      label: 'Tips &amp; Trik',
      icon: CheckCircle,
      component: PairedSamplesTTestTips
    }
  ];

  return (
    <StandardizedGuideLayout
      title="Paired Samples T Test"
      description="Uji t sampel berpasangan digunakan untuk membandingkan rata-rata dua pengukuran pada subjek yang sama."
      tabs={tabs}
      defaultTab="quick-start"
    />
  );
};

export default PairedSamplesTTest;
