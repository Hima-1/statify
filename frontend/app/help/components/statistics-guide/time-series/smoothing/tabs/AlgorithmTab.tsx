import React from 'react';
import { ConceptSection } from '../../../shared/StandardizedContentLayout';

export const AlgorithmTab: React.FC = () => {
  return (
    <div className="prose max-w-none">
      <h3>Metode Smoothing</h3>
      <ol>
        <li>
          <h4>Simple Moving Average</h4>
          <p>
            Simple Moving Average merata-ratakan sejumlah data dalam rentang tertentu untuk meramal data di masa mendatang.
          </p>
          <ConceptSection
            title="Rumus"
            concepts={[
              {
                title: 'Simple Moving Average',
                formula: '\\displaystyle M_t = \\hat{Y}_{t+1} = \\frac{1}{d} \\sum_{i=0}^{d-1} Y_{t-i}',
                description: 'Merata-ratakan d data terakhir; ramalan satu langkah ke depan menggunakan M_t.'
              }
            ]}
            className="mt-2"
          />
          <p>
            Keterangan:
            <br />
            - M_t = Nilai moving average periode ke-t
            <br />
            - Ŷ_t+1 = Data ramalan satu periode selanjutnya setelah t
            <br />
            - Y_t = Data awal periode ke-t
            <br />
            - d = Jumlah jarak yang digunakan untuk menghitung rata-rata (average)
            <br />
            - n = Jumlah periode data
          </p>
        </li>
        <li>
          <h4>Double Moving Average</h4>
          <p>
            Double Moving Average melakukan moving average dua kali, lalu menghitung komponen level dan tren.
          </p>
          <ConceptSection
            title="Rumus"
            concepts={[
              {
                title: 'Double Moving Average',
                formula: "\\displaystyle M_t = \\frac{1}{d} \\sum_{i=0}^{d-1} Y_{t-i}\\n" +
                  "\\displaystyle M'_t = \\frac{1}{d} \\sum_{i=0}^{d-1} M_{t-i}\\n" +
                  "\\displaystyle a_t = 2M_t - M'_t\\n" +
                  "\\displaystyle b_t = \\frac{2}{d-1}(M_t - M'_t)\\n" +
                  "\\displaystyle \\hat{Y}_{t+p} = a_t + b_t p",
                description: 'Moving average dua kali untuk menangkap tren linear sederhana.'
              }
            ]}
            className="mt-2"
          />
          <p>
            Keterangan:
            <br />
            - M_t = Nilai moving average pertama periode ke-t
            <br />
            - M'_t = Nilai moving average kedua periode ke-t
            <br />
            - a_t = Nilai selisih antara dua moving average periode ke-t
            <br />
            - b_t = Nilai perubahan atau gradien antara moving average periode ke-t
            <br />
            - Ŷ_t+p = Data ramalan p periode selanjutnya setelah t
            <br />
            - Y_t = Data awal periode ke-t
            <br />
            - d = Jumlah jarak yang digunakan untuk menghitung rata-rata (average)
          </p>
        </li>
        <li>
          <h4>Simple Exponential Smoothing</h4>
          <p>
            Simple Exponential Smoothing menggunakan pembobotan nilai sekarang dan ramalan sebelumnya (satu parameter \n            smoothing \\alpha).
          </p>
          <ConceptSection
            title="Rumus"
            concepts={[
              {
                title: 'Simple Exponential Smoothing',
                formula: '\\displaystyle \\hat{Y}_{t+1} = \\alpha Y_t + (1-\\alpha) \\hat{Y}_t',
                description: 'Pembobotan eksponensial dengan satu parameter smoothing (\\alpha).'
              }
            ]}
            className="mt-2"
          />
          <p>
            Keterangan:
            <br />
            - Ŷ_t+1 = Data ramalan baru satu periode selanjutnya
            <br />
            - α = Konstanta smoothing (0 &lt; α &lt; 1)
            <br />
            - Y_t = Data awal periode ke-t
          </p>
        </li>
        <li>
          <h4>Double Exponential Smoothing</h4>
          <p>
            Double Exponential Smoothing (Brown) menggunakan dua smoothing bertingkat untuk menangkap tren.
          </p>
          <ConceptSection
            title="Rumus"
            concepts={[
              {
                title: 'Double Exponential Smoothing (Brown)',
                formula: '\\displaystyle A_t = \\alpha Y_t + (1-\\alpha)A_{t-1}\\n' +
                  "\\displaystyle A'_t = \\alpha A_t + (1-\\alpha)A'_{t-1}\\n" +
                  "\\displaystyle a_t = 2A_t - A'_t\\n" +
                  "\\displaystyle b_t = \\frac{\\alpha}{1-\\alpha}(A_t - A'_t)\\n" +
                  '\\displaystyle \\hat{Y}_{t+p} = a_t + b_t p',
                description: 'Metode Brown dengan dua smoothing bertingkat untuk menangkap tren.'
              }
            ]}
            className="mt-2"
          />
          <p>
            Keterangan:
            <br />
            - A_t = Nilai exponential smoothing pertama periode ke-t
            <br />
            - A'_t = Nilai exponential smoothing kedua periode ke-t
            <br />
            - a_t = Nilai selisih antara dua exponential smoothing periode ke-t
            <br />
            - b_t = Nilai perubahan atau gradien antara exponential smoothing periode ke-t
            <br />
            - Ŷ_t+p = Data ramalan p periode selanjutnya setelah t
            <br />
            - Y_t = Data awal periode ke-t
            <br />
            - α = Konstanta smoothing (0 &lt; α &lt; 1)
          </p>
        </li>
        <li>
          <h4>Holt's Exponential Smoothing</h4>
          <p>
            Holt menggunakan dua parameter: level (\\alpha) dan tren (\\beta).
          </p>
          <ConceptSection
            title="Rumus"
            concepts={[
              {
                title: "Holt's Exponential Smoothing",
                formula: '\\displaystyle A_t = \\alpha Y_t + (1-\\alpha)(A_{t-1} + T_{t-1})\\n' +
                  '\\displaystyle T_t = \\beta(A_t - A_{t-1}) + (1-\\beta)T_{t-1}\\n' +
                  '\\displaystyle \\hat{Y}_{t+p} = A_t + pT_t',
                description: 'Dua parameter: level (\\alpha) dan tren (\\beta).'
              }
            ]}
            className="mt-2"
          />
          <p>
            Keterangan:
            <br />
            - A_t = Nilai exponential smoothing periode ke-t
            <br />
            - T_t = Nilai estimasi tren periode ke-t
            <br />
            - Ŷ_t+p = Data ramalan p periode selanjutnya setelah t
            <br />
            - Y_t = Data awal periode ke-t
            <br />
            - α = Konstanta smoothing (0 &lt; α &lt; 1)
            <br />
            - β = Konstanta tren (0 &lt; β &lt; 1)
          </p>
        </li>
        <li>
          <h4>Winter's Exponential Smoothing</h4>
          <p>
            Winter menambahkan komponen musiman (\\gamma) dan panjang musim L.
          </p>
          <ConceptSection
            title="Rumus Utama"
            concepts={[
              {
                title: "Winter's Exponential Smoothing",
                formula: '\\displaystyle A_t = \\alpha \\left( \\frac{Y_t}{S_{t-L}} \\right) + (1-\\alpha)(A_{t-1} + T_{t-1})\\n' +
                  '\\displaystyle T_t = \\beta(A_t - A_{t-1}) + (1-\\beta)T_{t-1}\\n' +
                  '\\displaystyle S_t = \\gamma \\left( \\frac{Y_t}{A_t} \\right) + (1-\\gamma) S_{t-L}\\n' +
                  '\\displaystyle \\hat{Y}_{t+p} = (A_t + pT_t) S_{t-L+p}',
                description: 'Menggabungkan level (A_t), tren (T_t), dan musiman (S_t) untuk peramalan.'
              }
            ]}
            className="mt-2"
          />
          <p>
            Dikarenakan penghitungan menggunakan panjang periode musim maka untuk nilai awal yang periodenya kurang dari periode musim (t &lt; L) perlu dilakukan inisiasi sebagai berikut.
          </p>
          <ConceptSection
            title="Inisialisasi (t ≤ L)"
            concepts={[
              {
                title: 'Nilai Awal',
                formula: '\\displaystyle A_1 = Y_1\\n\\displaystyle T_1 = 0.0\\n\\displaystyle S_1 = 1.0',
                description: 'Inisialisasi level, tren, dan musiman ketika t pertama.'
              }
            ]}
            className="mt-2"
          />
          <p>
            Untuk periode t &gt; 1 dan t &lt; L:
          </p>
          <ConceptSection
            title="Untuk 1 < t < L"
            concepts={[
              {
                title: 'Formula Saat t awal',
                formula: '\\displaystyle A_t = \\alpha \\left( \\frac{Y_t}{1.0} \\right) + (1-\\alpha)(A_{t-1} + T_{t-1})\\n' +
                  '\\displaystyle T_t = \\beta(A_t - A_{t-1}) + (1-\\beta) T_{t-1}\\n' +
                  '\\displaystyle S_t = \\gamma \\left( \\frac{Y_t}{A_t} \\right) + (1-\\gamma) \\cdot 1.0',
                description: 'Aturan khusus sebelum siklus musiman lengkap.'
              }
            ]}
            className="mt-2"
          />
          <p>
            Keterangan:
            <br />
            - A_t = Nilai exponential smoothing periode ke-t
            <br />
            - T_t = Nilai estimasi tren periode ke-t
            <br />
            - S_t = Nilai estimasi musim periode ke-t
            <br />
            - Ŷ_t+p = Data ramalan p periode selanjutnya setelah t
            <br />
            - Y_t = Data awal periode ke-t
            <br />
            - α = Konstanta smoothing (0 &lt; α &lt; 1)
            <br />
            - β = Konstanta tren (0 &lt; β &lt; 1)
            <br />
            - γ = Konstanta musim (0 &lt; γ &lt; 1)
            <br />
            - L = Panjang periode musim
          </p>
        </li>
      </ol>

      <h3>Evaluasi Smoothing</h3>
      <p>
        Hasil peramalan dievaluasi menggunakan indikator berikut.
      </p>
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
        className="mt-2"
      />
      <p>
        Keterangan:
        <br />
        - n = Jumlah periode data
        <br />
        - Y_t = Data awal periode ke-t
        <br />
        - F_t = Data hasil peramalan (forecasting) ke-t
      </p>
    </div>
  );
};
