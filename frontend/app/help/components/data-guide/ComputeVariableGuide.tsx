/* eslint-disable react/no-unescaped-entities */
import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HelpCard, HelpAlert, HelpStep } from "../../ui/HelpLayout";
import {
  Calculator,
  Database,
  Code,
  HelpCircle,
  Table,
  Settings,
  FileText,
} from "lucide-react";

// Tab content components for better organization
const OverviewTab = () => (
  <div className="space-y-6">
    <HelpAlert variant="info" title="What is Compute Variable?">
      <p className="text-sm mt-2">
        The Compute Variable feature allows you to create new variables by
        performing mathematical calculations and transformations on existing
        variables in your dataset.
      </p>
    </HelpAlert>

    <HelpCard title="What You Can Do" icon={Calculator} variant="feature">
      <ul className="text-sm space-y-2 mt-2">
        <li>
          • <strong>Mathematical Operations</strong>: Add, subtract, multiply,
          divide variables
        </li>
        <li>
          • <strong>Statistical Functions</strong>: Calculate means, sums,
          standard deviations
        </li>
        <li>
          • <strong>Logical Operations</strong>: Create conditional variables
          with comparisons
        </li>
        <li>
          • <strong>Advanced Functions</strong>: Use logarithmic, trigonometric,
          and other mathematical functions
        </li>
        <li>
          • <strong>Missing Value Handling</strong>: Proper handling of system
          and user-defined missing values
        </li>
      </ul>
    </HelpCard>

    <HelpCard
      title="When to Use Compute Variable"
      icon={HelpCircle}
      variant="feature"
    >
      <ul className="text-sm space-y-2 mt-2">
        <li>• Creating derived variables (e.g., BMI from height and weight)</li>
        <li>• Transforming data for analysis (e.g., log transformations)</li>
        <li>• Creating categorical variables from continuous ones</li>
        <li>• Calculating composite scores or indices</li>
        <li>• Data cleaning and standardization</li>
      </ul>
    </HelpCard>
  </div>
);

const InterfaceTab = () => (
  <div className="space-y-6">
    <HelpCard title="Interface Layout" icon={Database} variant="feature">
      <div className="space-y-4 mt-2">
        <HelpStep
          number={1}
          title="Left Panel: Target Variable & Variables List"
          description="Configure your new variable and select existing variables to use in calculations."
        />
        <HelpStep
          number={2}
          title="Center Panel: Expression Builder & Calculator"
          description="Build your mathematical expression using the text area and calculator buttons."
        />
        <HelpStep
          number={3}
          title="Right Panel: Functions Library"
          description="Access categorized mathematical and statistical functions."
        />
      </div>
    </HelpCard>

    <HelpCard
      title="Target Variable Settings"
      icon={Settings}
      variant="feature"
    >
      <div className="space-y-3 mt-2">
        <div className="text-sm">
          <strong>Variable Name:</strong> Enter a unique name for your new
          variable
        </div>
        <div className="text-sm">
          <strong>Variable Type:</strong>
          <ul className="list-disc list-inside ml-4 mt-1">
            <li>
              <strong>Numeric</strong>: For mathematical calculations and
              numbers
            </li>
            <li>
              <strong>String</strong>: For text-based results (less common)
            </li>
          </ul>
        </div>
        <div className="text-sm">
          <strong>Variable Label:</strong> Optional descriptive label for
          documentation
        </div>
      </div>
    </HelpCard>

    <HelpCard title="Variables List Features" icon={Table} variant="feature">
      <ul className="text-sm space-y-2 mt-2">
        <li>• Click variables to add them to your expression</li>
        <li>• Drag and drop variables into the expression area</li>
        <li>• View variable types and properties</li>
      </ul>
    </HelpCard>
  </div>
);

