import React from 'react';
import { IntroSection } from '../../../shared/StandardizedContentLayout';

export const OverviewTab: React.FC = () => {
  return (
    <div className="space-y-6">
      <IntroSection
        title="Ringkasan"
        description="Unit Root Test adalah suatu uji untuk memeriksa kestasioneran data runtun waktu. Uji ini penting dilakukan karena untuk analisis lanjutan dan pemodelan data runtun waktu harus memenuhi asumsi stasioneritas. Terdapat beberapa metode: Augmented Dickey-Fuller, Phillips-Peron, dan Kwiatkowski-Phillips-Schmidt-Shin. Pada modul ini difokuskan pada uji Dickey-Fuller dan Augmented Dickey-Fuller."
        variant="info"
      />

      <div className="prose max-w-none">
        <h3>Deskripsi</h3>
        <p>
          Penjelasan rinci mengenai cara Statify melakukan uji unit root, termasuk uji Dickey-Fuller dan Augmented Dickey-Fuller.
        </p>
      </div>
    </div>
  );
};

export default OverviewTab;
