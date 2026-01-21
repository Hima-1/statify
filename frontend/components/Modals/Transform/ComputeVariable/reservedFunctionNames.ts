/**
 * Available mathematical functions grouped by category
 *
 * To add new mathematical functions:
 * 1. Edit the functionGroups.json file at: public/data/functionGroups.json
 * 2. Edit the reservedFunctions.js file at: public/workers/ComputeVariable/reservedFunctions.js
 * 3. Add your new function to the appropriate category in both files
 *
 * Note: Web Workers cannot reliably access external JSON files via HTTP requests,
 * so both files need to be updated manually to maintain synchronization.
 *
 * This structure is loaded from JSON file for frontend consistency:
 * - Frontend TypeScript code (this file) - loads from JSON
 * - Web Worker JavaScript code (reservedFunctions.js) - uses hardcoded data
 */

// Type definition for the function groups structure
type FunctionGroupsType = Record<string, Record<string, string>>;

export const FUNCTION_GROUPS = (() => {
  try {
    // Use require with explicit type assertion to avoid TypeScript errors
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const data =
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      require("../../../../public/data/functionGroups.json") as unknown;
    return data as FunctionGroupsType;
  } catch (error) {
    throw new Error(
      "functionGroups.json is required but could not be loaded. Please ensure the file exists at public/data/functionGroups.json"
    );
  }
})();

/**
 * Flattened list of all reserved mathematical function names
 * Generated from FUNCTION_GROUPS to ensure consistency
 */
export const RESERVED_FUNCTION_NAMES = Object.values(FUNCTION_GROUPS)
  .map((group) => Object.keys(group))
  .flat();

/**
 * Get function signature with parameters
 * @param functionName - The function name
 * @returns Function signature with parameters or just the name if not found
 */
export const getFunctionSignature = (functionName: string): string => {
  for (const group of Object.values(FUNCTION_GROUPS)) {
    if (group[functionName]) {
      return group[functionName];
    }
  }
  return functionName;
};

/**
 * Check if a variable name is a reserved function name
 * @param name - The variable name to check
 * @returns true if the name is reserved, false otherwise
 */
export const isReservedFunctionName = (name: string): boolean => {
  return RESERVED_FUNCTION_NAMES.includes(name.toLowerCase() as any);
};

/**
 * Get error message for reserved function name
 * @param name - The reserved function name
 * @returns Error message string
 */
export const getReservedFunctionNameError = (name: string): string => {
  return `'${name}' is a reserved mathematical function name and cannot be used as a variable name. Please choose a different name. (Error code: CV-E009)`;
};
