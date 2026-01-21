try {
  importScripts(
    "https://cdnjs.cloudflare.com/ajax/libs/mathjs/14.2.1/math.min.js"
  );
  console.log("Successfully loaded math.js");
} catch (error) {
  console.error("Failed to load math.js:", error);
  throw new Error("Failed to load math.js library: " + error.message);
}

// Import reserved functions
try {
  importScripts("./reservedFunctions.js");
  console.log("Successfully loaded reservedFunctions.js");
} catch (error) {
  console.error("Failed to load reservedFunctions.js:", error);
  throw new Error("Failed to load reservedFunctions.js: " + error.message);
}

// Add all necessary functions
math.import(
  {
    ln: function (x, ...args) {
      if (args.length > 0) {
        throw new Error("ln() function only accepts one parameter");
      }
      return math.log(x);
    },
    arcos: function (x, ...args) {
      if (args.length > 0) {
        throw new Error("arcos() function only accepts one parameter");
      }
      return math.acos(x);
    },
    arsin: function (x, ...args) {
      if (args.length > 0) {
        throw new Error("arsin() function only accepts one parameter");
      }
      return math.asin(x);
    },
    artan: function (x, ...args) {
      if (args.length > 0) {
        throw new Error("artan() function only accepts one parameter");
      }
      return math.atan(x);
    },
    MODE: function (...args) {
      const flat = args.flat();
      return math.mode(flat);
    },
    varp: function (...args) {
      const data = args.flat();
      return math.variance(data, "uncorrected");
    },

    vars: function (...args) {
      const data = args.flat();
      return math.variance(data, "unbiased");
    },
    stdp: function (...args) {
      const data = args.flat();
      return math.std(data, "uncorrected");
    },
    stds: function (...args) {
      const data = args.flat();
      return math.std(data, "unbiased");
    },
  },
  { override: true }
);

