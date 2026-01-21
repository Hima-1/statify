// This file provides FUNCTION_GROUPS for Web Worker
// Uses hardcoded data synchronized with functionGroups.json
// Note: Web Workers cannot reliably access external JSON files via HTTP requests
// To add new functions: Update both this file and functionGroups.json manually

// Function groups data (manually synchronized with functionGroups.json)
const FUNCTION_GROUPS = {
  "Basic Math": {
    "abs": "abs(x)",
    "round": "round(x, decimals)",
    "mod": "mod(x, y)",
    "sqrt": "sqrt(x)",
    "cbrt": "cbrt(x)",
    "square": "square(x)",
    "cube": "cube(x)"
  },
  "Logarithmic": {
    "exp": "exp(x)",
    "log10": "log10(x)",
    "ln": "ln(x)",
    "log": "log(x, base)",
    "log2": "log2(x)",
    "log1p": "log1p(x)"
  },
  "Statistical": {
    "sum": "sum(x1, x2, ...)",
    "mean": "mean(x1, x2, ...)",
    "median": "median(x1, x2, ...)",
    "stdp": "stdp(x1, x2, ...)",
    "stds": "stds(x1, x2, ...)",
    "varp": "varp(x1, x2, ...)",
    "vars": "vars(x1, x2, ...)",
    "min": "min(x1, x2, ...)",
    "max": "max(x1, x2, ...)"
  },
  "Column Statistics": {
    "colmean": "colmean(variable)",
    "colsum": "colsum(variable)",
    "colmedian": "colmedian(variable)",
    "colmin": "colmin(variable)",
    "colmax": "colmax(variable)",
    "colvarp": "colvarp(variable)",
    "colvars": "colvars(variable)",
    "colstdp": "colstdp(variable)",
    "colstds": "colstds(variable)"
  },
  "Trigonometric": {
    "arcos": "arcos(x)",
    "arsin": "arsin(x)",
    "artan": "artan(x)",
    "sin": "sin(x)",
    "tan": "tan(x)",
    "cos": "cos(x)"
  }
};

console.log("Function groups loaded for Web Worker:", FUNCTION_GROUPS);

// Extract column functions for special handling
const COLUMN_FUNCTIONS = Object.keys(FUNCTION_GROUPS["Column Statistics"]);

// Generate regex pattern for column functions
const COLUMN_FUNCTION_REGEX = new RegExp(
  `^\\s*(${COLUMN_FUNCTIONS.join(
    "|"
  )})\\(\\s*([a-zA-Z_][a-zA-Z0-9_]*)\\s*\\)\\s*$`
);

// Flattened list of all reserved mathematical function names
// Generated from FUNCTION_GROUPS to ensure consistency
const RESERVED_FUNCTION_NAMES = Object.values(FUNCTION_GROUPS)
  .map(group => Object.keys(group))
  .flat();

// Make variables available globally for Web Worker
self.FUNCTION_GROUPS = FUNCTION_GROUPS;
self.COLUMN_FUNCTIONS = COLUMN_FUNCTIONS;
self.COLUMN_FUNCTION_REGEX = COLUMN_FUNCTION_REGEX;
self.RESERVED_FUNCTION_NAMES = RESERVED_FUNCTION_NAMES;
