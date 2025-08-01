# Code Duel - Codebase Documentation

This document provides a detailed explanation of the Code Duel application's codebase.

## 1. Project Overview

Code Duel is a web application that provides a platform for solving coding problems. It features a code editor with support for multiple languages, a problem statement viewer, and a test case runner to verify solutions.

The application is built with a modern frontend stack:

-   **Vite:** A fast build tool for modern web projects.
-   **React:** A JavaScript library for building user interfaces.
-   **TypeScript:** A typed superset of JavaScript that compiles to plain JavaScript.
-   **Tailwind CSS:** A utility-first CSS framework for rapid UI development.
-   **Shadcn UI:** A collection of re-usable UI components.
-   **Monaco Editor:** The code editor that powers VS Code, providing a rich editing experience.
-   **React Router:** For handling client-side routing.

## 2. Project Structure

The project follows a standard React application structure, with a focus on modular and reusable components:

```
/
├── public/               # Static assets
├── src/                  # Source code
│   ├── components/       # Reusable UI components
│   │   ├── CodeEditor/
│   │   │   └── index.tsx # CodeEditor component
│   │   ├── ProblemStatement/
│   │   │   └── index.tsx # ProblemStatement component
│   │   ├── TestCaseArea/
│   │   │   └── index.tsx # TestCaseArea component
│   │   ├── ui/           # Shadcn UI components
│   │   └── index.ts      # Barrel file for exporting components
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   ├── pages/            # Application pages
│   │   ├── Index.tsx
│   │   └── NotFound.tsx
│   ├── App.tsx           # Main application component
│   ├── main.tsx          # Application entry point
│   └── index.css         # Global styles
├── package.json          # Project dependencies and scripts
└── vite.config.ts        # Vite configuration
```

## 3. Application Flow

The application's flow starts from the entry point `src/main.tsx` and progresses as follows:

1.  **`src/main.tsx`**: This is the first file that gets executed. It finds the `root` HTML element and renders the `App` component into it.

2.  **`src/App.tsx`**: This component is the heart of the application's structure. It sets up:
    *   **React Query Provider**: For managing server state.
    *   **Tooltip Provider**: For displaying tooltips.
    *   **Toaster**: For showing notifications.
    *   **React Router**: For defining the application's routes. It defines two routes:
        *   `/`: Renders the `Index` page, which is the main page of the application.
        *   `*`: A catch-all route that renders the `NotFound` page for any URL that doesn't match the defined routes.

3.  **`src/pages/Index.tsx`**: This is the main page of the application. It renders the user interface for the code duel, which is divided into three main parts using a resizable panel layout:
    *   **Problem Statement**: The left side of the screen.
    *   **Code Editor**: The top-right side of the screen.
    *   **Test Case Area**: The bottom-right side of the screen.

    This component also defines handler functions (`handleCodeChange`, `handleLanguageChange`, `handleRun`) that are passed as props to the `CodeEditor` component. Currently, these functions only log to the console, but they are intended to handle the logic for code execution and state management.

## 4. Core Components

The application is built around three core components, each designed to be self-contained and reusable. They are located in their own directories within `src/components/` and exported via a barrel file (`src/components/index.ts`).

### 4.1. `ProblemStatement` Component

This component is responsible for displaying the details of the coding problem.

-   **Functionality**: It's currently a static component that displays a hardcoded "Two Sum" problem.
-   **UI**: It uses `Card` and `Badge` components from Shadcn UI to present the problem title, difficulty, acceptance rate, description, examples, constraints, and related topics in a clean and organized manner.
-   **Data**: The problem data is hardcoded within the component. In a real-world application, this data would likely be fetched from an API.

### 4.2. `CodeEditor` Component

This component provides the code editing functionality.

-   **Functionality**: It integrates the **Monaco Editor**, which offers a rich, VS Code-like editing experience.
    -   **Language Selection**: A dropdown menu allows users to switch between different programming languages (C, C++, Java, JavaScript, TypeScript, Python, Go, Rust). Each language has a default "Hello World" code snippet.
    -   **Code Management**: It manages the code state internally and provides `onCodeChange` and `onLanguageChange` props to notify the parent component of any changes.
    -   **Actions**: It includes "Reset" and "Run" buttons. The "Reset" button reverts the code to the default for the selected language. The "Run" button triggers the `onRun` prop.
