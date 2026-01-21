import React from 'react';

export const ReferencesTab: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="prose max-w-none">
        <h3>Referensi</h3>
        <ul>
          <li>Enders, W. (2015). <i>Applied Econometric Time Series</i> (4th ed.). Wiley.</li>
          <li>Lütkepohl, H. (2005). <i>New Introduction to Multiple Time Series Analysis</i>. Springer-Verlag, Berlin Heidelberg.</li>
          <li>MacKinnon, J. G. (1994). <i>Approximate asymptotic distribution functions for unit-root and cointegration tests</i>. Journal of Business & Economic Statistics, 12(2), 167-176.</li>
          <li>MacKinnon, J. G. (1996). <i>Numerical distribution functions for unit root and cointegration tests</i>. Journal of Applied Econometrics, 11(6), 601-618.</li>
          <li>MacKinnon, J. G. (2010). <i>Critical values for cointegration tests</i> (Queen's Economics Department Working Paper No. 1227).</li>
          <li>Mohamad. (2016, October 19). Appendix E: Hannan-Quinn Information Criterion (HQC). NumXL Support.</li>
          <li>Peck, E., Vining, G., & Montgomery, D. (2012). <i>Introduction to Linear Regression Analysis</i>. Wiley.</li>
        </ul>
      </div>
    </div>
  );
};

export default ReferencesTab;
