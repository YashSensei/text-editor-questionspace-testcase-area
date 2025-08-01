import { useState, useRef } from "react";
import { Editor } from "@monaco-editor/react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RotateCcw, Play } from "lucide-react";

interface Language {
  id: string;
  name: string;
  monacoId: string;
  defaultCode: string;
}

const languages: Language[] = [
  {
    id: "c",
    name: "C",
    monacoId: "c",
    defaultCode: `#include <stdio.h>

int main() {
    // Your code here
    printf("Hello World\\n");
    return 0;
}`
  },
  {
    id: "cpp",
    name: "C++",
    monacoId: "cpp",
    defaultCode: `#include <iostream>
using namespace std;

int main() {
    // Your code here
    cout << "Hello World" << endl;
    return 0;
}`
  },
  {
    id: "java",
    name: "Java",
    monacoId: "java",
    defaultCode: `public class Solution {
    public static void main(String[] args) {
        // Your code here
        System.out.println("Hello World");
    }
}`
  },
  {
    id: "js",
    name: "JavaScript",
    monacoId: "javascript",
    defaultCode: `// Your code here
console.log("Hello World");`
  },
  {
    id: "ts",
    name: "TypeScript",
    monacoId: "typescript",
    defaultCode: `// Your code here
console.log("Hello World");`
  },
  {
    id: "python",
    name: "Python",
    monacoId: "python",
    defaultCode: `# Your code here
print("Hello World")`
  },
  {
    id: "golang",
    name: "Go",
    monacoId: "go",
    defaultCode: `package main

import "fmt"

func main() {
    // Your code here
    fmt.Println("Hello World")
}`
  },
  {
    id: "rust",
    name: "Rust",
    monacoId: "rust",
    defaultCode: `fn main() {
    // Your code here
    println!("Hello World");
}`
  }
];

interface CodeEditorProps {
  onCodeChange?: (code: string) => void;
  onLanguageChange?: (language: string) => void;
  onRun?: () => void;
  className?: string;
}

export const CodeEditor = ({ 
  onCodeChange, 
  onLanguageChange, 
  onRun, 
  className = "" 
}: CodeEditorProps) => {
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(languages[3]); // Default to JavaScript
  const [code, setCode] = useState(selectedLanguage.defaultCode);
  const editorRef = useRef<any>(null);

  const handleEditorDidMount = (editor: any, monaco: any) => {
    editorRef.current = editor;
    
    // Configure Monaco theme to match our design
    monaco.editor.defineTheme('code-duel-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '6B7280', fontStyle: 'italic' },
        { token: 'keyword', foreground: '10B981' },
        { token: 'string', foreground: 'F59E0B' },
        { token: 'number', foreground: '8B5CF6' },
        { token: 'type', foreground: '3B82F6' },
        { token: 'function', foreground: 'EC4899' },
      ],
      colors: {
        'editor.background': '#1A1D23',
        'editor.foreground': '#F3F4F6',
        'editor.lineHighlightBackground': '#252830',
        'editor.selectionBackground': '#10B98140',
        'editor.selectionHighlightBackground': '#10B98120',
        'editorCursor.foreground': '#10B981',
        'editorLineNumber.foreground': '#6B7280',
        'editorLineNumber.activeForeground': '#10B981',
        'editor.inactiveSelectionBackground': '#10B98120',
        'editor.wordHighlightBackground': '#10B98120',
        'editor.wordHighlightStrongBackground': '#10B98130',
      }
    });
    
    monaco.editor.setTheme('code-duel-dark');
  };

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

  const handleReset = () => {
    setCode(selectedLanguage.defaultCode);
    onCodeChange?.(selectedLanguage.defaultCode);
  };

  const handleRun = () => {
    onRun?.();
  };

  return (
    <div className={`flex flex-col h-full bg-card border border-border rounded-lg overflow-hidden ${className}`}>
      
      <div className="flex items-center justify-between p-3 border-b border-border bg-secondary/50">
        <div className="flex items-center gap-3">
          <Select value={selectedLanguage.id} onValueChange={handleLanguageChange}>
            <SelectTrigger className="w-32 h-8 bg-secondary border-border text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border">
              {languages.map((lang) => (
                <SelectItem key={lang.id} value={lang.id} className="text-sm">
                  {lang.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            className="h-8 px-2 text-muted-foreground hover:text-foreground hover:bg-muted"
          >
            <RotateCcw className="w-4 h-4 mr-1" />
            Reset
          </Button>
        </div>

        <Button
          onClick={handleRun}
          size="sm"
          className="h-8 px-3 bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <Play className="w-4 h-4 mr-1" />
          Run
        </Button>
      </div>

      {/* Editor */}
      <div className="flex-1 relative">
        <Editor
          height="100%"
          language={selectedLanguage.monacoId}
          value={code}
          onChange={handleCodeChange}
          onMount={handleEditorDidMount}
          theme="code-duel-dark"
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            fontFamily: "'JetBrains Mono', 'Fira Code', 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace",
            lineNumbers: "on",
            roundedSelection: false,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            insertSpaces: true,
            wordWrap: "on",
            renderLineHighlight: "line",
            selectionHighlight: false,
            cursorBlinking: "smooth",
            cursorSmoothCaretAnimation: "on",
            smoothScrolling: true,
            contextmenu: false,
            quickSuggestions: {
              other: true,
              comments: false,
              strings: false
            },
            suggestOnTriggerCharacters: true,
            acceptSuggestionOnCommitCharacter: true,
            acceptSuggestionOnEnter: "on",
            accessibilitySupport: "off",
            padding: { top: 16, bottom: 16 }
          }}
        />
      </div>
    </div>
  );
};