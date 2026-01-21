# Utils Directory - Utility Functions

The `utils/` directory contains utility functions and helper modules used throughout the Statify application for common operations.

## 📁 Structure

```
utils/
├── file-parsers.ts          # File parsing utilities
├── savFileUtils.ts         # SAV file handling utilities
├── workerClient.ts         # Web worker client utilities
├── workerRegistry.ts       # Worker registration management
└── chartBuilder/           # Chart building utilities
```

## 🎯 Utility Philosophy

### Design Principles
- **Pure Functions**: Utilities are pure functions without side effects.
- **Single Responsibility**: Each utility has a clear, single purpose.
- **Type Safety**: Full TypeScript support with proper generics.
- **Performance**: Optimized for performance and memory usage.
- **Testability**: Easy to test with minimal dependencies.

### Utility Categories

#### 📄 File Processing (`file-parsers.ts`)
**Purpose**: Parsing and processing various file formats.

#### 💾 SAV File Utilities (`savFileUtils.ts`)
**Purpose**: SPSS SAV file format handling.

#### ⚡ Worker Utilities (`workerClient.ts`, `workerRegistry.ts`)
**Purpose**: Web worker management and communication.

#### 📊 Chart Builder (`chartBuilder/`)
**Purpose**: Chart generation and configuration utilities.

---

The `utils/` directory provides foundational utilities that support functionality throughout the Statify application, focusing on performance, type safety, and maintainability.
