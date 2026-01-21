importScripts('/workers/DescriptiveStatistics/libs/utils/utils.js');
importScripts('/workers/DescriptiveStatistics/libs/descriptive/descriptive.js');
importScripts('/workers/DescriptiveStatistics/libs/frequency/frequency.js');
importScripts('/workers/DescriptiveStatistics/libs/examine/examine.js');

onmessage = function (event) {
  const { variable, data, caseNumbers, weights, options } = event.data || {};

  try {
    const calculator = new self.ExamineCalculator({ variable, data, caseNumbers, weights, options });
    const results = calculator.getStatistics();
    postMessage({
      status: 'success',
      variableName: variable?.name,
      results,
    });
  } catch (err) {
    console.error('[ExamineWorker] Error:', err);
    postMessage({
      status: 'error',
      variableName: variable?.name,
      error: err?.message || String(err),
    });
  }
};