const ExpressionsTab = () => (
  <div className="space-y-6">
    <HelpCard title="Expression Builder" icon={Code} variant="feature">
      <div className="space-y-4 mt-2">
        <HelpStep
          number={1}
          title="Basic Syntax"
          description="Use standard mathematical notation with variable names, operators, and functions."
        />
        <HelpStep
          number={2}
          title="Variable Names"
          description="Variable names are case-sensitive and should match exactly as shown in the variables list."
        />
        <HelpStep
          number={3}
          title="Order of Operations"
          description="Use parentheses to control calculation order: (), then ^, then */,  then +-."
        />
      </div>
    </HelpCard>

    <HelpCard title="Calculator Features" icon={Calculator} variant="feature">
      <div className="grid grid-cols-2 gap-4 text-sm mt-2">
        <div>
          <strong>Basic Math:</strong>
          <ul className="list-disc list-inside ml-2 mt-1">
            <li>+ (addition)</li>
            <li>- (subtraction)</li>
            <li>* (multiplication)</li>
            <li>/ (division)</li>
            <li>^ (power)</li>
          </ul>
        </div>
        <div>
          <strong>Comparison:</strong>
          <ul className="list-disc list-inside ml-2 mt-1">
            <li>&lt; (less than)</li>
            <li>&gt; (greater than)</li>
            <li>&lt;= (less or equal)</li>
            <li>&gt;= (greater or equal)</li>
            <li>== (equal)</li>
            <li>!= (not equal)</li>
          </ul>
        </div>
        <div>
          <strong>Logical:</strong>
          <ul className="list-disc list-inside ml-2 mt-1">
            <li>& (and)</li>
            <li>| (or)</li>
            <li>~ (not)</li>
          </ul>
        </div>
        <div>
          <strong>Special:</strong>
          <ul className="list-disc list-inside ml-2 mt-1">
            <li>( ) (parentheses)</li>
            <li>Numbers 0-9</li>
            <li>. (decimal point)</li>
            <li>Delete (clear)</li>
          </ul>
        </div>
      </div>
    </HelpCard>

    <HelpAlert variant="tip" title="Expression Tips">
      <ul className="text-sm mt-2 space-y-1">
        <li>• Use parentheses to control order of operations</li>
        <li>• Variable names are case-sensitive</li>
        <li>
          • Functions automatically add opening parenthesis - remember to close
          them
        </li>
        <li>• Logical operations return 1 (true) or 0 (false)</li>
        <li>• Test complex expressions with simple data first</li>
      </ul>
    </HelpAlert>
  </div>
);

