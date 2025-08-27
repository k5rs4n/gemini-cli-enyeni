# Gemini CLI MCP Manager - Frontend Application Design

## Overview

The Gemini CLI MCP Manager is a modern React/TypeScript frontend application that provides a user-friendly interface for configuring and managing Gemini CLI Model Context Protocol (MCP) servers. The application serves as a centralized configuration tool that allows users to set up API keys, configure MCP integrations, generate AI workflows, and export configuration files for the Gemini CLI.

### Core Purpose
- Simplify the configuration of Gemini CLI MCP servers
- Provide a visual interface for managing API keys and MCP integrations
- Generate AI-powered workflows and automations
- Export ready-to-use configuration files and scripts

### Target Users
- Developers using Gemini CLI for AI-powered automation
- DevOps engineers managing AI workflow configurations
- Technical users who prefer GUI over command-line configuration

## Technology Stack & Dependencies

### Core Framework
- **React 19.1.1** - Modern UI framework with latest features
- **TypeScript 5.8.3** - Type-safe development
- **Vite 7.1.2** - Fast build tool and development server

### Routing & Navigation
- **React Router DOM 7.8.2** - Client-side routing for SPA navigation

### State Management
- **Zustand 5.0.8** - Lightweight state management with persistence
- **Zustand Persist Middleware** - Local storage persistence for application state

### UI & Styling
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **Heroicons React 2.2.0** - Professional icon library
- **Custom CSS Variables** - Theme system for consistent design

### Form Management
- **React Hook Form 7.62.0** - Performant form handling
- **Zod 4.1.3** - Schema validation and type safety

### Code Display & Syntax Highlighting
- **Prism.js 1.30.0** - Syntax highlighting for code preview

### Utility Libraries
- **JSZip 3.10.1** - File compression for export functionality

### Development Tools
- **ESLint** - Code linting and quality assurance
- **TypeScript ESLint** - TypeScript-specific linting rules

## Component Architecture

```mermaid
graph TD
    A[App.tsx] --> B[Layout.tsx]
    B --> C[Dashboard.tsx]
    B --> D[KeysPage.tsx]
    B --> E[WorkflowsPage.tsx]
    B --> F[VerifiedMCPPage.tsx]
    B --> G[CustomMCPPage.tsx]
    B --> H[PreviewPage.tsx]
    B --> I[ExportImportPage.tsx]
    
    B --> J[UI Components]
    J --> K[Button.tsx]
    J --> L[Input.tsx]
    
    B --> M[CodePreview.tsx]
    
    C --> N[useAppStore]
    D --> N
    E --> N
    F --> N
    G --> N
    H --> N
    I --> N
    
    E --> O[useMcpTool.ts]
    
    H --> P[templates.ts]
    I --> P
```

### Component Hierarchy

#### Root Components
- **App.tsx** - Main application component with routing setup
- **Layout.tsx** - Application shell with navigation and layout structure

#### Page Components
- **Dashboard.tsx** - Main overview page with statistics and quick actions
- **KeysPage.tsx** - API key management interface
- **WorkflowsPage.tsx** - AI workflow generation interface
- **VerifiedMCPPage.tsx** - Pre-configured MCP server management
- **CustomMCPPage.tsx** - Custom MCP server configuration
- **PreviewPage.tsx** - Configuration file preview and validation
- **ExportImportPage.tsx** - Configuration export/import functionality

#### UI Components (src/components/ui/)
- **Button.tsx** - Reusable button component with variants
- **Input.tsx** - Styled input component with form integration

#### Specialized Components
- **CodePreview.tsx** - Syntax-highlighted code display component

### Component Design Patterns

#### State Management Pattern
```typescript
// Zustand store pattern with persistence
interface AppState {
  // State properties
  model: GeminiModel
  keys: ApiKeys
  verified: VerifiedMCP
  custom: CustomMCP[]
  
  // Actions
  setModel: (model: GeminiModel) => void
  updateKey: (key: keyof ApiKeys, value: string) => void
  // ... other actions
}
```

#### Hook Pattern
```typescript
// Custom hooks for business logic
export function useMcpTool() {
  const [isGenerating, setIsGenerating] = useState(false)
  
  const generateWorkflow = async (prompt: string) => {
    // Implementation
  }
  
  return { generateWorkflow, isGenerating }
}
```

## Routing & Navigation

### Route Structure
```
/ - Dashboard (main overview)
/keys - API key management
/workflows - AI workflow generation
/mcp/verified - Verified MCP servers
/mcp/custom - Custom MCP servers
/preview - Configuration preview
/settings - Export/Import settings
```

### Navigation Architecture
- **Desktop Navigation** - Horizontal navigation bar with icons and labels
- **Mobile Navigation** - Collapsible hamburger menu with responsive grid layout
- **Active State Management** - Visual indication of current page
- **Accessibility** - ARIA labels and keyboard navigation support

