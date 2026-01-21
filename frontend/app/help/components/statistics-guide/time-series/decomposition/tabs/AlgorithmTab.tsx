import React from 'react';
import { ConceptSection } from '../../../shared/StandardizedContentLayout';

export const AlgorithmTab: React.FC = () => {
  return (
    <div className="prose max-w-none">
      <h3>Algoritma Dekomposisi</h3>
      <p>
        Pada modul ini, fitur dekomposisi menggunakan metode dekomposisi klasik.
      </p>

      <h4>1. Tahapan Multiplicative Decomposition</h4>
      <p>Berikut tahapan dekomposisi data runtun waktu bentuk multiplikatif:</p>
      <ol>
        <li>
          <strong>Menghitung Moving Average</strong>
          <p>
            Pada tahap ini, data akan dimuluskan (smoothing) menggunakan teknik simple moving average jika periode data ganjil dan centered moving average jika periode data genap. Proses ini bertujuan untuk menghilangkan komponen trend-cycle pada data sementara waktu sebagai persiapan perhitungan komponen seasonal.
          </p>
          <ConceptSection
            title="Moving Average"
            concepts={[
              {
                title: 'Ganjil',
                formula: '\\displaystyle TC^{\\mathrm{tmp}}_t = \\frac{1}{p} \\sum_{i=k-t-1}^{p+t} Y_i',
                description: 'Simple moving average untuk periode musim ganjil.'
              },
              {
                title: 'Genap',
                formula: '\\displaystyle TC^{\\mathrm{tmp}}_t = \\frac{1}{2} \\[ \\frac{1}{p} \\sum_{i=k-t-1}^{p+t} Y_i + \\frac{1}{p} \\sum_{i=k-t}^{p+t+1} Y_i \\]',
                description: 'Centered moving average untuk periode musim genap.'
              }
            ]}
            className="mt-2"
          />
          <p>
            Keterangan:
            <br />
            - TCtmp_t = Komponen trend-cycle sementara periode ke-t
            <br />
            - p = Periode musim data
            <br />
            - Y_i = Data periode ke-i
            <br />
            - k = p/2
          </p>
        </li>
        <li>
          <strong>Menghitung Komponen Seasonal</strong>
          <p>
            Setelah menghitung moving average, selanjutnya dihitung rasio data asli terhadap moving average untuk mendapatkan komponen seasonal sementara.
          </p>
          <ConceptSection
            title="Rasio terhadap Trend-Cycle"
            concepts={[
              {
                title: 'Seasonal Sementara',
                formula: '\\displaystyle Y^{\\mathrm{wtc}}_t = \\frac{Y_t}{TC_t}',
                description: 'Rasio data asli terhadap trend-cycle.'
              }
            ]}
            className="mt-2"
          />
          <p>
            Keterangan:
            <br />
            - Ywtc_t = Rasio data asli terhadap trend-cycle
            <br />
            - Y_t = Data asli periode ke-t
            <br />
            - TC_t = Komponen trend-cycle sementara periode ke-t
          </p>
        </li>
      </ol>

      <h4>2. Tahapan Additive Decomposition</h4>
      <p>
        Tahapan dekomposisi data runtun waktu bentuk aditif hampir sama dengan multiplikatif, namun menggunakan operasi pengurangan.
      </p>
      <ol>
        <li>
          <strong>Menghitung Moving Average</strong>
          <p>
            Tahap ini sama dengan metode multiplikatif, yaitu menggunakan moving average untuk mendapatkan komponen trend-cycle.
          </p>
        </li>
        <li>
          <strong>Menghitung Komponen Seasonal</strong>
          <p>
            Perbedaannya adalah rasio data asli terhadap moving average dihitung dengan operasi pengurangan.
          </p>
          <ConceptSection
            title="Selisih terhadap Trend-Cycle"
            concepts={[
              {
                title: 'Seasonal Sementara (Aditif)',
                formula: '\\displaystyle Y^{\\mathrm{wtc}}_t = Y_t - TC_t',
                description: 'Selisih data asli terhadap trend-cycle.'
              }
            ]}
            className="mt-2"
          />
          <p>
            Keterangan:
            <br />
            - Ywtc_t = Selisih data asli terhadap trend-cycle
            <br />
            - Y_t = Data asli periode ke-t
            <br />
            - TC_t = Komponen trend-cycle sementara periode ke-t
          </p>
        </li>
      </ol>

      <h4>3. Menyelesaikan Dekomposisi dan Peramalan</h4>
      <p>
        Setelah mendapatkan komponen seasonal sementara, selanjutnya dihitung komponen seasonal yang sebenarnya (SC_t), komponen trend-cycle (TC_t), komponen irregular (IC_t), dan nilai peramalan (F_t).
      </p>
      <ol>
        <li>
          <strong>Normalisasi Komponen Seasonal</strong>
          <ConceptSection
            title="Indeks Musiman"
            concepts={[
              {
                title: 'Seasonal Index (SI_i)',
                formula: '\\displaystyle SI_i = \\frac{1}{d} \\sum Y^{\\mathrm{wtc}}',
                description: 'Rata-rata komponen tanpa trend-cycle per musim.'
              }
            ]}
            className="mt-2"
          />
          <p>
            Keterangan:
            <br />
            - SI_i = Indeks Musiman (Seasonal Index) untuk musim ke-i
            <br />
            - d = Jumlah siklus musiman
            <br />
            - Ywtc = Komponen data tanpa trend-cycle
          </p>
        </li>
        <li>
          <strong>Komponen Trend-Cycle</strong>
          <ConceptSection
            title="Trend-Cycle"
            concepts={[
              {
                title: 'Komponen Trend-Cycle',
                formula: '\\displaystyle TC_t = Y_t - SC_t',
                description: 'Menghilangkan komponen seasonal dari data.'
              }
            ]}
            className="mt-2"
          />
          <p>
            Keterangan:
            <br />
            - TC_t = Komponen trend-cycle periode ke-t
            <br />
            - Y_t = Data asli periode ke-t
            <br />
            - SC_t = Komponen seasonal periode ke-t
          </p>
        </li>
        <li>
          <strong>Komponen Irregular</strong>
          <ConceptSection
            title="Irregular"
            concepts={[
              {
                title: 'Komponen Irregular',
                formula: '\\displaystyle IC_t = Y_t - TC_t - SC_t',
                description: 'Sisa setelah mengurangi trend-cycle dan seasonal.'
              }
            ]}
            className="mt-2"
          />
          <p>
            Keterangan:
            <br />
            - IC_t = Komponen irregular periode ke-t
            <br />
            - Y_t = Data asli periode ke-t
            <br />
            - TC_t = Komponen trend-cycle periode ke-t
            <br />
            - SC_t = Komponen seasonal periode ke-t
          </p>
        </li>
        <li>
          <strong>Peramalan (Forecasting)</strong>
          <p>
            Pada tahapan ini, komponen seasonal dan trend-cycle akan digabungkan untuk memperoleh hasil peramalan.
          </p>
          <ConceptSection
            title="Rumus Forecasting"
            concepts={[
              {
                title: 'Aditif',
                formula: '\\displaystyle F_t = TC_t + SC_t',
                description: 'Menjumlahkan komponen trend-cycle dan seasonal.'
              },
              {
                title: 'Multiplikatif',
                formula: '\\displaystyle F_t = TC_t \\cdot SC_t',
                description: 'Mengalikan komponen trend-cycle dan seasonal.'
              }
            ]}
            className="mt-2"
          />
          <p>
            Keterangan:
            <br />
            - F_t = Hasil peramalan (forecasting) periode ke-t
            <br />
            - TC_t = Komponen trend-cycle periode ke-t
            <br />
            - SC_t = Komponen seasonal periode ke-t
          </p>
        </li>
      </ol>

      <h3>Evaluasi Forecasting</h3>
      <p>
        Pada tahapan ini, hasil peramalan data akan dievaluasi menggunakan beberapa indikator berikut.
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