// Helper function to safely evaluate expressions
function safeEvaluate(expression, context, usedVariables = null) {
  try {
    // Tangani fungsi kolom secara khusus di awal
    const colFuncMatch = expression.match(COLUMN_FUNCTION_REGEX);
    if (colFuncMatch) {
      const [_, funcName, varName] = colFuncMatch;
      if (!self.variables || !self.data) {
        throw new Error(
          "No valid numeric values in column. Please check that the column contains numeric data and isn't entirely missing values. (Error code: CV-E006)"
        );
      }

      const variable = self.variables.find((v) => v.name === varName);
      if (!variable)
        throw new Error(
          `Variable '${varName}' not found (Error code: CV-E004)`
        );

      const colIdx = variable.columnIndex;
      const colValues = self.data
        .map((row) => {
          const cellValue = row[colIdx];

          // Check for system missing values
          const isSystemMissing =
            cellValue === null ||
            cellValue === undefined ||
            cellValue === "" ||
            (typeof cellValue === "string" && cellValue.trim() === "");

          // Check for user-defined missing values
          const isUserMissing = (() => {
            if (!variable.missing) return false;

            // Check discrete missing values
            if (
              Array.isArray(variable.missing.discrete) &&
              variable.missing.discrete.includes(cellValue)
            ) {
              return true;
            }

            // Check range missing values for numeric data
            const range = variable.missing.range;
            if (range && range.min !== undefined && range.max !== undefined) {
              const numValue = parseFloat(cellValue);
              if (
                !isNaN(numValue) &&
                numValue >= range.min &&
                numValue <= range.max
              ) {
                return true;
              }
            }

            return false;
          })();

          // Return null for any missing values, otherwise parse as number
          if (isSystemMissing || isUserMissing) {
            return null;
          }

          return variable.type === "Numeric"
            ? parseFloat(cellValue)
            : cellValue;
        })
        .filter((v) => v !== null && !isNaN(v));

      if (colValues.length === 0) {
        throw new Error(
          `No valid numeric values in column '${varName}' (Error code: CV-E006)`
        );
      }

      let result;
      switch (funcName) {
        case "colmean":
          result = math.mean(colValues);
          break;
        case "colsum":
          result = math.sum(colValues);
          break;
        case "colmedian":
          result = math.median(colValues);
          break;
        case "colmin":
          result = math.min(colValues);
          break;
        case "colmax":
          result = math.max(colValues);
          break;
        case "colvarp":
          result = math.varp(colValues);
          break;
        case "colvars":
          result = math.vars(colValues);
          break;
        case "colstdp":
          result = math.stdp(colValues);
          break;
        case "colstds":
          result = math.stds(colValues);
          break;
        default:
          throw new Error(
            `Function '${funcName}' not supported (Error code: CV-E007)`
          );
      }

      return result;
    }

    let processedExpr = expression;

    const functionRegex = /([a-zA-Z_][a-zA-Z0-9_]*)\s*\(\s*([^)]+)\s*\)/g;

    processedExpr = processedExpr.replace(
      functionRegex,
      (match, funcName, args) => {
        const func = math[funcName];
        if (typeof func === "function") {
          const argValues = args.split(",").map((arg) => {
            const trimmed = arg.trim();

            // Check if argument is a variable name (column)
            if (context.hasOwnProperty(trimmed)) {
              const val = context[trimmed];
              if (val === null) {
                // Signal row-wise missing to avoid math.js throwing on functions like mean(null)
                throw new Error("__ROW_MISSING__");
              }
              return val;
            }

            // Check if it's a column name that should be processed as array
            const variable =
              self.variables && self.variables.find((v) => v.name === trimmed);
            if (variable && self.data) {
              const colIdx = variable.columnIndex;
              const allColValues = self.data.map((row) => {
                const cellValue = row[colIdx];

                // Check for system missing values
                const isSystemMissing =
                  cellValue === null ||
                  cellValue === undefined ||
                  cellValue === "" ||
                  (typeof cellValue === "string" && cellValue.trim() === "");

                // Check for user-defined missing values
                const isUserMissing = (() => {
                  if (!variable.missing) return false;

                  // Check discrete missing values
                  if (
                    Array.isArray(variable.missing.discrete) &&
                    variable.missing.discrete.includes(cellValue)
                  ) {
                    return true;
                  }

                  // Check range missing values for numeric data
                  const range = variable.missing.range;
                  if (
                    range &&
                    range.min !== undefined &&
                    range.max !== undefined
                  ) {
                    const numValue = parseFloat(cellValue);
                    if (
                      !isNaN(numValue) &&
                      numValue >= range.min &&
                      numValue <= range.max
                    ) {
                      return true;
                    }
                  }

                  return false;
                })();

                // Return null for any missing values, otherwise parse as number
                if (isSystemMissing || isUserMissing) {
                  return null;
                }

                return variable.type === "Numeric"
                  ? parseFloat(cellValue)
                  : cellValue;
              });

              // Check if there are any missing values
              const hasMissingValues = allColValues.some((v) => v === null);

              if (hasMissingValues) {
                if (!self.warnings) self.warnings = [];
                if (
                  !self.warnings.includes(
                    "Missing values detected in variables used in formula. Empty values will be returned for affected calculations. (Warning code: CV-W002)"
                  )
                ) {
                  self.warnings.push(
                    "Missing values detected in variables used in formula. Empty values will be returned for affected calculations. (Warning code: CV-W002)"
                  );
                }
                // Throw a sentinel error to indicate row-wise missing; safeEvaluate will convert this to null
                throw new Error("__ROW_MISSING__");
              }

              // Filter out null values for functions that can work with partial data
              const colValues = allColValues.filter(
                (v) => v !== null && !isNaN(v)
              );

              if (colValues.length === 0) {
                throw new Error(
                  `No valid numeric values in column '${trimmed}'. Please check that the column contains numeric data and isn't entirely missing values. (Error code: CV-E006)`
                );
              }

              return colValues;
            }

            return parseFloat(trimmed);
          });
          return func(...argValues);
        } else {
          // Check if it's a function call but function doesn't exist
          throw new Error(
            `Function '${funcName}' not supported. Please check your formula. (Error code: CV-E007)`
          );
        }
        return match;
      }
    );

    // Convert ^ operator to pow() function for exponentiation
    // Replace patterns like "a^b" with "pow(a, b)"
    processedExpr = processedExpr.replace(
      /(\w+|\([^)]+\))\s*\^\s*(\w+|\([^)]+\))/g,
      "pow($1, $2)"
    );
    processedExpr = processedExpr.replace(
      /(\d+(?:\.\d+)?)\s*\^\s*(\d+(?:\.\d+)?)/g,
      "pow($1, $2)"
    );
    processedExpr = processedExpr.replace(
      /(\w+)\s*\^\s*(\d+(?:\.\d+)?)/g,
      "pow($1, $2)"
    );
    processedExpr = processedExpr.replace(
      /(\d+(?:\.\d+)?)\s*\^\s*(\w+)/g,
      "pow($1, $2)"
    );

    // Convert ≠ operator to != for inequality
    processedExpr = processedExpr.replace(/≠/g, "!=");

    // Convert ~ operator to not() function with proper operand handling
    // Handle ~variable, ~(expression), ~number patterns
    processedExpr = processedExpr.replace(
      /~\s*([a-zA-Z_][a-zA-Z0-9_]*|\d+(?:\.\d+)?|\([^)]+\))/g,
      "not($1)"
    );

    // Check if context contains null values (missing data) for used variables only
    if (usedVariables && usedVariables.length > 0) {
      const hasNullValues = usedVariables.some(
        (variable) => context[variable.name] === null
      );
      if (hasNullValues) {
        return null;
      }
    } else {
      // Fallback to checking all context values if usedVariables not provided
      const hasNullValues = Object.values(context).some(
        (value) => value === null
      );
      if (hasNullValues) {
        return null;
      }
    }

    // Check for implicit multiplication (variables/numbers separated by space without operator)
    // This pattern detects cases like "X1 X2" or "2 X1" which should be an error
    const implicitMultPattern =
      /(\b[a-zA-Z_][a-zA-Z0-9_]*\s+[a-zA-Z_][a-zA-Z0-9_]*\b)|(\b\d+\s+[a-zA-Z_][a-zA-Z0-9_]*\b)|(\b[a-zA-Z_][a-zA-Z0-9_]*\s+\d+\b)/;
    if (implicitMultPattern.test(processedExpr)) {
      const match = processedExpr.match(implicitMultPattern)[0];
      throw new Error(
        `Missing operator between terms in "${match}". Please use explicit operators like * for multiplication. (Error code: CV-E002)`
      );
    }

    // Check for invalid characters before evaluation
    // Note: ^ is allowed in original expression but converted to ** before this check
    // Allow ! for != operator and other necessary characters for not() function
    // Allow all calculator operators: comparison (<, >, <=, >=, ==), logical (&, |), and others
    const invalidCharMatch = processedExpr.match(
      /[^a-zA-Z0-9+*/().,\s_!=<>&|]/g
    );
    if (invalidCharMatch) {
      const invalidChar = invalidCharMatch[0];
      throw new Error(`Syntax error in part "${invalidChar}"`);
    }

    const result = math.evaluate(processedExpr, context);

    // Check for mathematical overflow or division by zero
    if (result === Infinity || result === -Infinity) {
      // Check if expression contains division operations
      if (processedExpr.includes("/")) {
        // Try to detect if this is likely division by zero
        // by checking if any division operands evaluate to zero
        const divisionPattern = /([^/]+)\/([^/]+)/g;
        let isDivisionByZero = false;
        let match;

        while ((match = divisionPattern.exec(processedExpr)) !== null) {
          try {
            const denominator = match[2].trim();
            // Evaluate the denominator to see if it's zero
            const denomValue = math.evaluate(denominator, context);
            if (denomValue === 0) {
              isDivisionByZero = true;
              break;
            }
          } catch (e) {
            // If we can't evaluate denominator, continue checking
            continue;
          }
        }

        if (isDivisionByZero) {
          // Add warning to global warnings array for division by zero
          if (!self.warnings) self.warnings = [];
          if (
            !self.warnings.includes(
              "Division by zero detected in formula. Empty values will be returned for affected calculations. (Warning code: CV-W001)"
            )
          ) {
            self.warnings.push(
              "Division by zero detected in formula. Empty values will be returned for affected calculations. (Warning code: CV-W001)"
            );
          }
          return null;
        }
      }

      // If not division by zero, this is mathematical overflow
      // Add warning to global warnings array for mathematical overflow
      if (!self.warnings) self.warnings = [];
      if (
        !self.warnings.includes(
          "Mathematical overflow detected. The result is too large to represent accurately. Empty values will be returned for affected calculations. (Warning code: CV-W003)"
        )
      ) {
        self.warnings.push(
          "Mathematical overflow detected. The result is too large to represent accurately. Empty values will be returned for affected calculations. (Warning code: CV-W003)"
        );
      }
      return null;
    }

    // Check for mathematical underflow (values too small to represent accurately)
    if (
      typeof result === "number" &&
      result !== 0 &&
      Math.abs(result) < Number.MIN_VALUE
    ) {
      // Add warning to global warnings array for mathematical underflow
      if (!self.warnings) self.warnings = [];
      if (
        !self.warnings.includes(
          "Mathematical underflow detected. The result is too small to represent accurately. Empty values will be returned for affected calculations. (Warning code: CV-W004)"
        )
      ) {
        self.warnings.push(
          "Mathematical underflow detected. The result is too small to represent accurately. Empty values will be returned for affected calculations. (Warning code: CV-W004)"
        );
      }
      return null;
    }

    // Convert boolean results to numeric (true -> 1, false -> 0)
    if (typeof result === "boolean") {
      return result ? 1 : 0;
    }

    return result;
  } catch (error) {
    // Special handling: if a row-wise function encountered missing values, return null to signal missing result
    if (error && error.message === "__ROW_MISSING__") {
      return null;
    }
    // Improved error handling with user-friendly messages
    let userFriendlyMessage = error.message;

    // Handle specific error types
    if (error.message && error.message.includes("Parenthesis")) {
      userFriendlyMessage =
        "Missing or mismatched parentheses in your formula. Please check that all opening parentheses '(' have matching closing parentheses ')' (Error code: CV-E001)";
    } else if (error.message && error.message.includes("Cannot convert")) {
      // Handle string to number conversion errors
      userFriendlyMessage = `Invalid data type detected. Please ensure all variables in your formula are compatible with function you used. (Error code: CV-E005)`;
    } else if (error.message && error.message.startsWith("Undefined symbol ")) {
      // Ambil nama symbol
      const match = error.message.match(/Undefined symbol ([^ ]+)/);
      const symbol = match ? match[1] : "unknown";
      userFriendlyMessage = `The variable or function '${symbol}' is not recognized. Please check the spelling or make sure the variable exists in your dataset. (Error code: CV-E004)`;
    } else if (error.message && error.message.includes("expected")) {
      userFriendlyMessage =
        "Your formula is incomplete or has incorrect syntax. Please review the expression for missing parts or typos. (Error code: CV-E002)";
    } else if (
      error.message &&
      error.message.includes("Unexpected end of expression")
    ) {
      userFriendlyMessage =
        "Your formula is incomplete or has incorrect syntax. Please review the expression for missing parts or typos. (Error code: CV-E002)";
    } else if (error.message && error.message.includes("Invalid")) {
      userFriendlyMessage =
        "Invalid expression or function usage. Please check your formula syntax and function parameters. (Error code: CV-E002)";
    } else if (
      error.message &&
      /Syntax error in part "[^a-zA-Z0-9+\-*/().,\s_]/.test(error.message)
    ) {
      const invalidChar =
        error.message.match(/Syntax error in part "([^"]*)"/)?.[1] || "unknown";
      userFriendlyMessage = `Invalid character '${invalidChar}' found in your formula. Please use only valid mathematical operators and functions. (Error code: CV-E003)`;
    } else if (error.message && error.message.includes("Unexpected")) {
      userFriendlyMessage =
        "There's a syntax error in your formula. Please check for missing operators, extra symbols, or incorrect function usage. (Error code: CV-E003)";
    } else if (error.message.includes("Invalid")) {
      rowErrorMessage =
        "Invalid expression or function usage. Please check your formula syntax and function parameters. (Error code: CV-E003)";
    }

    throw new Error(userFriendlyMessage);
  }
}