### Route Components Mapping
| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Dashboard | Main overview with stats and quick actions |
| `/keys` | KeysPage | API key configuration |
| `/workflows` | WorkflowsPage | AI workflow generation |
| `/mcp/verified` | VerifiedMCPPage | Pre-built MCP integrations |
| `/mcp/custom` | CustomMCPPage | Custom MCP server setup |
| `/preview` | PreviewPage | Configuration file preview |
| `/settings` | ExportImportPage | Export/import functionality |

## Styling Strategy

### CSS Architecture
The application uses a hybrid approach combining Tailwind CSS utilities with custom CSS variables for theming.

#### Tailwind CSS Integration
- **Utility-first approach** for rapid development
- **Responsive design** with mobile-first breakpoints
- **Component composition** using Tailwind classes

#### Custom Theme System
```css
:root {
  --color-primary: #1a73e8;
  --color-surface: #ffffff;
  --color-surface-hover: #f8f9fa;
  --color-text-primary: #202124;
  --color-text-secondary: #5f6368;
  --color-border: #dadce0;
  /* ... additional theme variables */
}
```

#### Component-specific CSS Classes
```css
.gemini-card {
  /* Consistent card styling */
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 24px;
}

.gemini-button-primary {
  /* Primary button styling */
  background: var(--color-primary);
  color: white;
  /* ... additional styles */
}
```

### Design System Elements
- **Color Palette** - Based on Google Material Design principles
- **Typography Scale** - Consistent font sizes and weights
- **Spacing System** - Standardized margins and padding
- **Component Variants** - Primary, secondary, and neutral states
- **Animation System** - Smooth transitions and micro-interactions

## State Management

### Zustand Store Architecture

#### Store Structure
```typescript
interface AppState {
  // Core Configuration
  model: GeminiModel           // Gemini model selection
  safeMode: SafeMode          // Safety mode setting
  telemetry: boolean          // Telemetry opt-in/out
  
  // Authentication
  keys: ApiKeys               // API key storage
  
  // MCP Configuration
  verified: VerifiedMCP       // Pre-configured MCP servers
  custom: CustomMCP[]         // User-defined MCP servers
  
  // Application State
  logs: string[]              // Activity logging
  
  // Actions
  // ... state mutation methods
}
```

#### State Persistence
- **Local Storage Integration** - Automatic persistence using Zustand middleware
- **Version Management** - Schema versioning for migration support
- **Data Recovery** - Graceful handling of corrupted state

#### State Management Patterns
- **Immutable Updates** - Proper state mutation using spread operators
- **Action-based Architecture** - Clear separation of state and actions
- **Type Safety** - Full TypeScript integration for compile-time checks

### Data Flow Architecture
```mermaid
graph LR
    A[User Interaction] --> B[Component]
    B --> C[Zustand Action]
    C --> D[State Update]
    D --> E[UI Re-render]
    
    F[Persistence Middleware] --> G[Local Storage]
    D --> F
    G --> H[State Hydration]
    H --> B
```

## API Integration Layer

### MCP Tool Integration
The application integrates with MCP (Model Context Protocol) servers through custom hooks and utility functions.

#### useMcpTool Hook
```typescript
interface McpToolHook {
  generateWorkflow: (prompt: string) => Promise<string>
  isGenerating: boolean
}
```

#### Integration Patterns
- **Async/Await Pattern** - Modern promise-based API calls
- **Error Handling** - Comprehensive error catching and user feedback
- **Loading States** - UI feedback during async operations
- **Mock Implementation** - Development-friendly simulation layer

### Configuration Generation
The application generates multiple configuration formats:

#### settings.json Generation
- **Gemini CLI Configuration** - Native CLI configuration format
- **Environment Variable Mapping** - Dynamic environment variable injection
- **MCP Server Configuration** - HTTP and stdio protocol support

#### Script Generation
- **PowerShell Scripts** - Windows environment variable setup
- **Batch Files** - Alternative Windows configuration method
- **Cross-platform Support** - Future extensibility for Linux/macOS

## Testing Strategy

### Testing Architecture
```mermaid
graph TD
    A[Testing Strategy] --> B[Unit Tests]
    A --> C[Integration Tests]
    A --> D[E2E Tests]
    
    B --> E[Component Testing]
    B --> F[Hook Testing]
    B --> G[Utility Testing]
    
    C --> H[State Management]
    C --> I[API Integration]
    
    D --> J[User Workflows]
    D --> K[Configuration Export]
```

### Testing Technologies
- **Jest** - Unit test framework
- **React Testing Library** - Component testing utilities
- **MSW (Mock Service Worker)** - API mocking for integration tests
- **Cypress** - End-to-end testing framework

### Test Coverage Areas
- **Component Rendering** - UI component correctness
- **State Management** - Zustand store functionality
- **Hook Behavior** - Custom hook logic validation
- **Configuration Generation** - Template output verification
- **User Flows** - Complete workflow testing

### Testing Best Practices
- **Accessibility Testing** - Screen reader and keyboard navigation
- **Responsive Testing** - Cross-device compatibility
- **Performance Testing** - Bundle size and runtime performance
- **Error Boundary Testing** - Graceful error handling validation