import React from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { HelpCircle } from 'lucide-react';

export const OverviewTab: React.FC = () => {
  return (
    <div className="prose max-w-none">
      <Alert className="mb-6 bg-blue-50 border-blue-100 text-blue-800">
        <div className="flex">
          <HelpCircle className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
          <div>
            <AlertTitle className="text-blue-800 font-medium mb-1">Deskripsi</AlertTitle>
            <AlertDescription className="text-blue-700">
              Smoothing adalah teknik analisis deret waktu untuk meramal data masa depan menggunakan informasi periode sebelumnya. Modul ini menyediakan dua kelompok metode: Moving Average dan Exponential Smoothing.
            </AlertDescription>
          </div>
        </div>
      </Alert>
    </div>
  );
};
