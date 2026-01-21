import React from 'react';
import { IntroSection } from '../../../shared/StandardizedContentLayout';

export const OverviewTab: React.FC = () => {
  return (
    <div className="space-y-6">
      <IntroSection
        title="Ringkasan"
        description="Statify mengimplementasikan model ARIMA menggunakan tahapan Box-Jenkins: inisialisasi parameter (Durbin-Levinson & Innovation), estimasi dengan CSS dan optimasi L-BFGS, serta evaluasi model berdasarkan berbagai ukuran statistik."
        variant="info"
      />

      <div className="prose max-w-none">
        <h3>Deskripsi</h3>
        <p>
          Penjelasan rinci mengenai proses estimasi parameter, evaluasi model, dan forecasting dengan pendekatan Box-Jenkins (ARIMA).
        </p>
      </div>
    </div>
  );
};

export default OverviewTab;
