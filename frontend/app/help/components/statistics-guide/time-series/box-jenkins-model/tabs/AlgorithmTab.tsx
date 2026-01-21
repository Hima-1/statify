import React from 'react';
import { ConceptSection } from '../../../shared/StandardizedContentLayout';

export const AlgorithmTab: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="prose max-w-none">
        <h3>1. Inisiasi Parameter</h3>
        <h4>1.1. Parameter Intersep (μ)</h4>
        <p>Intersep diinisiasi dengan mengambil rata-rata dari data aktual:</p>
        <ConceptSection
          title="Intersep (μ)"
          concepts={[
            {
              title: 'Rumus Intersep',
              formula: '\\displaystyle \\mu = \\frac{1}{n} \\sum_{t=1}^{n} Y_t',
              description: 'Rata-rata data aktual.'
            }
          ]}
          className="mt-2"
        />
        <ul>
          <li><code>Y bar</code>: Mean Data Aktual</li>
          <li><code>Y_t</code>: Data Aktual Observasi ke-t</li>
          <li><code>n</code>: Jumlah Observasi Data Aktual</li>
        </ul>

        <hr className="my-6" />

        <h4>1.2. Inisialisasi Parameter AR – Algoritma Durbin-Levinson</h4>
        <p>Digunakan untuk menentukan parameter autoregresif (φ) secara rekursif berdasarkan kovarians data.</p>
        <ConceptSection
          title="Durbin–Levinson"
          concepts={[
            {
              title: 'Inisialisasi & Rekursi',
              formula:
                '\\displaystyle \\phi_{11} = \\frac{\\gamma(1)}{\\gamma(0)}\n' +
                '\\displaystyle v_0 = \\gamma(0)\n' +
                '\\displaystyle \\phi_{kk} = \\frac{\\gamma(k) - \\sum_{j=1}^{k-1} \\phi_{k-1, j}\\, \\gamma(k-j)}{v_{k-1}}\n' +
                '\\displaystyle v_k = v_{k-1} \\big(1 - \\phi_{kk}^2\\big)',
              description: 'Untuk k = 2..p dan j = 1..k−1.'
            }
          ]}
          className="mt-2"
        />
        <ConceptSection
          title="Fungsi Kovarians"
          concepts={[
            {
              title: 'γ(h)',
              formula: '\\displaystyle \\gamma(h) = \\frac{1}{n - \\lvert h \\rvert} \\sum_{t=1}^{n-\\lvert h \\rvert} \\big(Y_{t+\\lvert h \\rvert} - \\bar{Y}_n\\big) \\big(Y_t - \\bar{Y}_n\\big)',
              description: 'Kovarians sampel pada lag h.'
            }
          ]}
          className="mt-2"
        />
        <ul>
          <li><code>gamma hat(h)</code>: Kovarians data aktual</li>
          <li><code>phi_kk</code>: Autokorelasi parsial ke-k atau parameter AR ke-k</li>
          <li><code>p</code>: Jumlah parameter AR</li>
        </ul>

        <hr className="my-6" />

        <h4>1.3. Inisialisasi Parameter MA – Algoritma Innovation</h4>
        <p>Algoritma ini digunakan untuk mengestimasi parameter moving average (θ) dengan pendekatan kovarian dan rekursi.</p>
        <ConceptSection
          title="Algoritma Innovation"
          concepts={[
            {
              title: 'Inisialisasi & Rekursi',
              formula:
                '\\displaystyle v_0 = k(1,1)\n' +
                '\\displaystyle \\theta_{n,\\,n-k}(t) = \\frac{1}{v_k} \\big[ k(n+1,\\, k+1) - \\sum_{j=0}^{k-1} \\theta_{k,\\,k-j}\\, \\theta_{n,\\,n-j}\\, v_j \\big]\\n' +
                '\\displaystyle v_n = k(n+1,\\, n+1) - \\sum_{j=0}^{k-1} \\theta_{n,\\,n-j}^{2} \\; v_j',
              description: 'Untuk 0 ≤ k < n dan j = 0..k−1.'
            }
          ]}
          className="mt-2"
        />
        <ul>
          <li><code>theta_n,n-k</code>: Parameter MA ke-n,n-k</li>
          <li><code>n</code>: Jumlah parameter MA</li>
          <li><code>k(i,j)</code>: Kovarians data = gamma(|i-j|)</li>
        </ul>

        <h3>2. Estimasi Parameter – CSS + Optimasi</h3>
        <p>Parameter diestimasi dengan meminimalkan fungsi <i>Conditional Sum of Squares</i> (CSS) yang dinotasikan sebagai berikut:</p>
        <ConceptSection
          title="Fungsi Objektif CSS"
          concepts={[
            {
              title: 'CSS',
              formula: '\\displaystyle f = S_e(\\beta, \\mu) = \\sum_{t=1}^{n} e_t^2',
              description: 'Jumlah kuadrat residual bersyarat.'
            }
          ]}
          className="mt-2"
        />
        <ul>
          <li><code>beta</code>: Parameter model</li>
          <li><code>e_t</code>: Residual ke-t</li>
        </ul>
        <p>Rumus residual (eₜ) untuk setiap model dihitung sebagai berikut:</p>
        <ConceptSection
          title="Rumus Residual"
          concepts={[
            {
              title: 'Model AR',
              formula: '\\displaystyle e_t = (Y_t - \\mu) - \\sum_{i=1}^{p} \\phi_i \\big(Y_{t-i} - \\mu\\big)',
              description: 'Residual untuk model AR(p).'
            },
            {
              title: 'Model MA',
              formula: '\\displaystyle e_t = (Y_t - \\mu) + \\sum_{i=1}^{q} \\theta_i \\; e_{t-i}',
              description: 'Residual untuk model MA(q).'
            },
            {
              title: 'Model ARMA',
              formula: '\\displaystyle e_t = (Y_t - \\mu) - \\sum_{i=1}^{p} \\phi_i \\big(Y_{t-i} - \\mu\\big) + \\sum_{i=1}^{q} \\theta_i \\; e_{t-i}',
              description: 'Residual untuk model ARMA(p,q).'
            }
          ]}
          className="mt-2"
        />
        <p>Optimasi dilakukan dengan metode <strong>L-BFGS</strong> untuk menemukan parameter yang paling optimal.</p>

        <h3>3. Standard Error Estimasi</h3>
        <ConceptSection
          title="Standard Error"
          concepts={[
            {
              title: 'Intersep',
              formula: '\\displaystyle se(\\mu) = \\sqrt{\\operatorname{Var}(\\mu)}',
              description: 'Standard error dari intersep.'
            },
            {
              title: 'Parameter AR/MA',
              formula:
                '\\displaystyle \\operatorname{Var}(\\beta) = 2\\,\\sigma_e^{2} [H]^{-1}\\n' +
                '\\displaystyle se(\\beta) = \\sqrt{\\operatorname{Var}(\\beta)}',
              description: 'H adalah matriks Hessian dari fungsi CSS.'
            },
            {
              title: 'Relasi Tambahan',
              formula:
                '\\displaystyle \\sigma_e^{2} = \\frac{S_c(\\beta)}{df}\\n' +
                '\\displaystyle df = n - 2p - q - 1',
              description: 'Varians residual dan derajat bebas.'
            }
          ]}
          className="mt-2"
        />
        <ul>
          <li><code>Var(Y bar)</code>: [gamma_0 / n] * [1 + 2 * Σ (1 - k/n) * rho_k]</li>
          <li><code>rho_k</code>: Autokorelasi observasi ke-t</li>
          <li><code>gamma_k</code>: Autokovarians observasi ke-t, dapat dinotasikan juga sebagai gamma hat(k)</li>
          <li><code>gamma_0</code>: Varians data aktual</li>
        </ul>
        <p>Di mana matriks Hessian adalah turunan kedua dari fungsi CSS.</p>
        <ul>
          <li><code>S_c(β)</code>: Nilai Conditional Sum of Square (CSS) </li>
          <li><code>σₑ²</code>: Varians residual </li>
          <li><code>df</code>: Derajat bebas CSS </li>
        </ul>

        <h3>4. Uji Koefisien</h3>
        <ConceptSection
          title="Uji Koefisien"
          concepts={[
            {
              title: 'Statistik Uji-t',
              formula: '\\displaystyle t_i = \\frac{\\beta_i}{se(\\beta_i)}',
              description: 'Statistik uji untuk koefisien ke-i.'
            },
            {
              title: 'p-value',
              formula: '\\displaystyle p_i = 2\\,\\big(1 - F_t(\\lvert t_i \\rvert, \\; df) \\big)',
              description: 'Nilai probabilitas dua sisi.'
            }
          ]}
          className="mt-2"
        />
        <ul>
          <li><code>beta_i</code>: Parameter ke-i</li>
          <li><code>se(beta_i)</code>: Standard error parameter ke-i</li>
          <li><code>p_i</code>: Nilai probabilitas uji t parameter ke-i</li>
          <li><code>t_i</code>: Nilai statistik uji t parameter ke-i</li>
          <li><code>F_t()</code>: Cumulative Distribution Function Distribusi Student-T</li>
          <li><code>df</code>: Derajat bebas</li>
          <li><code>n</code>: Jumlah observasi data</li>
          <li><code>k</code>: Jumlah parameter</li>
        </ul>

        <h3>5. Ukuran Penyeleksian Model</h3>
        <ConceptSection
          title="Kriteria Pemilihan Model"
          concepts={[
            {
              title: 'Sum of Squared Residuals (SSRes)',
              formula: '\\displaystyle SSRes = \\sum_{t=1}^{n} e_t^2',
              description: 'Jumlah kuadrat residual (e_t) sebagai ukuran total error.'
            },
            {
              title: 'Standard Error of Regression',
              formula: '\\displaystyle \\sigma = \\sqrt{\\frac{SSRes}{n - p - q - 1}}',
              description: 'Perkiraan standar error regresi.'
            },
            {
              title: 'Log Likelihood',
              formula: '\\displaystyle \\ln(L) = -\\frac{n}{2} \\ln(2\\pi) - n\\ln(\\sigma) - \\frac{1}{2\\sigma^2} SSRes',
              description: 'Log-likelihood untuk residual Gaussian.'
            },
            {
              title: 'Akaike Info Criterion (AIC)',
              formula: '\\displaystyle AIC = -2 \\ln(L) + 2p',
              description: 'Kriteria Akaike; nilai lebih kecil menunjukkan model lebih baik.'
            },
            {
              title: 'Schwarz Bayesian Criterion (SBC/BIC)',
              formula: '\\displaystyle SBC = -2 \\ln(L) + p \\ln(n)',
              description: 'Bayesian Information Criterion; penalti lebih kuat untuk kompleksitas.'
            },
            {
              title: 'Hannan-Quinn Criterion (HQC)',
              formula: '\\displaystyle HQC = -2 \\ln(L) + 2p \\ln(\\ln(n))',
              description: 'Kriteria Hannan–Quinn; alternatif AIC/BIC.'
            },
            {
              title: 'Durbin–Watson Statistic',
              formula: '\\displaystyle d = \\frac{\\sum_{t=2}^{n} (e_t - e_{t-1})^{2}}{\\sum_{t=1}^{n} e_t^{2}}',
              description: 'Mendeteksi autokorelasi residual.'
            }
          ]}
          className="mt-4"
        />
        <div className="p-4 bg-muted border rounded-md mt-4 text-sm text-muted-foreground">
          <p className="font-medium mb-2">Keterangan:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><code>e_t</code>: Residual observasi ke-t</li>
            <li><code>y_t</code>: Data awal observasi ke-t</li>
            <li><code>ŷ_t</code>: Data estimasi observasi ke-t</li>
          </ul>
        </div>

        <h3>6. Forecasting</h3>
        <ConceptSection
          title="Peramalan"
          concepts={[
            {
              title: 'Tanpa Diferensiasi (ARIMA(p,0,q))',
              formula: '\\displaystyle Y_t = \\mu + \\sum_{i=1}^{p} \\phi_i Y_{t-i} - \\sum_{i=1}^{q} \\theta_i e_{t-i}',
              description: 'Peramalan tanpa diferensiasi.'
            },
            {
              title: 'Diferensiasi Satu Kali (ARIMA(p,1,q))',
              formula: '\\displaystyle Y_t = \\mu + (1+\\phi_1)Y_{t-1} - \\sum_{i=2}^{p} (\\phi_{i-1} - \\phi_i) Y_{t-i} - \\phi_p Y_{t-p-1} - \\sum_{i=1}^{q} \\theta_i e_{t-i}',
              description: 'Peramalan dengan diferensiasi satu kali.'
            },
            {
              title: 'Diferensiasi Dua Kali (ARIMA(p,2,q))',
              formula: '\\displaystyle Y_t = \\mu + (2+\\phi_1)Y_{t-1} + (\\phi_2 - 2\\phi_1 + 1)Y_{t-2} + \\cdots - \\sum_{i=1}^{q} \\theta_i e_{t-i}',
              description: 'Peramalan dengan diferensiasi dua kali.'
            }
          ]}
          className="mt-4"
        />

        <h3>7. Evaluasi Forecasting</h3>
        <ConceptSection
          title="Ukuran Error Peramalan"
          concepts={[
            {
              title: 'Mean Square Error (MSE)',
              formula: '\\displaystyle \\mathrm{MSE} = \\frac{1}{n} \\sum_{t=1}^{n} (Y_t - F_t)^2',
              description: 'Rata-rata kuadrat error.'
            },
            {
              title: 'Root Mean Square Error (RMSE)',
              formula: '\\displaystyle \\mathrm{RMSE} = \\sqrt{\\mathrm{MSE}}',
              description: 'Akar dari MSE (skala asli).'
            },
            {
              title: 'Mean Absolute Error (MAE)',
              formula: '\\displaystyle \\mathrm{MAE} = \\frac{1}{n} \\sum_{t=1}^{n} \\lvert Y_t - F_t \\rvert',
              description: 'Rata-rata absolut error.'
            },
            {
              title: 'Mean Percentage Error (MPE)',
              formula: '\\displaystyle \\mathrm{MPE} = \\frac{1}{n} \\sum_{t=1}^{n} \\left( \\frac{Y_t - F_t}{Y_t} \\right) \\times 100',
              description: 'Rata-rata persen error.'
            },
            {
              title: 'Mean Absolute Percentage Error (MAPE)',
              formula: '\\displaystyle \\mathrm{MAPE} = \\frac{1}{n} \\sum_{t=1}^{n} \\left\\lvert \\frac{Y_t - F_t}{Y_t} \\right\\rvert \\times 100',
              description: 'Rata-rata persen error absolut.'
            }
          ]}
          className="mt-4"
        />
        <div className="p-4 bg-muted border rounded-md mt-4 text-sm text-muted-foreground">
          <p className="font-medium mb-2">Keterangan:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><code>n</code>: Jumlah Periode Data</li>
            <li><code>Y_t</code>: Data Awal Periode ke-t</li>
            <li><code>F_t</code>: Data Hasil Peramalan (Forecasting) ke-t</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AlgorithmTab;
