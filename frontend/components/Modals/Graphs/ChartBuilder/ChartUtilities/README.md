# Chart Utilities

This document provides an overview of the ChartUtilities directory, its functionality, mechanism, and guidelines for future development.

## Overview

The `ChartUtilities` directory contains a collection of helper functions and modules that provide the logic for creating and customizing charts in the `ChartBuilder` modal. These utilities are designed to be modular and reusable, making it easy to add new chart types and features.

## Functionality

The primary functions of the `ChartUtilities` are:

- **Chart-Specific Logic**: Provides the logic for creating different types of charts, such as bar charts, line charts, and scatter plots.
- **Data Transformation**: Includes functions for filtering, sorting, and transforming data to be plotted on the chart.
- **Chart Styling**: Contains utilities for applying styles to the chart, such as colors, fonts, and margins.
- **Responsive Design**: Provides functions for making the charts responsive to different screen sizes.

## Mechanism

The `ChartUtilities` directory is organized into several subdirectories and files, each with a specific purpose:

- **`chartTypes/`**: This directory contains a set of files, each corresponding to a specific chart type (e.g., `barChartUtils.ts`, `lineChartUtils.ts`). These files export a set of functions that are used to create and customize the chart, such as setting up the scales, axes, and data points.
- **`defaultStyles/`**: This directory contains files that define the default styles for the charts, such as the color palette and font sizes.
- **`chartScaling.ts`**: This file contains functions for scaling the chart to fit within its container.
- **`dataFilter.ts`**: This file contains functions for filtering and transforming the data before it is plotted on the chart.
- **`responsiveMarginUtils.ts`**: This file contains functions for adjusting the chart's margins to ensure that it is responsive to different screen sizes.

When a user creates a chart in the `ChartBuilder` modal, the modal calls the appropriate utility functions from the `ChartUtilities` directory to generate the chart. For example, if the user creates a bar chart, the modal will call the functions from `barChartUtils.ts` to create the chart.

## Development Guide

To extend the `ChartUtilities` with new features or chart types, follow these steps:

1.  **Add a New Chart Type**:
    - Create a new file in the `chartTypes` directory for the new chart type (e.g., `newChartUtils.ts`).
    - In the new file, export a set of functions that are used to create and customize the chart. These functions should follow the same pattern as the existing chart utility files.
    - Update the `ChartBuilder` modal to use the new chart utility file when the user selects the new chart type.
2.  **Add a New Utility Function**:
    - If the new function is specific to a particular chart type, add it to the appropriate file in the `chartTypes` directory.
    - If the new function is more general, add it to one of the other files in the `ChartUtilities` directory, such as `dataFilter.ts` or `chartScaling.ts`.
3.  **Add a New Style**:
    - Add the new style to the appropriate file in the `defaultStyles` directory.
    - Update the chart utility files to use the new style.

When making changes, ensure that you follow the existing coding style and conventions. Also, be sure to add unit tests for any new functionality to maintain code quality.