const ErrorsTab = () => (
  <div className="space-y-6">
    <HelpAlert variant="info" title="Common Issues">
      <p className="text-sm mt-2">
        Here are the most common errors users encounter when creating computed
        variables and how to fix them.
      </p>
    </HelpAlert>

    <HelpCard title="Syntax Errors" icon={HelpCircle} variant="feature">
      <div className="space-y-4 text-sm mt-2">
        <div className="border-l-4 border-red-400 pl-3">
          <strong className="text-red-700">
            Error Code: CV-E001 - "Missing or mismatched parentheses"
          </strong>
          <p className="mt-1 text-gray-600">
            Every opening parenthesis '(' must have a matching closing
            parenthesis ')'
          </p>
          <div className="mt-2">
            <span className="text-red-600">❌ Wrong:</span>{" "}
            <code className="bg-red-50 px-1 rounded">mean(test1, test2</code>
            <br />
            <span className="text-green-600">✅ Correct:</span>{" "}
            <code className="bg-green-50 px-1 rounded">mean(test1, test2)</code>
          </div>
        </div>

        <div className="border-l-4 border-red-400 pl-3">
          <strong className="text-red-700">
            Error Code: CV-E002 - "Syntax error in formula"
          </strong>
          <p className="mt-1 text-gray-600">
            Check for missing operators, extra symbols, or incorrect function
            usage
          </p>
          <div className="mt-2">
            <span className="text-red-600">❌ Wrong:</span>{" "}
            <code className="bg-red-50 px-1 rounded">age height</code> (missing
            operator)
            <br />
            <span className="text-green-600">✅ Correct:</span>{" "}
            <code className="bg-green-50 px-1 rounded">age + height</code>
          </div>
        </div>

        <div className="border-l-4 border-red-400 pl-3">
          <strong className="text-red-700">
            Error Code: CV-E003 - "Unexpected token"
          </strong>
          <p className="mt-1 text-gray-600">
            Invalid characters or symbols in expression
          </p>
          <div className="mt-2">
            <span className="text-red-600">❌ Wrong:</span>{" "}
            <code className="bg-red-50 px-1 rounded">age @ height</code> or{" "}
            <code className="bg-red-50 px-1 rounded">test1 # test2</code>
            <br />
            <span className="text-green-600">✅ Correct:</span>{" "}
            <code className="bg-green-50 px-1 rounded">age * height</code> or{" "}
            <code className="bg-green-50 px-1 rounded">test1 + test2</code>
          </div>
        </div>
      </div>
    </HelpCard>

    <HelpCard title="Variable & Data Errors" icon={Database} variant="feature">
      <div className="space-y-4 text-sm mt-2">
        <div className="border-l-4 border-red-400 pl-3">
          <strong className="text-red-700">
            Error Code: CV-E004 - "Variable not recognized"
          </strong>
          <p className="mt-1 text-gray-600">
            Variable names must match exactly (case-sensitive) and exist in your
            dataset
          </p>
          <div className="mt-2">
            <span className="text-red-600">❌ Wrong:</span>{" "}
            <code className="bg-red-50 px-1 rounded">AGE + height</code> (if
            variable is 'age')
            <br />
            <span className="text-green-600">✅ Correct:</span>{" "}
            <code className="bg-green-50 px-1 rounded">age + height</code>
          </div>
        </div>

        <div className="border-l-4 border-red-400 pl-3">
          <strong className="text-red-700">
            Error Code: CV-E005 - "Invalid data type" / "Cannot perform numeric
            operations on string variable(s)"
          </strong>
          <p className="mt-1 text-gray-600">
            Mathematical operations require numeric variables
          </p>
          <div className="mt-2">
            <span className="text-red-600">❌ Wrong:</span>{" "}
            <code className="bg-red-50 px-1 rounded">name + age</code> (if
            'name' is text)
            <br />
            <span className="text-green-600">✅ Correct:</span>{" "}
            <code className="bg-green-50 px-1 rounded">
              age + years_experience
            </code>
          </div>
        </div>

        <div className="border-l-4 border-red-400 pl-3">
          <strong className="text-red-700">
            Error Code: CV-E006 - "No valid numeric values in column"
          </strong>
          <p className="mt-1 text-gray-600">
            Column functions require at least one valid numeric value in the
            specified column
          </p>
          <div className="mt-2">
            <span className="text-red-600">❌ Problem:</span>{" "}
            <code className="bg-red-50 px-1 rounded">
              colmean(empty_column)
            </code>
            <br />
            <span className="text-green-600">✅ Solution:</span> Check that the
            column contains numeric data and isn't entirely missing values
          </div>
        </div>
      </div>
    </HelpCard>

    <HelpCard title="Mathematical Errors" icon={Calculator} variant="feature">
      <div className="space-y-4 text-sm mt-2">
        {" "}
        <div className="border-l-4 border-red-400 pl-3">
          <strong className="text-red-700">
            Error Code: CV-E007 - "Function not supported"
          </strong>
          <p className="mt-1 text-gray-600">
            Function name is not recognized or supported
          </p>
          <div className="mt-2">
            <span className="text-red-600">❌ Wrong:</span>{" "}
            <code className="bg-red-50 px-1 rounded">average(x, y)</code> or{" "}
            <code className="bg-red-50 px-1 rounded">power(x, 2)</code>
            <br />
            <span className="text-green-600">✅ Correct:</span>{" "}
            <code className="bg-green-50 px-1 rounded">mean(x, y)</code> or{" "}
            <code className="bg-green-50 px-1 rounded">x^2</code>
          </div>
        </div>
      </div>
    </HelpCard>

    <HelpCard
      title="System & Processing Errors"
      icon={Settings}
      variant="feature"
    >
      <div className="space-y-4 text-sm mt-2">
        <div className="border-l-4 border-red-400 pl-3">
          <strong className="text-red-700">
            Error Code: CV-E008 - "Worker Error" / "Failed to start computation
            process"
          </strong>
          <p className="mt-1 text-gray-600">
            System error during computation processing
          </p>
          <div className="mt-2">
            <span className="text-blue-600">💡 Solutions:</span>
            <ul className="mt-1 ml-4 list-disc text-gray-600">
              <li>Refresh the page and try again</li>
              <li>Check if your expression syntax is correct</li>
              <li>Ensure your dataset is properly loaded</li>
              <li>Try with a simpler expression first</li>
            </ul>
          </div>
        </div>

        <div className="border-l-4 border-red-400 pl-3">
          <strong className="text-red-700">
            Error Code: CV-E009 - "Reserved mathematical function name"
          </strong>
          <p className="mt-1 text-gray-600">
            Variable name conflicts with a built-in mathematical function
          </p>
          <div className="mt-2">
            <span className="text-red-600">❌ Wrong:</span>{" "}
            <code className="bg-red-50 px-1 rounded">sin</code>,{" "}
            <code className="bg-red-50 px-1 rounded">mean</code>,{" "}
            <code className="bg-red-50 px-1 rounded">sqrt</code>
            <br />
            <span className="text-green-600">✅ Correct:</span>{" "}
            <code className="bg-green-50 px-1 rounded">angle_sin</code>,{" "}
            <code className="bg-green-50 px-1 rounded">avg_score</code>,{" "}
            <code className="bg-green-50 px-1 rounded">root_value</code>
          </div>
        </div>
      </div>
    </HelpCard>

    <HelpAlert variant="info" title="About Warnings">
      <p className="text-sm mt-2">
        Warnings indicate potential issues but allow computation to continue.
        When you click "OK" on a warning, the computation will proceed but some
        results may be missing values where the warning condition occurred.
      </p>
    </HelpAlert>

    <HelpCard title="Warnings" icon={HelpCircle} variant="feature">
      <div className="space-y-4 text-sm mt-2">
        <div className="border-l-4 border-yellow-400 pl-3">
          <strong className="text-yellow-700">
            Warning Code: CV-W001 - "Division by zero detected"
          </strong>
          <p className="mt-1 text-gray-600">
            Division by zero results in undefined values. If you proceed,
            affected rows will have missing values.
          </p>
          <div className="mt-2">
            <span className="text-red-600">❌ Problem:</span>{" "}
            <code className="bg-red-50 px-1 rounded">income / 0</code> or{" "}
            <code className="bg-red-50 px-1 rounded">x / (y - y)</code>
            <br />
            <span className="text-green-600">✅ Solution:</span> Check
            denominators are not zero, use conditional logic if needed
          </div>
        </div>

        <div className="border-l-4 border-yellow-400 pl-3">
          <strong className="text-yellow-700">
            Warning Code: CV-W002 - "Missing values detected"
          </strong>
          <p className="mt-1 text-gray-600">
            Some variables contain missing values that affect calculations. If
            you proceed, rows with missing input values will result in missing
            output values.
          </p>
          <div className="mt-2">
            <span className="text-blue-600">💡 Tip:</span> Use column functions
            like{" "}
            <code className="bg-blue-50 px-1 rounded">colmean(variable)</code>{" "}
            to get overall statistics
          </div>
        </div>

        <div className="border-l-4 border-yellow-400 pl-3">
          <strong className="text-yellow-700">
            Warning Code: CV-W003 - "Mathematical overflow detected"
          </strong>
          <p className="mt-1 text-gray-600">
            Result is too large to represent accurately. If you proceed,
            affected calculations will result in infinity or missing values.
          </p>
          <div className="mt-2">
            <span className="text-red-600">❌ Wrong:</span>{" "}
            <code className="bg-red-50 px-1 rounded">exp(1000)</code>
            {/* <code className="bg-red-50 px-1 rounded">10^1000</code> */}
            <br />
            <span className="text-green-600">✅ Correct:</span>{" "}
            <code className="bg-green-50 px-1 rounded">exp(10)</code> or use
            reasonable values
          </div>
        </div>

        <div className="border-l-4 border-yellow-400 pl-3">
          <strong className="text-yellow-700">
            Warning Code: CV-W004 - "Mathematical underflow detected"
          </strong>
          <p className="mt-1 text-gray-600">
            Result is too small to represent accurately. If you proceed,
            affected calculations will result in zero or missing values.
          </p>
          <div className="mt-2">
            <span className="text-red-600">❌ Wrong:</span>{" "}
            <code className="bg-red-50 px-1 rounded">exp(-1000)</code>
            {/* <code className="bg-red-50 px-1 rounded">1/exp(1000)</code> */}
            <br />
            <span className="text-green-600">✅ Correct:</span>{" "}
            <code className="bg-green-50 px-1 rounded">exp(-10)</code> or use
            reasonable values
          </div>
        </div>

        <div className="border-l-4 border-yellow-400 pl-3">
          <strong className="text-yellow-700">
            Warning Code: CV-W005 - "Invalid result (undefined or NaN)"
          </strong>
          <p className="mt-1 text-gray-600">
            Calculation resulted in undefined or not-a-number value. If you
            proceed, affected rows will have missing values where invalid
            calculations occurred.
          </p>
          <div className="mt-2">
            <span className="text-red-600">❌ Problem:</span>{" "}
            <code className="bg-red-50 px-1 rounded">sqrt(-1)</code> or{" "}
            <code className="bg-red-50 px-1 rounded">0/0</code>
            <br />
            <span className="text-green-600">✅ Solution:</span> Check input
            values and mathematical validity
          </div>
        </div>
      </div>
    </HelpCard>

    <HelpCard title="Best Practices" icon={Settings} variant="feature">
      <ul className="text-sm space-y-2 mt-2">
        <li>
          • Always test your expressions with a small sample of data first
        </li>
        <li>• Use descriptive variable names for better readability</li>
        <li>• Check data types before performing mathematical operations</li>
        <li>• Handle missing values appropriately in your calculations</li>
        <li>• Use parentheses to make complex expressions clearer</li>
        <li>• Validate results by checking a few calculated values manually</li>
        <li>• For complex expressions, break them into smaller parts</li>
        <li>
          • Always check the Functions tab for available functions and their
          correct syntax
        </li>
      </ul>
    </HelpCard>
  </div>
);

const FunctionsTab = () => {
  const functionsData = [
    {
      category: "Basic Math",
      func: "abs(x)",
      desc: "Returns the positive value of x",
      formula: "|x|",
      example: "abs(temperature)",
    },
    {
      category: "Basic Math",
      func: "sqrt(x)",
      desc: "Square root of x",
      formula: "√x",
      example: "sqrt(area)",
    },
    {
      category: "Basic Math",
      func: "cbrt(x)",
      desc: "Cube root of x",
      formula: "∛x",
      example: "cbrt(volume)",
    },
    {
      category: "Basic Math",
      func: "square(x)",
      desc: "x squared",
      formula: "x² ",
      example: "square(radius)",
    },
    {
      category: "Basic Math",
      func: "cube(x)",
      desc: "x cubed",
      formula: "x³",
      example: "cube(side_length)",
    },
    {
      category: "Basic Math",
      func: "mod(x,y)",
      desc: "Remainder of x ÷ y",
      formula: "x mod y = x % y",
      example: "mod(student_id, class_size)",
    },
    {
      category: "Basic Math",
      func: "pow(x, y)",
      desc: "x raised to the power of y (alternative to ^ operator)",
      formula: "x<sup>y</sup>",
      example: "pow(base, exponent)",
    },
    {
      category: "Basic Math",
      func: "round(x, [n])",
      desc: "Rounds x to the nearest integer by default (0 decimals). If n is provided, rounds to n decimal places.",
      formula: "-",
      example: "round(gpa, 2)",
    },

    {
      category: "Logarithmic",
      func: "exp(x)",
      desc: "e raised to x",
      formula: "e<sup>x</sup>",
      example: "exp(growth_rate)",
    },
    {
      category: "Logarithmic",
      func: "log10(x)",
      desc: "Logarithm base 10",
      formula: "log<sub>10</sub>(x)",
      example: "log10(population)",
    },
    {
      category: "Logarithmic",
      func: "ln(x)",
      desc: "Natural log (base e)",
      formula: "ln(x) = log<sub>e</sub>(x)",
      example: "ln(income)",
    },
    {
      category: "Logarithmic",
      func: "log(x,base)",
      desc: "Custom base logarithm",
      formula: "log<sub>b</sub>(x)",
      example: "log(value, base)",
    },
    {
      category: "Logarithmic",
      func: "log2(x)",
      desc: "Logarithm base 2",
      formula: "log<sub>2</sub>(x)",
      example: "log2(data_size)",
    },
    {
      category: "Logarithmic",
      func: "log1p(x)",
      desc: "ln(1+x)",
      formula: "ln(1+x)",
      example: "log1p(interest_rate)",
    },

    {
      category: "Statistical",
      func: "sum(x, y, ...)",
      desc: "Sum of given values (row-based)",
      formula: "Σx<sub>i_row</sub>",
      example: "sum(test1, test2, test3)",
    },
    {
      category: "Statistical",
      func: "mean(x, y, ...)",
      desc: "Average of given values (row-based)",
      formula: "x̄<sub>row</sub> = (Σx<sub>i_row</sub>) / n",
      example: "mean(quiz1, quiz2, quiz3)",
    },
    {
      category: "Statistical",
      func: "median(x, y, ...)",
      desc: "middle value (median) when values are sorted (row based)",
      formula: "-",
      example: "median(score1, score2, score3)",
    },
    {
      category: "Statistical",
      func: "stdp(x, y, ...)",
      desc: "Population standard deviation (row-based)",
      formula:
        "σ<sub>row</sub> = √(Σ(x<sub>i_row</sub> - μ<sub>row</sub>)<sup>2</sup> / n)",
      example: "stdp(exam1, exam2, exam3)",
    },
    {
      category: "Statistical",
      func: "stds(x, y, ...)",
      desc: "Sample standard deviation (row-based)",
      formula:
        "s<sub>row</sub> = √(Σ(x<sub>i_row</sub> - x̄<sub>row</sub>)<sup>2</sup> / (n - 1))",
      example: "stds(measurement1, measurement2)",
    },
    {
      category: "Statistical",
      func: "varp(x, y, ...)",
      desc: "Population variance (row-based)",
      formula:
        "σ<sup>2</sup><sub>row</sub> = Σ(x<sub>i_row</sub> - μ<sub>row</sub>)<sup>2</sup> / n",
      example: "varp(value1, value2, value3)",
    },
    {
      category: "Statistical",
      func: "vars(x, y, ...)",
      desc: "Sample variance (row-based)",
      formula:
        "s<sup>2</sup><sub>row</sub> = Σ(x<sub>i_row</sub> - x̄<sub>row</sub>)<sup>2</sup> / (n - 1)",
      example: "vars(sample1, sample2)",
    },
    {
      category: "Statistical",
      func: "min(x, y, ...)",
      desc: "Smallest value (row-based)",
      formula: "-",
      example: "min(price1, price2, price3)",
    },
    {
      category: "Statistical",
      func: "max(x, y, ...)",
      desc: "Largest value (row-based)",
      formula: "-",
      example: "max(height, width, depth)",
    },

    {
      category: "Column Statistics",
      func: "colmean(var)",
      desc: "Average of a column across all rows",
      formula: "x̄<sub>col</sub> = (Σx<sub>i_col</sub>) / n",
      example: "colmean(age)",
    },
    {
      category: "Column Statistics",
      func: "colmedian(var)",
      desc: "middle value (median) when column values are sorted",
      formula: "-",
      example: "colmedian(income)",
    },
    {
      category: "Column Statistics",
      func: "colmode(var)",
      desc: "Most frequent column value",
      formula: "-",
      example: "colmode(category)",
    },
    {
      category: "Column Statistics",
      func: "colmin(var)",
      desc: "Minimum column value",
      formula: "-",
      example: "colmin(score)",
    },
    {
      category: "Column Statistics",
      func: "colmax(var)",
      desc: "Maximum column value",
      formula: "-",
      example: "colmax(score)",
    },

    {
      category: "Trigonometric",
      func: "sin(x)",
      desc: "Sine of angle in radians",
      formula: "sin(θ)",
      example: "sin(angle_radians)",
    },
    {
      category: "Trigonometric",
      func: "cos(x)",
      desc: "Cosine of angle in radians",
      formula: "cos(θ)",
      example: "cos(angle_radians)",
    },
    {
      category: "Trigonometric",
      func: "tan(x)",
      desc: "Tangent of angle in radians",
      formula: "tan(θ)",
      example: "tan(angle_radians)",
    },
    {
      category: "Trigonometric",
      func: "arsin(x)",
      desc: "Inverse sine (radians)",
      formula: "sin<sup>-1</sup>(x)",
      example: "arsin(ratio)",
    },
    {
      category: "Trigonometric",
      func: "arcos(x)",
      desc: "Inverse cosine (radians)",
      formula: "cos<sup>-1</sup>(x)",
      example: "arcos(ratio)",
    },
    {
      category: "Trigonometric",
      func: "artan(x)",
      desc: "Inverse tangent (radians)",
      formula: "tan<sup>-1</sup>(x)",
      example: "artan(slope)",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Title */}
      <h2 className="text-lg font-semibold flex items-center gap-2">
        <Calculator className="w-5 h-5" />
        Function List
      </h2>
      <div className="overflow-x-auto mt-4">
        <table className="min-w-full border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-3 py-2 text-left">Category</th>
              <th className="border px-3 py-2 text-left">Function</th>
              <th className="border px-3 py-2 text-left">Description</th>
              <th className="border px-3 py-2 text-left">
                Mathematical Formula
              </th>
              <th className="border px-3 py-2 text-left">Example</th>
            </tr>
          </thead>
          <tbody>
            {functionsData.map((f, i) => (
              <tr key={i} className="odd:bg-white even:bg-gray-50">
                <td className="border px-3 py-2">{f.category}</td>
                <td className="border px-3 py-2 font-mono">{f.func}</td>
                <td className="border px-3 py-2">{f.desc}</td>
                <td className="border px-3 py-2">
                  <div
                    className="font-mono text-sm"
                    dangerouslySetInnerHTML={{ __html: f.formula }}
                  />
                </td>
                <td className="border px-3 py-2 font-mono">{f.example}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Important Note */}
      <div className="p-3 bg-blue-50 border border-blue-200 rounded">
        <p className="text-sm font-medium text-blue-800 mb-2">
          <strong>Important:</strong>
        </p>
        <p className="text-sm text-blue-700">
          The Mathematical Formula column shows the mathematical notation and
          its meaning. The Example column shows practical usage with variable
          names. Parameters (<code className="bg-blue-100 px-1 rounded">x</code>
          , <code className="bg-blue-100 px-1 rounded">y</code>, ...) can be
          variable names (e.g.,{" "}
          <code className="bg-blue-100 px-1 rounded">age</code>) or literal
          values (e.g., <code className="bg-blue-100 px-1 rounded">25</code>,{" "}
          <code className="bg-blue-100 px-1 rounded">3.14</code>).
        </p>
      </div>
      {/* Usage Tips */}
      <HelpAlert variant="info" title="Function Usage">
        <ul className="text-sm mt-2 space-y-1">
          <li>
            • Click a function in the panel to insert it into your expression
          </li>
          <li>
            • Functions automatically add an opening parenthesis — remember to
            close it
          </li>
          <li>
            • Row-wise functions work across multiple variables in the same row
          </li>
          <li>
            • Column functions calculate statistics for the entire column
            (variable names only)
          </li>
          <li>• All functions handle missing values safely</li>
        </ul>
      </HelpAlert>
    </div>
  );
};

const ExamplesTab = () => {
  return (
    <div className="space-y-6">
      <HelpCard
        title="Basic Mathematical Operations"
        icon={Calculator}
        variant="feature"
      >
        <div className="bg-gray-50 p-4 rounded text-sm space-y-3">
          <div>
            <strong>Addition:</strong> <code>age + years_experience</code>
          </div>
          <div>
            <strong>Percentage:</strong>{" "}
            <code>(score / total_score) * 100</code>
          </div>
          <div>
            <strong>Average:</strong> <code>(test1 + test2 + test3) / 3</code>
          </div>
          <div>
            <strong>BMI Calculation:</strong> <code>weight / (height ^ 2)</code>
          </div>
          <div>
            <strong>Power/Exponent:</strong> <code>base ^ exponent</code> or{" "}
            <code>2 ^ 3</code>
          </div>
          <div>
            <strong>Temperature Conversion:</strong>{" "}
            <code>(fahrenheit - 32) * 5/9</code>
          </div>
        </div>
      </HelpCard>

      <HelpCard title="Statistical Functions" icon={Database} variant="feature">
        <div className="bg-gray-50 p-4 rounded text-sm space-y-3">
          <div>
            <strong>Row Sum:</strong> <code>sum(var1, var2, var3)</code>
          </div>
          <div>
            <strong>Row Mean:</strong> <code>mean(test1, test2, test3)</code>
          </div>
          <div>
            <strong>Maximum Value:</strong>{" "}
            <code>max(score1, score2, score3)</code>
          </div>
          <div>
            <strong>Standard Deviation (Population):</strong>{" "}
            <code>stdp(var1, var2, var3)</code>
          </div>
          <div>
            <strong>Standard Deviation (Sample):</strong>{" "}
            <code>stds(var1, var2, var3)</code>
          </div>
          <div>
            <strong>Variance (Population):</strong>{" "}
            <code>varp(var1, var2, var3)</code>
          </div>
          <div>
            <strong>Variance (Sample):</strong>{" "}
            <code>vars(var1, var2, var3)</code>
          </div>
          <div>
            <strong>Column Average:</strong> <code>colmean(income)</code>{" "}
          </div>
        </div>
      </HelpCard>

      <HelpCard title="Conditional Logic" icon={Code} variant="feature">
        <div className="bg-gray-50 p-4 rounded text-sm space-y-3">
          <div>
            <strong>Pass/Fail:</strong> <code>score &gt;= 60</code>{" "}
          </div>
          <div>
            <strong>Grade Category:</strong>{" "}
            <code>
              (score &gt;= 90) * 4 + (score &gt;= 80 &amp; score &lt; 90) * 3 +
              (score &gt;= 70 &amp; score &lt; 80) * 2 + (score &gt;= 60 &amp;
              score &lt; 70) * 1
            </code>
          </div>
          <div>
            <strong>Age Group:</strong> <code>age &gt;= 18</code>{" "}
          </div>
          <div>
            <strong>Income Bracket:</strong>{" "}
            <code>
              (income &gt; 50000) * 2 + (income &gt; 25000 &amp; income &lt;=
              50000) * 1
            </code>
          </div>
        </div>
      </HelpCard>

      <HelpCard title="Advanced Functions" icon={Settings} variant="feature">
        <div className="bg-gray-50 p-4 rounded text-sm space-y-3">
          <div>
            <strong>Logarithmic Transformation:</strong>{" "}
            <code>log10(income)</code>
          </div>
          <div>
            <strong>Square Root:</strong> <code>sqrt(area)</code>
          </div>
          <div>
            <strong>Power/Exponent:</strong> <code>value ^ 2</code> or{" "}
            <code>2 ^ power_variable</code> <em>(exponentiation)</em>
          </div>
          <div>
            <strong>Absolute Difference:</strong>{" "}
            <code>abs(actual - predicted)</code>
          </div>
          <div>
            <strong>Custom Base Log:</strong> <code>log(value, 2)</code>{" "}
            <em>(variable and literal base)</em>
          </div>
          <div>
            <strong>Column Mode:</strong> <code>colmode(category)</code>{" "}
            <em>(most frequent value in column)</em>
          </div>
          <div>
            <strong>Column Minimum:</strong> <code>colmin(scores)</code>{" "}
            <em>(minimum value in column)</em>
          </div>
          <div>
            <strong>Column Maximum:</strong> <code>colmax(scores)</code>{" "}
            <em>(maximum value in column)</em>
          </div>
          <div>
            <strong>Rounding:</strong>{" "}
            <code>round(average_score * 100) / 100</code>
          </div>
          <div>
            <strong>Trigonometric:</strong> <code>sin(angle)</code>{" "}
            <em>(sine of angle in radians)</em>
          </div>
          <div>
            <strong>Inverse Trigonometric:</strong> <code>arcos(value)</code>{" "}
            <em>(arc cosine, returns angle in radians)</em>
          </div>
        </div>
      </HelpCard>

      <HelpCard
        title="Missing Value Handling"
        icon={HelpCircle}
        variant="feature"
      >
        <div className="bg-gray-50 p-4 rounded text-sm space-y-3">
          <div>
            <strong>System Missing:</strong> If any variable in expression is
            missing, result is missing
          </div>
          <div>
            <strong>User-defined Missing:</strong> Values defined as missing in
            variable properties are treated as missing
          </div>
          <div>
            <strong>Function Behavior:</strong>{" "}
            <code>mean(var1, var2, var3)</code> returns missing if any variable
            is missing
          </div>
          <div>
            <strong>Column Functions:</strong> <code>colmean(var)</code> ignores
            missing values in calculation
          </div>
        </div>
      </HelpCard>

      <HelpAlert variant="tip" title="Expression Best Practices">
        <ul className="text-sm mt-2 space-y-1">
          <li>
            • Start with simple expressions and build complexity gradually
          </li>
          <li>• Use descriptive variable names for computed variables</li>
          <li>• Test expressions with a small subset of data first</li>
          <li>
            • Use parentheses liberally to ensure correct order of operations
          </li>
          <li>• Document complex expressions in the variable label</li>
        </ul>
      </HelpAlert>
    </div>
  );
};

const WorkflowTab = () => (
  <div className="space-y-6">
    <HelpCard title="Step-by-Step Workflow" icon={FileText} variant="feature">
      <div className="space-y-4 mt-2">
        <HelpStep
          number={1}
          title="Set Up Target Variable"
          description="Enter a unique name, choose variable type (Numeric/String), and optionally add a descriptive label."
        />
        <HelpStep
          number={2}
          title="Build Your Expression"
          description="Use variables, operators, and functions to create your mathematical expression. Test with simple cases first."
        />
        {/* <HelpStep
          number={3}
          title="Add Conditional Logic (Optional)"
          description="Use the IF condition field to apply the computation only to specific cases that meet certain criteria."
        /> */}
        <HelpStep
          number={3}
          title="Validate and Execute"
          description="Review your expression for syntax errors, ensure variable names are correct, and click OK to compute."
        />
      </div>
    </HelpCard>

    {/* <HelpCard title="IF Conditions" icon={Code} variant="feature">
      <div className="space-y-3 mt-2">
        <div className="text-sm">
          <strong>Purpose:</strong> Apply the computation only to rows that meet
          specific criteria
        </div>
        <div className="bg-gray-50 p-3 rounded text-sm space-y-2">
          <div>
            <strong>Age-based:</strong> <code>age &gt;= 18</code>
          </div>
          <div>
            <strong>Score-based:</strong>{" "}
            <code>score &gt; 0 &amp; score &lt;= 100</code>
          </div>
          <div>
            <strong>Category-based:</strong>{" "}
            <code>category == &quot;A&quot;</code>
          </div>
          <div>
            <strong>Multiple conditions:</strong>{" "}
            <code>age &gt;= 18 &amp; income &gt; 25000</code>
          </div>
        </div>
        <div className="text-sm">
          <strong>Result:</strong> Rows not meeting the condition will have
          missing values for the new variable
        </div>
      </div>
    </HelpCard> */}

    <HelpAlert variant="success" title="Success!">
      <p className="text-sm mt-2">
        Your new computed variable will be added as the last column in your
        dataset and is immediately available for analysis, charts, and further
        computations.
      </p>
    </HelpAlert>
  </div>
);

export const ComputeVariableGuide: React.FC = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const tabConfig = [
    { value: "overview", label: "Overview", icon: HelpCircle },
    { value: "interface", label: "Interface", icon: Database },
    { value: "expressions", label: "Expressions", icon: Code },
    { value: "functions", label: "Functions", icon: Calculator },
    { value: "examples", label: "Examples", icon: FileText },
    { value: "errors", label: "Errors", icon: HelpCircle },
    { value: "workflow", label: "Workflow", icon: Settings },
  ];

  return (
    <div className="w-full space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Compute Variable Guide</h1>
        <p className="text-muted-foreground">
          Complete guide to creating new variables through mathematical
          expressions and functions
        </p>
      </header>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-7">
          {tabConfig.map(({ value, label, icon: Icon }) => (
            <TabsTrigger
              key={value}
              value={value}
              className="flex items-center gap-1 text-xs"
            >
              <Icon className="w-3 h-3" />
              {label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <OverviewTab />
        </TabsContent>

        <TabsContent value="interface" className="mt-6">
          <InterfaceTab />
        </TabsContent>

        <TabsContent value="expressions" className="mt-6">
          <ExpressionsTab />
        </TabsContent>

        <TabsContent value="functions" className="mt-6">
          <FunctionsTab />
        </TabsContent>

        <TabsContent value="examples" className="mt-6">
          <ExamplesTab />
        </TabsContent>

        <TabsContent value="errors" className="mt-6">
          <ErrorsTab />
        </TabsContent>

        <TabsContent value="workflow" className="mt-6">
          <WorkflowTab />
        </TabsContent>
      </Tabs>

      <QuickStartGuide />
    </div>
  );
};

const QuickStartGuide = () => (
  <div className="mt-8 grid gap-4">
    <HelpCard title="Quick Start" icon={FileText} variant="feature">
      <div className="space-y-3">
        <p className="text-sm">Ready to create your first computed variable?</p>
        <ol className="text-sm space-y-1 list-decimal list-inside">
          <li>Learn the interface in the Interface tab</li>
          <li>Understand expressions in the Expressions tab</li>
          <li>Explore available functions in the Functions tab</li>
          <li>Study examples in the Examples tab</li>
          <li>Follow the workflow in the Workflow tab</li>
        </ol>
      </div>
    </HelpCard>

    <HelpCard title="Related Topics" icon={FileText} variant="feature">
      <div className="space-y-2">
        <p className="text-sm">Learn more about:</p>
        <ul className="text-sm space-y-1 list-disc list-inside">
          <li>Define Variable Properties for setting missing values</li>
          <li>Select Cases for filtering data before computation</li>
          <li>Recode Variables for categorical transformations</li>
          <li>Descriptive Statistics for analyzing computed variables</li>
        </ul>
      </div>
    </HelpCard>
  </div>
);

export default ComputeVariableGuide;
