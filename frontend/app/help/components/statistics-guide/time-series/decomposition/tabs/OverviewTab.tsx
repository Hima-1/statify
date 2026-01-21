import React from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { HelpCircle } from 'lucide-react';
import { ConceptSection } from '../../../shared/StandardizedContentLayout';

export const OverviewTab: React.FC = () => {
  return (
    <div className="prose max-w-none">
      <Alert className="mb-6 bg-blue-50 border-blue-100 text-blue-800">
        <div className="flex">
          <HelpCircle className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
          <div>
            <AlertTitle className="text-blue-800 font-medium mb-1">Deskripsi</AlertTitle>
            <AlertDescription className="text-blue-700">
              Decomposition (Dekomposisi) adalah suatu teknik peramalan data runtun waktu dengan memisahkan data runtun waktu menjadi empat komponen, di antaranya adalah komponen trend, cyclical, seasonal, dan irregular.
            </AlertDescription>
          </div>
        </div>
      </Alert>

      <h3>Komponen Dekomposisi</h3>
      <ul>
        <li><strong>Komponen Trend:</strong> Komponen data runtun waktu yang menggambarkan suatu pola garis trend.</li>
        <li><strong>Komponen Seasonal:</strong> Komponen data runtun waktu yang menggambarkan pola dalam kurun waktu tertentu yang terjadi secara berulang, biasanya terlihat dalam data kurun waktu bulanan, triwulanan, ataupun mingguan.</li>
        <li><strong>Komponen Cyclical:</strong> Komponen yang menunjukkan pola dalam kurun waktu tertentu namun dalam jangka waktu yang lebih panjang. Dalam praktisnya, komponen cyclical sering dianggap menjadi satu kesatuan dengan trend atau disebut komponen trend-cycle.</li>
        <li><strong>Komponen Irregular:</strong> Komponen data runtun waktu yang sifatnya acak dan tidak memiliki pola karena merupakan sisa pengurangan dari ketiga komponen sebelumnya. Komponen ini sering disebut juga error.</li>
      </ul>

      <h3>Bentuk Umum Dekomposisi</h3>
      <p>
        Dekomposisi data runtun waktu memiliki bentuk umum sebagai berikut:
      </p>
      <ConceptSection
        title="Bentuk Umum"
        concepts={[
          {
            title: 'Multiplicative',
            formula: '\\displaystyle Y_t = T_t \\cdot S_t \\cdot I_t',
            description: 'Model multiplikatif: komponen dikalikan.'
          },
          {
            title: 'Additive',
            formula: '\\displaystyle Y_t = T_t + S_t + I_t',
            description: 'Model aditif: komponen dijumlahkan.'
          }
        ]}
        className="mt-2"
      />
      <p>
        Keterangan:
        <br />
        - Y_t = Data asli periode ke-t
        <br />
        - T_t = Komponen trend-cycle periode ke-t
        <br />
        - S_t = Komponen seasonal periode ke-t
        <br />
        - I_t = Komponen irregular periode ke-t
      </p>
    </div>
  );
};
