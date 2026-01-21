import React from 'react';
import { ConceptSection } from '../../../shared/StandardizedContentLayout';
import { Sigma, ActivitySquare, CircleDot } from 'lucide-react';

export const AlgorithmTab: React.FC = () => {
  return (
    <div className="space-y-6">
      <ConceptSection
        title="1. Autokorelasi"
        icon={Sigma}
        concepts={[
          {
            title: 'Sampel Autokorelasi (rk)',
            formula: '\\displaystyle r_k = \\dfrac{\\sum (Y_t - \\bar{Y})(Y_{t+k} - \\bar{Y})}{\\sum (Y_t - \\bar{Y})^2}',
            description: 'n = jumlah periode data; rk = sampel autokorelasi lag ke-k; Yt = data periode ke-t; Ȳ = rata-rata data',
            color: 'blue'
          },
          {
            title: 'Standard Error Sampel Autokorelasi',
            formula: '\\operatorname{Var}(r_k) = \\dfrac{1}{n}\\left(1 + 2 \\sum_{i=1}^{q} r_i\\right)',
            description: 'var(rk) = varians sampel autokorelasi lag ke-k; q = jumlah lag',
            color: 'emerald'
          }
        ]}
      />

      <ConceptSection
        title="2. Statistik Uji Ljung-Box (Qk)"
        icon={ActivitySquare}
        concepts={[
          {
            title: 'Rumus',
            formula: '\\displaystyle Q_k = n(n + 2) \\sum_{i=1}^{k} \\dfrac{r_i^2}{n - i}',
            description: 'Qk = statistik uji Ljung-Box pada lag ke-k; Distribusi: Qk ~ χ²(k - p - d)',
            color: 'purple'
          }
        ]}
      />

      <ConceptSection
        title="3. Autokorelasi Parsial"
        icon={CircleDot}
        concepts={[
          {
            title: 'Sampel Autokorelasi Parsial (ϕ̂kk)',
            formula: `\\hat{\\phi}_{11} = r_1\n\\hat{\\phi}_{22} = \\dfrac{r_2 - r_1^2}{1 - r_1^2}\n\\hat{\\phi}_{kk} = \\dfrac{r_k - \\sum_{j=1}^{k-1} \\hat{\\phi}_{k-1, j}\\, r_{k-j}}{1 - \\sum_{j=1}^{k-1} \\hat{\\phi}_{k-1, j}\\, r_j}`,
            description: 'Estimasi dilakukan rekursif. Asumsi: model AR(p) dengan p ≤ k-1 (Quenouille, 1949).',
            color: 'orange'
          },
          {
            title: 'Standard Error Sampel Autokorelasi Parsial',
            formula: '\\operatorname{Var}(\\hat{\\phi}_{kk}) \\approx \\dfrac{1}{n}',
            description: 'Perkiraan untuk n besar di bawah asumsi white-noise.',
            color: 'red'
          }
        ]}
      />

      <div className="p-6 bg-card border border-border rounded-lg shadow-sm">
        <h3 className="text-lg font-semibold mb-3 text-foreground">4. Nilai Batas Bartlett</h3>
        <ul className="list-disc pl-6 text-sm text-muted-foreground space-y-2">
          <li>Autokorelasi: rk ± Zα/2 × se(rk)</li>
          <li>Autokorelasi Parsial: ϕ̂kk ± Zα/2 × se(ϕ̂kk)</li>
        </ul>
      </div>
    </div>
  );
};

export default AlgorithmTab;
