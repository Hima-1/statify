# Types Directory - TypeScript Type Definitions

The `types/` directory contains all TypeScript type definitions and interfaces used throughout the Statify application to ensure type safety and an enhanced developer experience.

## 📁 Structure

```
types/
├── Chart.ts              # Chart and visualization types
├── Data.ts               # Data management types
├── Meta.ts               # Metadata types
├── modalTypes.ts         # Modal system types
├── RepositoryError.ts    # Error handling types
├── Result.ts             # Analysis result types
├── SavUploadResponse.ts  # SAV file upload types
├── Table.ts              # Table component types
├── tourTypes.ts          # Tour guide types
├── ui.ts                 # UI component types
└── Variable.ts           # Variable management types
```

## 🎯 Type System Philosophy

### Design Principles
- **Type Safety**: Strict typing to prevent runtime errors.
- **Developer Experience**: IntelliSense and auto-completion support.
- **Maintainability**: Clear type definitions that are easy to maintain.
- **Consistency**: Consistent naming conventions and patterns.
- **Documentation**: Self-documenting types using JSDoc.

### Type Categories

#### 📊 Data Types (`Data.ts`)
**Purpose**: Core data structures and operations.

#### 🔧 Variable Types (`Variable.ts`)
**Purpose**: Variable metadata and properties.

#### 📈 Chart Types (`Chart.ts`)
**Purpose**: Visualization and chart definitions.

#### 📊 Result Types (`Result.ts`)
**Purpose**: Analysis results and outputs.

#### 🪟 Modal Types (`modalTypes.ts`)
**Purpose**: Modal system type definitions.

#### 🎨 UI Types (`ui.ts`)
**Purpose**: UI component type definitions.

## 📋 Best Practices

### Type Definition
- **Descriptive Names**: Use clear, descriptive names for types.
- **Consistent Naming**: Follow consistent naming conventions.
- **Documentation**: Add JSDoc comments for complex types.
- **Generic Types**: Use generics for reusable types.
- **Union Types**: Prefer union types for enumeration-like values.

### Type Safety
- **Strict Types**: Use strict TypeScript configuration.
- **No Any**: Avoid `any` type, use `unknown` instead.
- **Type Guards**: Implement type guards for runtime safety.
- **Branded Types**: Use branded types for domain-specific values.
- **Discriminated Unions**: Use discriminated unions for polymorphic data.

---

The `types/` directory provides a comprehensive type system that enables type-safe development and an excellent developer experience within the Statify application.