self.onmessage = function (event) {
  const { data, variables, numericExpression, variableType, roundDecimals } =
    event.data;

  // Store data and variables globally for colmean function
  self.data = data;
  self.variables = variables;

  // Track warnings
  self.warnings = [];

  try {
    // Validasi: Cek apakah ada variabel string yang digunakan dalam ekspresi numerik
    const variableNamesInExpression =
      numericExpression.match(/[a-zA-Z_][a-zA-Z0-9_]*/g) || [];
    const stringVariablesUsed = variables.filter(
      (v) => v.type === "String" && variableNamesInExpression.includes(v.name)
    );

    if (stringVariablesUsed.length > 0) {
      const variableNames = stringVariablesUsed
        .map((v) => `'${v.name}'`)
        .join(", ");
      throw new Error(
        `Cannot perform numeric operations on string variable(s): ${variableNames}. Please use only numeric variables in your formula. (Error code: CV-E005)`
      );
    }

    let computedValues;

    const isGlobalAggregateOnly =
      /^\s*(colmean|colsum|colmedian|colmin|colmax|colvarp|colvars|colstdp|colstds)\(\s*[a-zA-Z_][a-zA-Z0-9_]*\s*\)\s*$/i.test(
        numericExpression
      );

    if (isGlobalAggregateOnly) {
      // Evaluasi sekali saja
      const result = safeEvaluate(numericExpression, {}); // kosongkan context

      // Hanya kembalikan satu baris hasil
      computedValues = [
        variableType === "Numeric" ? result.toString() : String(result),
      ];
    } else {
      // Preprocess untuk mendapatkan nilai fungsi kolom terlebih dahulu
      let processedExpr = numericExpression;
      const colFuncRegex =
        /(colmean|colsum|colmedian|colmin|colmax|colvarp|colvars|colstdp|colstds)\(\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*\)/g;

      // Ganti semua fungsi kolom dengan nilainya
      processedExpr = processedExpr.replace(
        colFuncRegex,
        (match, funcName, varName) => {
          const variable = self.variables.find((v) => v.name === varName);
          if (!variable)
            throw new Error(
              `Variable '${varName}' not found. Please check the variable name. (Error code: CV-E004)`
            );

          const colIdx = variable.columnIndex;
          const colValues = self.data
            .map((row) => {
              const cellValue = row[colIdx];

              // Check for system missing values
              const isSystemMissing =
                cellValue === null ||
                cellValue === undefined ||
                cellValue === "" ||
                (typeof cellValue === "string" && cellValue.trim() === "");

              // Check for user-defined missing values
              const isUserMissing = (() => {
                if (!variable.missing) return false;

                // Check discrete missing values
                if (
                  Array.isArray(variable.missing.discrete) &&
                  variable.missing.discrete.includes(cellValue)
                ) {
                  return true;
                }

                // Check range missing values for numeric data
                const range = variable.missing.range;
                if (
                  range &&
                  range.min !== undefined &&
                  range.max !== undefined
                ) {
                  const numValue = parseFloat(cellValue);
                  if (
                    !isNaN(numValue) &&
                    numValue >= range.min &&
                    numValue <= range.max
                  ) {
                    return true;
                  }
                }

                return false;
              })();

              // Return null for any missing values, otherwise parse as number
              if (isSystemMissing || isUserMissing) {
                return null;
              }

              return variable.type === "Numeric"
                ? parseFloat(cellValue)
                : cellValue;
            })
            .filter((v) => v !== null && !isNaN(v));

          if (colValues.length === 0) {
            throw new Error(
              `No valid numeric values in column '${varName}'. Please check that the column contains numeric data and isn't entirely missing values. (Error code: CV-E006)`
            );
          }

          let result;
          switch (funcName) {
            case "colmean":
              result = math.mean(colValues);
              break;
            case "colsum":
              result = math.sum(colValues);
              break;
            case "colmedian":
              result = math.median(colValues);
              break;
            case "colmin":
              result = math.min(colValues);
              break;
            case "colmax":
              result = math.max(colValues);
              break;
            case "colvarp":
              result = math.varp(colValues);
              break;
            case "colvars":
              result = math.vars(colValues);
              break;
            case "colstdp":
              result = math.stdp(colValues);
              break;
            case "colstds":
              result = math.stds(colValues);
              break;
            default:
              throw new Error(
                `Function '${funcName}' not supported. Please check your formula. (Error code: CV-E007)`
              );
          }

          return result.toString();
        }
      );

      // Get variables used in the expression (do this once outside the loop)
      const variableNamesInExpression =
        processedExpr.match(/[a-zA-Z_][a-zA-Z0-9_]*/g) || [];
      const usedVariables = variables.filter((v) =>
        variableNamesInExpression.includes(v.name)
      );

      computedValues = data.map((row, rowIndex) => {
        const context = {};

        // Check if any required variable has missing value
        let hasMissingValue = false;

        // Process all variables for context, but only check missing for used variables
        variables.forEach((variable) => {
          const colIndex = variable.columnIndex;
          const cellValue = row[colIndex];
          const isVariableUsed = usedVariables.includes(variable);

          if (variable.type === "Numeric") {
            // Check for system missing values (null, undefined, empty string, or NaN)
            const isSystemMissing =
              cellValue === null ||
              cellValue === undefined ||
              cellValue === "" ||
              (typeof cellValue === "string" && cellValue.trim() === "") ||
              isNaN(parseFloat(cellValue));

            // Check for user-defined missing values
            const isUserMissing = (() => {
              if (!variable.missing) return false;

              // Check discrete missing values
              if (
                Array.isArray(variable.missing.discrete) &&
                variable.missing.discrete.includes(cellValue)
              ) {
                return true;
              }

              // Check range missing values for numeric data
              const range = variable.missing.range;
              if (range && range.min !== undefined && range.max !== undefined) {
                const numValue = parseFloat(cellValue);
                if (
                  !isNaN(numValue) &&
                  numValue >= range.min &&
                  numValue <= range.max
                ) {
                  return true;
                }
              }

              return false;
            })();

            if (isSystemMissing || isUserMissing) {
              // Only mark as missing if this variable is used in the expression
              if (isVariableUsed) {
                hasMissingValue = true;
              }
              context[variable.name] = null;
            } else {
              const numValue = parseFloat(cellValue);
              context[variable.name] = numValue;
            }
          } else {
            // For string variables, check user-defined missing values too
            const isUserMissing =
              variable.missing &&
              Array.isArray(variable.missing.discrete) &&
              variable.missing.discrete.includes(cellValue);

            if (isUserMissing) {
              // Only mark as missing if this variable is used in the expression
              if (isVariableUsed) {
                hasMissingValue = true;
              }
              context[variable.name] = null;
            } else {
              context[variable.name] = cellValue;
            }
          }
        });

        // If any variable has missing value, add warning and return missing for the computed value
        if (hasMissingValue) {
          // Add warning to global warnings array
          if (!self.warnings) self.warnings = [];
          if (
            !self.warnings.includes(
              "Missing values detected in variables used in formula. Empty values will be returned for affected calculations. (Warning code: CV-W002)"
            )
          ) {
            self.warnings.push(
              "Missing values detected in variables used in formula. Empty values will be returned for affected calculations. (Warning code: CV-W002)"
            );
          }
          return variableType === "Numeric" ? "" : "";
        }

        let computedValue;
        try {
          computedValue = safeEvaluate(processedExpr, context, usedVariables);
        } catch (error) {
          // More user-friendly error message without row information
          let rowErrorMessage = error.message;

          if (error.message.includes("Parenthesis")) {
            rowErrorMessage =
              "Missing or mismatched parentheses in your formula. Please check that all opening parentheses '(' have matching closing parentheses ')' (Error code: CV-E001)";
          } else if (error.message.includes("Undefined symbol")) {
            rowErrorMessage =
              "Unknown variable or function in your formula. Please check the spelling or make sure the variable exists in your dataset. (Error code: CV-E004)";
          } else if (error.message.includes("Unexpected")) {
            rowErrorMessage =
              "There's a syntax error in your formula. Please check for missing operators, extra symbols, or incorrect function usage. (Error code: CV-E003)";
          } else if (error.message.includes("expected")) {
            rowErrorMessage =
              "Your formula is incomplete or has incorrect syntax. Please review the expression for missing parts or typos. (Error code: CV-E002)";
          } else if (
            /Syntax error in part "[^a-zA-Z0-9+\-*/().,\s_]/.test(error.message)
          ) {
            const invalidChar =
              error.message.match(/Syntax error in part "([^"]*)"/)?.[1] ||
              "unknown";
            rowErrorMessage = `Invalid character '${invalidChar}' found in your formula. Please use only valid mathematical operators and functions. (Error code: CV-E003)`;
          }

          // Remove row number from error message but keep error codes
          throw new Error(rowErrorMessage);
        }

        // Handle missing values (null) from safeEvaluate
        if (computedValue === null) {
          return variableType === "Numeric" ? "" : "";
        }

        if (computedValue === undefined || isNaN(computedValue)) {
          // Add warning to global warnings array
          if (!self.warnings) self.warnings = [];
          if (
            !self.warnings.includes(
              "Expression evaluation resulted in undefined or NaN values. Empty values will be returned for affected calculations. (Warning code: CV-W005)"
            )
          ) {
            self.warnings.push(
              "Expression evaluation resulted in undefined or NaN values. Empty values will be returned for affected calculations. (Warning code: CV-W005)"
            );
          }
          return variableType === "Numeric" ? "" : "";
        }

        // Apply rounding if needed
        if (roundDecimals !== null && roundDecimals !== undefined) {
          computedValue = math.round(computedValue, roundDecimals);
        }

        return variableType === "Numeric"
          ? computedValue.toString()
          : String(computedValue);
      });
    }

    const tableData = {
      title: "Computed Values",
      columns: ["variabel target"],
      rows: computedValues.map((value) => ({ "variabel target": value })),
    };

    self.postMessage({
      success: true,
      computedValues,
      tableData,
      warnings: self.warnings || [],
    });
  } catch (error) {
    self.postMessage({
      success: false,
      error: error.message || error.toString(),
      warnings: self.warnings || [],
    });
  }
};
