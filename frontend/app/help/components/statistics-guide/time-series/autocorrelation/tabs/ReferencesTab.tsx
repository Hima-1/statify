import React from 'react';

export const ReferencesTab: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="prose max-w-none">
        <h3>Referensi</h3>
        <ul>
          <li>Bartlett, M. S. (1946). <em>Journal of the Royal Statistical Society, Series B</em>, 8.</li>
          <li>Box, G. E. P., & Jenkins, G. M. (1976). <em>Time Series Analysis: Forecasting and Control</em>. Holden-Day.</li>
          <li>Cryer, J. D., & Chan, K. S. (2008). <em>Time Series Analysis With Application in R</em> (2nd ed.). Springer.</li>
          <li>Quenouville, M. H. (1949). <em>Journal of the Royal Statistical Society, Series B</em>, 11.</li>
          <li>Makridakis, S., Wheelwright, S. C., & McGee, V. E. (1983). <em>Forecasting: Methods and Applications</em>. John Wiley and Sons.</li>
          <li>Wei, W. W. S. (2005). <em>Time Series Analysis: Univariate and Multivariate Methods</em> (2nd ed.). Addison Wesley.</li>
        </ul>
      </div>
    </div>
  );
};

export default ReferencesTab;
