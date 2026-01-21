import React from 'react';
import { IntroSection } from '../../../shared/StandardizedContentLayout';

export const OverviewTab: React.FC = () => {
  return (
    <div className="space-y-6">
      <IntroSection
        title="Ringkasan"
        description="Statify menghitung autokorelasi dan autokorelasi parsial sebagai dasar dalam identifikasi orde AR dan MA, serta menyertakan statistik uji Ljung-Box untuk evaluasi."
        variant="info"
      />

      <div className="prose max-w-none">
        <h3>Deskripsi</h3>
        <p>
          Jika pada materi pengantar statistik korelasi adalah alat ukur yang digunakan untuk melihat kekuatan hubungan antara dua variabel, namun pada data runtun waktu analisis univariat, perbandingannya dilakukan terhadap variabel yang sama tetapi pada periode waktu yang berbeda, yang disebut autokorelasi. Ukuran ini sering digunakan untuk menentukan parameter orde AR (Autoregressive) dan MA (Moving Average) dalam model Box-Jenkins (ARIMA). Autokorelasi juga sering digunakan bersamaan dengan autokorelasi parsial (partial autocorrelation) untuk mengidentifikasi hubungan kondisional setiap data runtun waktu antar periode.
        </p>
      </div>
    </div>
  );
};

export default OverviewTab;