-   **Customization**: It defines a custom theme (`code-duel-dark`) for the Monaco Editor to match the application's design.
-   **Props**:
    -   `onCodeChange`: A function that is called when the code in the editor changes.
    -   `onLanguageChange`: A function that is called when the user selects a different language.
    -   `onRun`: A function that is called when the user clicks the "Run" button.

### 4.3. `TestCaseArea` Component

This component displays the results of the code execution against a set of test cases.

-   **Functionality**:
    -   **Test Case Display**: It shows a list of test cases and their status (passed, failed, or pending).
    -   **Detailed View**: Users can click on a test case to see detailed information in a tabbed view, including:
        -   **Input**: The input for the test case.
        -   **Expected Output**: The expected result.
        -   **Actual Output**: The output produced by the user's code.
        -   **Console**: Any console output from the user's code.
    -   **Failure Comparison**: For failed test cases, it displays a side-by-side comparison of the expected and actual outputs.
-   **Data**: Similar to the `ProblemStatement` component, the test cases are currently hardcoded with default data. In a real application, this would be populated based on the results of the code execution.
-   **Props**:
    -   `testCases`: An optional array of test case objects to display.

## 5. How It All Connects

The application's architecture is based on a clear separation of concerns:

-   The **`Index` page** acts as a container and orchestrator. It assembles the three core components (`ProblemStatement`, `CodeEditor`, `TestCaseArea`) into the final UI.
-   The **`CodeEditor`** is the primary source of user interaction. When a user writes code, changes the language, or clicks "Run", it communicates these events up to the `Index` page via props.
-   The **`Index` page** is responsible for receiving these events and (in a fully implemented version) would:
    1.  Take the code and selected language from the `CodeEditor`.
    2.  Send it to a code execution service or backend.
    3.  Receive the results (actual output, console logs, errors).
    4.  Compare the actual output with the expected output for each test case.
    5.  Update the `testCases` data and pass it down to the `TestCaseArea` component to display the results.
-   The **`ProblemStatement`** and **`TestCaseArea`** are primarily presentational components that display data. They are decoupled from the code execution logic.

This component-based architecture makes the application modular and easier to maintain. Each component has a specific responsibility, and they communicate through a well-defined interface (props).

## 6. Code Snippets and Explanations

This section provides a closer look at the code in the core components.

### 6.1. `src/pages/Index.tsx` - The Main Layout

The `Index` page is responsible for assembling the main UI.

**Layout Creation:**
It uses the `ResizablePanelGroup`, `ResizablePanel`, and `ResizableHandle` components from `shadcn/ui` to create a flexible, user-resizable layout.

```tsx
// src/pages/Index.tsx

<ResizablePanelGroup direction="horizontal" className="h-full">
  {/* Left Side - Problem Statement */}
  <ResizablePanel defaultSize={50}>
    <ProblemStatement className="h-full" />
  </ResizablePanel>
  <ResizableHandle withHandle />
  {/* Right Side - Code Editor & Test Cases */}
  <ResizablePanel defaultSize={50}>
    <ResizablePanelGroup direction="vertical">
      <ResizablePanel defaultSize={70}>
        <CodeEditor ... />
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={30}>
        <TestCaseArea className="h-full" />
      </ResizablePanel>
    </ResizablePanelGroup>
  </ResizablePanel>
</ResizablePanelGroup>
```
-   The main `ResizablePanelGroup` has a `horizontal` direction, splitting the screen into left and right panels.
-   The left panel contains the `ProblemStatement`.
-   The right panel contains another `ResizablePanelGroup`, this time with a `vertical` direction, to stack the `CodeEditor` on top of the `TestCaseArea`.

**Connecting Components:**
The `Index` page defines handler functions that are passed down to the `CodeEditor` as props. This is how the parent component can react to events happening in the child component.

