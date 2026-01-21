/* eslint-disable react/no-unescaped-entities */
import { HelpGuideTemplate } from "../../ui/HelpGuideTemplate";
import { HelpCard, HelpAlert, HelpSection } from "../../ui/HelpLayout";
import { RefreshCw, Database, Settings, HelpCircle } from "lucide-react";

const RecodeDifferentVariablesGuide = () => {
  const sections = [
    {
      id: "overview",
      title: "Overview",
      description: "Introduction to Recode Different Variables",
      icon: RefreshCw,
      content: (
        <div className="space-y-4">
          <p>
            Recode Different Variables allows you to create new variables by
            transforming values from existing variables based on rules that you
            define. This feature is useful for creating new categories, grouping
            data, or making complex value transformations.
          </p>

          <HelpCard title="Key Features" variant="feature">
            <div className="space-y-3 text-sm">
              <div>
                <strong>Non-Destructive</strong>: Creates new variables without
                modifying original data.
              </div>
              <div>
                <strong>Flexible Rules</strong>: Supports various types of value
                transformations such as single values, value ranges, and
                handling missing values.
              </div>
              <div>
                <strong>Multiple Outputs</strong>: Can create multiple new
                variables simultaneously with different rules.
              </div>
            </div>
          </HelpCard>

          <HelpAlert variant="info" title="Advantage">
            <p className="text-sm mt-2">
              This method is safer as it doesn't modify the original data,
              allowing you to compare transformation results with the initial
              data.
            </p>
          </HelpAlert>
        </div>
      ),
    },
    {
      id: "when-to-use",
      title: "When to Use",
      description: "Scenarios for using Recode Different Variables",
      icon: Database,
      content: (
        <div className="space-y-4">
          <p>
            Recode Different Variables is particularly useful in the following
            situations:
          </p>

          <HelpSection title="Data Analysis">
            <div className="space-y-2 text-sm">
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Creating new categories from numeric data</li>
                <li>Grouping values into intervals or classes</li>
                <li>Making complex value transformations</li>
              </ul>
            </div>
          </HelpSection>

          <HelpSection title="Data Exploration">
            <div className="space-y-2 text-sm">
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Creating dummy or indicator variables</li>
                <li>Recoding scales or measurements</li>
                <li>Creating data groupings for analysis</li>
              </ul>
            </div>
          </HelpSection>
        </div>
      ),
    },
    {
      id: "workflow",
      title: "Step-by-Step Guide",
      description: "How to use Recode Different Variables",
      icon: Settings,
      content: (
        <div className="space-y-4">
          <HelpSection title="Step 1: Preparation">
            <ol className="list-decimal list-inside text-sm space-y-1">
              <li>Open Transform &gt; Recode &gt; Different Variables menu</li>
              <li>Select source variables from "Available Variables" list</li>
              <li>Move variables to the recode list using drag-and-drop</li>
              <li>
                For each source variable:
                <ul className="list-disc list-inside ml-6 mt-1">
                  <li>
                    Specify new target variable name, if not specified it will
                    use default variable-name_recoded{" "}
                  </li>
                  <li>Provide descriptive label (optional)</li>
                </ul>
              </li>
            </ol>
          </HelpSection>

          <HelpSection title="Step 2: Setting Rules">
            <ol className="list-decimal list-inside text-sm space-y-1">
              <li>Click "Old and New Values..." to open the rules editor</li>
              <li>
                For each rule, specify:
                <ul className="list-disc list-inside ml-6 mt-1">
                  <li>
                    <strong>Old Value</strong>: Value from source variable
                  </li>
                  <li>
                    <strong>New Value</strong>: Value for target variable
                  </li>
                </ul>
              </li>
              <li>
                Choose old value type:
                <ul className="list-disc list-inside ml-6 mt-1">
                  <table className="min-w-full border-collapse border border-gray-300 mt-2">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 p-2">Type</th>
                        <th className="border border-gray-300 p-2">
                          Description
                        </th>
                        <th className="border border-gray-300 p-2">Symbol</th>
                        <th className="border border-gray-300 p-2">
                          Math Operator
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-gray-300 p-2">
                          <strong>Value</strong>
                        </td>
                        <td className="border border-gray-300 p-2">
                          Specific single value
                        </td>
                        <td className="border border-gray-300 p-2">a → b</td>
                        <td className="border border-gray-300 p-2">
                          x = a → b
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 p-2">
                          <strong>Range</strong>
                        </td>
                        <td className="border border-gray-300 p-2">
                          Value range with upper and lower bounds (for numeric)
                        </td>
                        <td className="border border-gray-300 p-2">a-b → c</td>
                        <td className="border border-gray-300 p-2">
                          a ≤ x ≤ b → c
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 p-2">
                          <strong>Range (Lowest)</strong>
                        </td>
                        <td className="border border-gray-300 p-2">
                          Range from lowest value to upper bound (for numeric)
                        </td>
                        <td className="border border-gray-300 p-2">
                          LOWEST-a → b
                        </td>
                        <td className="border border-gray-300 p-2">
                          x ≤ a → b
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 p-2">
                          <strong>Range (Highest)</strong>
                        </td>
                        <td className="border border-gray-300 p-2">
                          Range from lower bound to highest value (for numeric)
                        </td>
                        <td className="border border-gray-300 p-2">
                          a-HIGHEST → b
                        </td>
                        <td className="border border-gray-300 p-2">
                          a ≤ x → b
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 p-2">
                          <strong>System Missing</strong>
                        </td>
                        <td className="border border-gray-300 p-2">
                          System missing values (null, undefined, NaN, empty
                          string for numeric type)
                        </td>
                        <td className="border border-gray-300 p-2">
                          SYSMIS → a
                        </td>
                        <td className="border border-gray-300 p-2">
                          x === null || x === undefined || x === NaN || (typeof
                          x === "string" && x === "") → a
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 p-2">
                          <strong>System or User Missing</strong>
                        </td>
                        <td className="border border-gray-300 p-2">
                          System or user-defined missing values
                        </td>
                        <td className="border border-gray-300 p-2">
                          MISSING → a
                        </td>
                        <td className="border border-gray-300 p-2">
                          x === null || x === undefined || x === NaN || (typeof
                          x === "string" && x === "") || x === missing → a
                        </td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 p-2">
                          <strong>Else</strong>
                        </td>
                        <td className="border border-gray-300 p-2">
                          All other values not covered by previous rules
                        </td>
                        <td className="border border-gray-300 p-2">ELSE → a</td>
                        <td className="border border-gray-300 p-2">ELSE → a</td>
                      </tr>
                    </tbody>
                  </table>

                  <div className="mt-4 p-4 border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-900/20">
                    <h3 className="font-semibold mb-2">Important</h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium mb-1">
                          Rule Priority Order (Inclusive):
                        </h4>
                        <ol className="list-decimal list-inside space-y-1">
                          <li>System Missing</li>
                          <li>System or User Missing</li>
                          <li>Value</li>
                          <li>Range Lowest</li>
                          <li>Range</li>
                          <li>Range Highest</li>
                          <li>Else</li>
                        </ol>
                      </div>
                      <div>
                        <h4 className="font-medium mb-1">How Rules Work:</h4>
                        <ul className="list-disc list-inside space-y-1">
                          <li>
                            For value ranges, upper and lower bounds are
                            included in the range
                          </li>
                          <li>
                            If a value matches multiple rules, the rule with
                            higher priority will be used
                          </li>
                          <li>
                            Example: If there are rules "Lowest through 300 =
                            Low" followed by "300 through Highest = High", then
                            value 300 will be categorized as "Low" because it
                            has higher priority
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </ul>
              </li>
              <li>Click "Add" to add the rule to the list</li>
              <li>Repeat for each desired transformation</li>
            </ol>
          </HelpSection>

          <HelpSection title="Step 3: Applying Changes">
            <ol className="list-decimal list-inside text-sm space-y-1">
              <li>Review target variable names and labels</li>
              <li>Verify all transformation rules</li>
              <li>Click "OK" to create new variables</li>
              <li>Check new variables in data view</li>
            </ol>
          </HelpSection>
        </div>
      ),
    },
    {
      id: "examples",
      title: "Examples",
      description: "Common use cases for Recode Different Variables",
      icon: Database,
      content: (
        <div className="space-y-4">
          <HelpSection title="Age Groups">
            <div className="bg-gray-50 p-3 rounded text-sm space-y-2">
              <div>
                <strong>Source Variable</strong>: Age (numeric)
              </div>
              <div>
                <strong>Target Variable</strong>: AgeGroup (string)
              </div>
              <div>
                <strong>Rules</strong>:
              </div>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>18 through 25 → "Young Adult"</li>
                <li>26 through 40 → "Adult"</li>
                <li>41 through 65 → "Middle Age"</li>
                <li>66 through Highest → "Elderly"</li>
              </ul>
            </div>
          </HelpSection>

          <HelpSection title="Income Categorization">
            <div className="bg-gray-50 p-3 rounded text-sm space-y-2">
              <div>
                <strong>Source Variable</strong>: Income (numeric)
              </div>
              <div>
                <strong>Target Variable</strong>: IncomeCategory (string)
              </div>
              <div>
                <strong>Rules</strong>:
              </div>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Lowest through 3000000 → "Low"</li>
                <li>3000001 through 7000000 → "Medium"</li>
                <li>7000001 through 15000000 → "High"</li>
                <li>15000001 through Highest → "Very High"</li>
              </ul>
            </div>
          </HelpSection>
        </div>
      ),
    },
    {
      id: "errors",
      title: "Errors & Warnings",
      description: "Common issues and how to resolve them",
      icon: HelpCircle,
      content: (
        <div className="space-y-4">
          <HelpAlert variant="info" title="Common Issues">
            <p className="text-sm mt-2">
              Here are the most common errors users encounter when using Recode
              Different Variables and how to fix them.
            </p>
          </HelpAlert>

          <HelpCard title="Rule Errors" icon={HelpCircle} variant="feature">
            <div className="space-y-4 text-sm mt-2">
              <div className="border-l-4 border-red-400 pl-3">
                <strong className="text-red-700">
                  Error Code: RDV-E001 - "Overlapping rules detected"
                </strong>
                <p className="mt-1 text-gray-600">
                  Multiple rules may apply to the same values. This will prevent
                  the recoding operation.
                </p>
                <div className="mt-2">
                  <span className="text-red-600">❌ Problem:</span> Rules
                  "lowest through 10" and "5 through highest" overlap
                  <br />
                  <span className="text-green-600">✅ Solution:</span> Adjust
                  ranges to be mutually exclusive or remove conflicting rules
                </div>
              </div>

              <div className="border-l-4 border-red-400 pl-3">
                <strong className="text-red-700">
                  Error Code: RDV-E002 - "Invalid rule format"
                </strong>
                <p className="mt-1 text-gray-600">
                  Rule format does not match any supported types
                </p>
                <div className="mt-2">
                  <span className="text-red-600">❌ Wrong:</span>{" "}
                  <code className="bg-red-50 px-1 rounded">x &gt; 5</code>{" "}
                  (incorrect operator)
                  <br />
                  <span className="text-green-600">✅ Correct:</span>{" "}
                  <code className="bg-green-50 px-1 rounded">
                    5 through highest
                  </code>
                </div>
              </div>

              <div className="border-l-4 border-red-400 pl-3">
                <strong className="text-red-700">
                  Error Code: RDV-E003 - "Invalid range values"
                </strong>
                <p className="mt-1 text-gray-600">
                  Range values must be valid numbers and lower bound must be
                  less than upper bound
                </p>
                <div className="mt-2">
                  <span className="text-red-600">❌ Wrong:</span>{" "}
                  <code className="bg-red-50 px-1 rounded">10 through 5</code>{" "}
                  (invalid range)
                  <br />
                  <span className="text-green-600">✅ Correct:</span>{" "}
                  <code className="bg-green-50 px-1 rounded">5 through 10</code>
                </div>
              </div>

              <div className="border-l-4 border-red-400 pl-3">
                <strong className="text-red-700">
                  Error Code: RDV-E004 - "Type mismatch"
                </strong>
                <p className="mt-1 text-gray-600">
                  Old and new values must have compatible data types
                </p>
                <div className="mt-2">
                  <span className="text-red-600">❌ Wrong:</span>{" "}
                  <code className="bg-red-50 px-1 rounded">
                    numeric value → "text"
                  </code>{" "}
                  (type mismatch)
                  <br />
                  <span className="text-green-600">✅ Correct:</span>{" "}
                  <code className="bg-green-50 px-1 rounded">
                    numeric value → numeric value
                  </code>
                </div>
              </div>
            </div>
          </HelpCard>

          <HelpCard title="Variable Errors" icon={Database} variant="feature">
            <div className="space-y-4 text-sm mt-2">
              <div className="border-l-4 border-red-400 pl-3">
                <strong className="text-red-700">
                  Error Code: RDV-E005 - "Mixed variable types"
                </strong>
                <p className="mt-1 text-gray-600">
                  All variables selected for recoding must be of the same type
                </p>
                <div className="mt-2">
                  <span className="text-red-600">❌ Wrong:</span> Selecting both
                  numeric and string variables
                  <br />
                  <span className="text-green-600">✅ Correct:</span> Select
                  only numeric or only string variables
                </div>
              </div>

              <div className="border-l-4 border-red-400 pl-3">
                <strong className="text-red-700">
                  Error Code: RDV-E006 - "Reserved mathematical function name"
                </strong>
                <p className="mt-1 text-gray-600">
                  Variable name cannot be a reserved mathematical function name
                </p>
                <div className="mt-2">
                  <span className="text-red-600">❌ Wrong:</span> Using names
                  like 'mean', 'sum', 'median', etc.
                  <br />
                  <span className="text-green-600">✅ Correct:</span> Use
                  different names (e.g., avg_score, total_amount, middle_value)
                </div>
              </div>

              <div className="border-l-4 border-red-400 pl-3">
                <strong className="text-red-700">
                  Error Code: RDV-E007 - "Duplicate variable name"
                </strong>
                <p className="mt-1 text-gray-600">
                  Target variable name must be unique and follow naming
                  conventions
                </p>
                <div className="mt-2">
                  <span className="text-red-600">❌ Wrong:</span> Using existing
                  variable name or invalid characters
                  <br />
                  <span className="text-green-600">✅ Correct:</span> Use
                  unique, valid variable names (e.g., age_group,
                  income_category)
                </div>
              </div>

              <div className="border-l-4 border-red-400 pl-3">
                <strong className="text-red-700">
                  Error Code: RDV-E008 - "No variables selected"
                </strong>
                <p className="mt-1 text-gray-600">
                  At least one source variable must be selected for recoding
                </p>
                <div className="mt-2">
                  <span className="text-blue-600">💡 Solution:</span> Select one
                  or more variables from the available variables list
                </div>
              </div>
            </div>
          </HelpCard>
        </div>
      ),
    },
  ];

  const tips = [
    {
      type: "tip" as const,
      title: "Variable Naming",
      content:
        "Use descriptive names for new variables to easily identify their relationship with source variables.",
    },
    {
      type: "info" as const,
      title: "Data Type",
      content:
        "All variables to be recoded simultaneously must have the same data type (Numeric or String).",
    },
    {
      type: "info" as const,
      title: "Output Variable",
      content:
        "Target variables can have different data types from source variables (e.g., numeric to string for categorization).",
    },

    {
      type: "tip" as const,
      title: "Use Else",
      content:
        'Add an "Else" rule at the end to handle values not covered by other rules.',
    },
  ];

  const relatedTopics = [
    { title: "Data Management", href: "/help/data-guide" },
    {
      title: "Recode Same Variables",
      href: "/help/data-guide/recode-same-variables",
    },
    { title: "Compute Variable", href: "/help/data-guide/compute-variable" },
    {
      title: "Define Variable Properties",
      href: "/help/data-guide/define-var-props",
    },
  ];

  return (
    <HelpGuideTemplate
      title="Recode Different Variables"
      description="Complete guide to create new variables using Recode Different Variables"
      category="Data Management"
      lastUpdated="2024-01-15"
      sections={sections}
      tips={tips}
      relatedTopics={relatedTopics}
    />
  );
};

export default RecodeDifferentVariablesGuide;
