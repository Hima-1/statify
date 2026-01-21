import React from 'react';
import StandardizedGuideLayout from '../../shared/StandardizedGuideLayout';
import { BookOpen, Sigma, BookMarked } from 'lucide-react';
import { OverviewTab } from './tabs/OverviewTab';
import { AlgorithmTab } from './tabs/AlgorithmTab';
import { ReferencesTab } from './tabs/ReferencesTab';

export const Autocorrelation: React.FC = () => {
  const tabs = [
    {
      id: 'overview',
      label: 'Ringkasan',
      icon: BookOpen,
      component: OverviewTab
    },
    {
      id: 'algorithm',
      label: 'Algoritma',
      icon: Sigma,
      component: AlgorithmTab
    },
    {
      id: 'references',
      label: 'Referensi',
      icon: BookMarked,
      component: ReferencesTab
    }
  ];

  return (
    <StandardizedGuideLayout
      title="Autocorrelation – Algoritma"
      description="Penjelasan ringkas mengenai autokorelasi, autokorelasi parsial, dan statistik uji Ljung-Box untuk data runtun waktu."
      tabs={tabs}
      defaultTab="overview"
    />
  );
};