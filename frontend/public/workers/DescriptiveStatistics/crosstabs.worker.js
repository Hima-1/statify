importScripts('/workers/DescriptiveStatistics/libs/utils/utils.js');
importScripts('/workers/DescriptiveStatistics/libs/crosstabs/crosstabs.js');

onmessage = function (event) {
  const { variable, data, weights, options } = event.data || {};

  try {
    const calculator = new self.CrosstabsCalculator({ variable, data, weights, options });
    const results = calculator.getStatistics();

    // Generate variable name untuk multiple variables
    let variableName = 'unknown';
    if (variable && variable.row && variable.col) {
      const rowVars = Array.isArray(variable.row) ? variable.row : [variable.row];
      const colVars = Array.isArray(variable.col) ? variable.col : [variable.col];
      
      const rowNames = rowVars.map(v => v.name).join(' × ');
      const colNames = colVars.map(v => v.name).join(' × ');
      variableName = `${rowNames} * ${colNames}`;
    }

    // Ensure single analysis result dengan extended table
    postMessage({
      status: 'success',
      variableName,
      results: {
        ...results,
        // Tambahkan metadata untuk frontend
        analysisType: 'crosstabs',
        multipleVariables: {
          hasMultipleRows: Array.isArray(variable.row) && variable.row.length > 1,
          hasMultipleCols: Array.isArray(variable.col) && variable.col.length > 1,
          rowCount: Array.isArray(variable.row) ? variable.row.length : 1,
          colCount: Array.isArray(variable.col) ? variable.col.length : 1,
        }
      },
    });
  } catch (err) {
    let variableName = 'unknown';
    if (variable && variable.row && variable.col) {
      const rowVars = Array.isArray(variable.row) ? variable.row : [variable.row];
      const colVars = Array.isArray(variable.col) ? variable.col : [variable.col];
      
      const rowNames = rowVars.map(v => v.name).join(' × ');
      const colNames = colVars.map(v => v.name).join(' × ');
      variableName = `${rowNames} * ${colNames}`;
    }
    
    console.error('[CrosstabsWorker] Error:', err);
    postMessage({
      status: 'error',
      variableName,
      error: err?.message || String(err),
    });
  }
};