```tsx
// src/pages/Index.tsx

const Index = () => {
  const handleCodeChange = (code: string) => {
    console.log("Code changed:", code);
  };

  const handleLanguageChange = (language: string) => {
    console.log("Language changed:", language);
  };

  const handleRun = () => {
    console.log("Running code...");
  };

  return (
    ...
      <CodeEditor
        onCodeChange={handleCodeChange}
        onLanguageChange={handleLanguageChange}
        onRun={handleRun}
        className="h-full"
      />
    ...
  );
};
```
-   `handleCodeChange`, `handleLanguageChange`, and `handleRun` are the functions that will eventually contain the logic for running the user's code.
-   They are passed to the `CodeEditor` component as the props `onCodeChange`, `onLanguageChange`, and `onRun`.

### 6.2. `src/components/CodeEditor/index.tsx` - The Editor

This component is the most complex, handling the code editor's state and events.

**State Management:**
It uses the `useState` hook to manage the selected language and the code in the editor.

```tsx
// src/components/CodeEditor/index.tsx

const [selectedLanguage, setSelectedLanguage] = useState<Language>(languages[3]); // Default to JavaScript
const [code, setCode] = useState(selectedLanguage.defaultCode);
```
-   `selectedLanguage` stores the currently chosen language object.
-   `code` stores the text currently in the editor. It's initialized with the default code of the selected language.

**Handling Editor Events:**
The component defines functions to handle changes from the editor and user actions.

```tsx
// src/components/CodeEditor/index.tsx

const handleLanguageChange = (languageId: string) => {
  const language = languages.find(l => l.id === languageId);
  if (language) {
    setSelectedLanguage(language);
    setCode(language.defaultCode);
    onLanguageChange?.(languageId);
    onCodeChange?.(language.defaultCode);
  }
};

const handleCodeChange = (value: string | undefined) => {
  const newCode = value || "";
  setCode(newCode);
  onCodeChange?.(newCode);
};

const handleRun = () => {
  onRun?.();
};
```
-   `handleLanguageChange`: Finds the selected language, updates the state, and calls the `onLanguageChange` and `onCodeChange` props to inform the parent.
-   `handleCodeChange`: Updates the internal `code` state and calls the `onCodeChange` prop.
-   `handleRun`: Calls the `onRun` prop passed from the parent. The `?.` is optional chaining, which ensures the function is only called if the prop was actually provided.

### 6.3. `src/components/TestCaseArea/index.tsx` - Test Results

This component is responsible for displaying the test case results.

**State and Props:**
It uses a `useState` hook to keep track of the currently selected test case. It receives the list of test cases as a prop, but also has a default set for demonstration.

```tsx
// src/components/TestCaseArea/index.tsx

export const TestCaseArea = ({ 
  testCases = defaultTestCases, 
  className = "" 
}: TestCaseAreaProps) => {
  const [selectedTestCase, setSelectedTestCase] = useState(testCases[0]?.id || "1");
  ...
}
```
-   `testCases = defaultTestCases`: This is a default parameter. If the parent component doesn't provide a `testCases` prop, the component will use the `defaultTestCases` array defined in the file.
-   `selectedTestCase`: This state variable stores the `id` of the test case the user has clicked on.

**Conditional Rendering for Status:**
The component uses helper functions to render different UI elements based on the status of a test case (`passed`, `failed`, `pending`).

```tsx
// src/components/TestCaseArea/index.tsx

const getStatusIcon = (status: TestCase['status']) => {
  switch (status) {
    case 'passed':
      return <CheckCircle className="w-4 h-4 text-test-pass" />;
    case 'failed':
      return <XCircle className="w-4 h-4 text-test-fail" />;
    case 'pending':
      return <Clock className="w-4 h-4 text-test-pending" />;
  }
};
```
-   The `getStatusIcon` function returns a different icon (with a different color) based on the `status` string. This is a clean way to handle conditional rendering. A similar function, `getStatusBadge`, is used for the status text. This pattern is used throughout the component to change styles and content dynamically based on the test results.
