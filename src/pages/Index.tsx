import { CodeEditor, TestCaseArea, ProblemStatement } from "@/components";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";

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
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto h-[calc(100vh-2rem)]">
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
                <CodeEditor
                  onCodeChange={handleCodeChange}
                  onLanguageChange={handleLanguageChange}
                  onRun={handleRun}
                  className="h-full"
                />
              </ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize={30}>
                <TestCaseArea className="h-full" />
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
};

export default Index;
