import React from 'react';
import 'katex/dist/katex.min.css';
import { BlockMath, InlineMath } from 'react-katex';

export const AlgorithmTab: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="prose max-w-none">
        <h3>Uji Dickey-Fuller</h3>
        <p>
          Uji Dickey-Fuller adalah uji menggunakan statistik uji tau (τ) untuk menguji kestasioneran, dengan bentuk umum rumus sebagai berikut.
        </p>
        <BlockMath math={'\\tau = \\dfrac{\\gamma}{\\operatorname{se}(\\gamma)}'} />
        <p>
          Nilai γ diperoleh dari koefisien slope dari persamaan berikut.
        </p>
        <BlockMath math={'\\Delta y_t = a_0 + \\gamma y_{t-1} + \\varepsilon_t'} />
        <p>
          Dengan demikian dapat dikatakan bahwa γ adalah koefisien slope data runtun waktu hasil regresi dari data differencing terhadap data runtun waktu satu periode sebelumnya.
        </p>

        <h3>Uji Augmented Dickey-Fuller</h3>
        <p>
          Augmented Dickey-Fuller adalah bentuk lebih kompleks dari uji Dickey-Fuller yang menambah faktor lag (p) data differencing ke dalam persamaan sebelumnya sehingga dapat ditulis seperti berikut.
        </p>
        <BlockMath math={'\\Delta y_t = a_0 + \\gamma y_{t-1} + \\sum_{i=1}^{p} \\beta_i \\Delta y_{t-i} + \\varepsilon_t'} />
        <p>
          Selain itu, uji hipotesis dari Uji Dickey-Fuller dan Uji Augmented Dickey-Fuller adalah sebagai berikut.
        </p>
        <ul>
          <li><InlineMath math={'H_0: \\gamma = 0'} /> (tidak stasioner)</li>
          <li><InlineMath math={'H_1: \\gamma < 0'} /> (stasioner)</li>
        </ul>
        <p>
          Pada penjelasan sebelumnya bentuk persamaan yang ditampilkan dalam uji ini masih satu jenis bentuk dari beberapa bentuk persamaan yang tersedia, berikut beberapa bentuk persamaan yang tersedia pada uji Dickey-Fuller dan Augmented Dickey-Fuller.
        </p>
        <h4>Persamaan Dickey-Fuller</h4>
        <ul>
          <li><strong>Persamaan tanpa konstanta</strong>
            <BlockMath math={'\\Delta y_t = \\gamma y_{t-1} + \\varepsilon_t'} />
          </li>
          <li><strong>Persamaan dengan konstanta</strong>
            <BlockMath math={'\\Delta y_t = a_0 + \\gamma y_{t-1} + \\varepsilon_t'} />
          </li>
          <li><strong>Persamaan dengan tren waktu</strong>
            <BlockMath math={'\\Delta y_t = a_0 + \\gamma y_{t-1} + a_2 t + \\varepsilon_t'} />
          </li>
        </ul>
        <h4>Persamaan Augmented Dickey-Fuller</h4>
        <ul>
          <li><strong>Persamaan tanpa konstanta</strong>
            <BlockMath math={'\\Delta y_t = \\gamma y_{t-1} + \\sum_{i=1}^{p} \\beta_i \\Delta y_{t-i} + \\varepsilon_t'} />
          </li>
          <li><strong>Persamaan dengan konstanta</strong>
            <BlockMath math={'\\Delta y_t = a_0 + \\gamma y_{t-1} + \\sum_{i=1}^{p} \\beta_i \\Delta y_{t-i} + \\varepsilon_t'} />
          </li>
          <li><strong>Persamaan dengan tren waktu</strong>
            <BlockMath math={'\\Delta y_t = a_0 + \\gamma y_{t-1} + a_2 t + \\sum_{i=1}^{p} \\beta_i \\Delta y_{t-i} + \\varepsilon_t'} />
          </li>
        </ul>
        <h3>Nilai Kritis dan Probabilitas</h3>
        <p>
          Selanjutnya dalam uji juga akan dihitung nilai kritis dan probabilitas yang metode penghitungan didasarkan pada jurnal MacKinnon, 1994.
        </p>
        <h4>Rumus Nilai Kritis</h4>
        <BlockMath math={'C(\\alpha) = \\beta_0 + \\dfrac{\\beta_1}{N} + \\dfrac{\\beta_2}{N^2} + \\dfrac{\\beta_3}{N^3}'} />
        <p>Keterangan:</p>
        <ul>
          <li>α = Nilai signifikansi</li>
        </ul>
        <h4>Tabel Nilai Kritis Mac Kinnon</h4>
        <table>
          <thead>
            <tr>
              <th>Persamaan</th>
              <th>α</th>
              <th>β₀</th>
              <th>β₁</th>
              <th>β₂</th>
              <th>β₃</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>tanpa konstanta</td>
              <td>0.01</td>
              <td>-2.2358</td>
              <td>-3.627</td>
              <td>0</td>
              <td>-</td>
            </tr>
            <tr>
              <td></td>
              <td>0.05</td>
              <td>-1.941</td>
              <td>-3.365</td>
              <td>31.223</td>
              <td>-</td>
            </tr>
            <tr>
              <td></td>
              <td>0.10</td>
              <td>-1.61682</td>
              <td>-2.714</td>
              <td>25.364</td>
              <td>-</td>
            </tr>
            <tr>
              <td>dengan konstanta</td>
              <td>0.01</td>
              <td>-3.43035</td>
              <td>-6.5393</td>
              <td>-16.786</td>
              <td>-79.433</td>
            </tr>
            <tr>
              <td></td>
              <td>0.05</td>
              <td>-2.8903</td>
              <td>-4.234</td>
              <td>-40.04</td>
              <td>-</td>
            </tr>
            <tr>
              <td></td>
              <td>0.10</td>
              <td>-2.56677</td>
              <td>-1.5384</td>
              <td>-2.809</td>
              <td>0</td>
            </tr>
            <tr>
              <td>dengan tren waktu</td>
              <td>0.01</td>
              <td>-3.95877</td>
              <td>-28.428</td>
              <td>-134.155</td>
              <td>-</td>
            </tr>
            <tr>
              <td></td>
              <td>0.05</td>
              <td>-3.41049</td>
              <td>-9.036</td>
              <td>-45.374</td>
              <td>-22.38</td>
            </tr>
            <tr>
              <td></td>
              <td>0.10</td>
              <td>-3.12705</td>
              <td>-2.5856</td>
              <td>-9.0531</td>
              <td>-</td>
            </tr>
          </tbody>
        </table>
        <h4>Rumus Nilai Probabilitas</h4>
        <BlockMath math={'p = \\phi(\\hat{y}_0 + \\hat{y}_1 \\tau + \\hat{y}_2 \\tau^2 + \\hat{y}_3 \\tau^3)'} />
        <p>Keterangan:</p>
        <ul>
          <li>ϕ = Cumulative Distribution Function Normal Standard</li>
          <li>τnc(1) = Persamaan tanpa konstanta satu variabel</li>
          <li>τc(1) = Persamaan dengan konstanta satu variabel</li>
          <li>τct(1) = Persamaan dengan tren waktu variabel</li>
        </ul>
        <h4>Tabel Mac Kinnon Probability Value untuk τ &lt; τ*</h4>
        <table>
          <thead>
            <tr>
              <th>Statistic</th>
              <th>ŷ₀</th>
              <th>ŷ₁</th>
              <th>ŷ₂ × 10²</th>
              <th>ŷ₃</th>
              <th>τ*</th>
              <th>tmin</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>τnc(1)</td>
              <td>0.6344</td>
              <td>1.2378</td>
              <td>3.2496</td>
              <td>-1.04</td>
              <td>-19.04</td>
            </tr>
            <tr>
              <td>τc(1)</td>
              <td>2.1659</td>
              <td>1.4412</td>
              <td>3.8269</td>
              <td>-1.61</td>
              <td>-18.83</td>
            </tr>
            <tr>
              <td>τct(1)</td>
              <td>3.2512</td>
              <td>1.6047</td>
              <td>4.9588</td>
              <td>-2.89</td>
              <td>-16.18</td>
            </tr>
          </tbody>
        </table>
        <h4>Tabel Mac Kinnon Probability Value untuk τ &gt; τ*</h4>
        <table>
          <thead>
            <tr>
              <th>Statistic</th>
              <th>ŷ₀</th>
              <th>ŷ₁ × 10</th>
              <th>ŷ₂ × 10</th>
              <th>ŷ₃ × 10²</th>
              <th>τ*</th>
              <th>tmax</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>τnc(1)</td>
              <td>0.4797</td>
              <td>9.3557</td>
              <td>-0.6999</td>
              <td>3.3066</td>
              <td>-1.04</td>
              <td>-</td>
            </tr>
            <tr>
              <td>τc(1)</td>
              <td>1.7339</td>
              <td>9.3202</td>
              <td>-1.2745</td>
              <td>-1.0368</td>
              <td>-1.61</td>
              <td>2.74</td>
            </tr>
            <tr>
              <td>τct(1)</td>
              <td>2.5261</td>
              <td>6.1654</td>
              <td>-3.7956</td>
              <td>-6.0285</td>
              <td>-2.89</td>
              <td>0.7</td>
            </tr>
          </tbody>
        </table>
        <h3>Uji Koefisien Regresi</h3>
        <p>
          Selanjutnya pengujian koefisien regresi hingga ukuran penyeleksian kriteria regresi juga ditampilkan dengan rumus sebagai berikut.
        </p>
        <ol>
          <li>
            <strong>Statistik uji-t</strong>
            <BlockMath math={'t_i = \\dfrac{\\beta_i}{\\operatorname{se}(\\beta_i)}'} />
          </li>
          <li>
            <strong>Nilai Probabilitas uji-t</strong>
            <BlockMath math={'p_i = 2 \\left[ 1 - F_t(|t_i|, \\mathrm{df}) \\right]'} />
          </li>
        </ol>
        <p>Keterangan:</p>
        <ul>
          <li>df = n-k</li>
          <li>β_i = Parameter ke-i</li>
          <li>se(β_i) = Standard error parameter ke-i</li>
          <li>p_i = Nilai probabilitas uji-t parameter ke-i</li>
          <li>t_i = Nilai statistik uji-t parameter ke-i</li>
          <li>F_t() = Cumulative Distribution Function Distribusi Student-T</li>
          <li>df = Derajat bebas</li>
          <li>n = Jumlah observasi data</li>
          <li>k = Jumlah parameter</li>
        </ul>
        <h3>Ukuran Penyeleksian Kriteria Regresi</h3>
        <ol>
          <li>
            <strong>Sum of Squared Residual (SSRes)</strong>
            <BlockMath math={'SS_{\\mathrm{Res}} = \\sum_{i=1}^{n} e_i^2 = \\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2'} />
            <p>Keterangan:</p>
            <ul>
              <li>y = Vektor variabel terikat (n x 1)</li>
              <li>X = Matriks variabel bebas (n x p)</li>
              <li>β̂ = Vektor estimasi parameter (p x l)</li>
            </ul>
          </li>
          <li>
            <strong>Standard Error of Regression</strong>
            <div>
              <BlockMath math={'\\sigma^2 \\approx \\dfrac{SS_{\\mathrm{Res}}}{n-k-1}'} />
              <span className="text-sm text-muted-foreground">untuk regresi linear berganda</span>
            </div>
            <div className="mt-2">
              <BlockMath math={'\\sigma^2 \\approx \\dfrac{SS_{\\mathrm{Res}}}{n-k}'} />
              <span className="text-sm text-muted-foreground">untuk persamaan tanpa konstanta</span>
            </div>
          </li>
          <li>
            <strong>Coefficient Determination (R²)</strong>
            <BlockMath math={'R^2 = 1 - \\dfrac{SS_{\\mathrm{Res}}}{SS_T}'} />
            <BlockMath math={'SS_T = \\sum_{i=1}^{n} (y_i - \\bar{y})^2'} />
          </li>
          <li>
            <strong>Coefficient Determination Adjusted (R²-adj)</strong>
            <BlockMath math={'R^2_{adj} = 1 - \\dfrac{SS_{\\mathrm{Res}}/(n-k-1)}{SS_T/(n-1)}'} />
          </li>
          <li>
            <strong>Log Likelihood</strong>
            <BlockMath math={'\\ln L(y, X, \\beta, \\sigma^2) = -\\dfrac{n}{2} \\ln(2\\pi) - n\\ln(\\sigma) - \\dfrac{1}{2\\sigma^2} SS_{\\mathrm{Res}}'} />
            <BlockMath math={'\\sigma^2 \\approx \\tilde{\\sigma}^2 = \\dfrac{SS_{\\mathrm{Res}}}{n}'} />
          </li>
          <li>
            <strong>F-Statistic</strong>
            <BlockMath math={'F_0 = \\dfrac{MS_R}{MS_{Res}}'} />
            <BlockMath math={'MS_R = \\dfrac{SS_R}{k}'} />
            <BlockMath math="SS_R = SS_T - SS_{Res}" />
          </li>
          <li>
            <strong>Probabilitas F-Statistic</strong>
            <BlockMath math={'p = 1 - P( F_0 > F_{\\alpha; k; n-k-1} )'} />
          </li>
          <li>
            <strong>Mean Dependent Variable</strong>
            <BlockMath math={'\\bar{y} = \\dfrac{1}{n} \\sum_{i=1}^{n} y_i'} />
          </li>
          <li>
            <strong>Standard Deviation Dependent Variable</strong>
            <BlockMath math={'\\mathrm{se}(y) = \\dfrac{ \\sum_{i=1}^{n} (y_i - \\bar{y}) }{ n-1 }'} />
          </li>
          <li>
            <strong>Akaike Info Criterion (AIC)</strong>
            <BlockMath math={'AIC = -2 \\ln L + 2p'} />
            <BlockMath math={'\\mathrm{Mean}(AIC) = \\dfrac{AIC}{n}'} />
            <p>Keterangan:</p>
            <ul>
              <li>ln L = Nilai log likelihood</li>
              <li>p = Jumlah parameter</li>
            </ul>
          </li>
          <li>
            <strong>Schwarz, Bayesian Criterion (SBC)</strong>
            <BlockMath math={'SBC = -2 \\ln L + p \\ln n'} />
            <BlockMath math={'\\mathrm{Mean}(SBC) = \\dfrac{SBC}{n}'} />
          </li>
          <li>
            <strong>Hannan-Quinn Criterion (HQC)</strong>
            <BlockMath math={'HQC = -2 \\ln L + 2p \\ln( \\ln n )'} />
            <BlockMath math={'\\mathrm{Mean}(HQC) = \\dfrac{HQC}{n}'} />
          </li>
          <li>
            <strong>Durbin-Watson Statistic</strong>
            <BlockMath math={'d = \\dfrac{ \\sum_{t=2}^{n} (e_t - e_{t-1})^2 }{ \\sum_{t=1}^{n} e_t^2 }'} />
            <BlockMath math={'e_t = y_t - \\hat{y}_t'} />
            <p>Keterangan:</p>
            <ul>
              <li>e_t = Residual observasi ke-t</li>
              <li>y_t = Data awal observasi ke-t</li>
              <li>ŷ_t = Data estimasi observasi ke-t</li>
            </ul>
          </li>
        </ol>
      </div>
    </div>
  );
};

export default AlgorithmTab;
