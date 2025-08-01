import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Clock, ChevronRight } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface TestCase {
  id: string;
  name: string;
  input: string;
  expectedOutput: string;
  actualOutput?: string;
  userOutput?: string;
  status: 'pending' | 'passed' | 'failed';
  executionTime?: number;
}

interface TestCaseAreaProps {
  testCases?: TestCase[];
  className?: string;
}

const defaultTestCases: TestCase[] = [
  {
    id: "1",
    name: "Test Case 1",
    input: `nums = [2,7,11,15], target = 9`,
    expectedOutput: `[0,1]`,
    actualOutput: `[0,1]`,
    userOutput: `Processing...`,
    status: 'passed',
    executionTime: 12
  },
  {
    id: "2", 
    name: "Test Case 2",
    input: `nums = [3,2,4], target = 6`,
    expectedOutput: `[1,2]`,
    actualOutput: `[1,2]`,
    userOutput: `Processing...`,
    status: 'passed',
    executionTime: 8
  },
  {
    id: "3",
    name: "Test Case 3", 
    input: `nums = [3,3], target = 6`,
    expectedOutput: `[0,1]`,
    actualOutput: `[1,0]`,
    userOutput: `Error: Index out of bounds`,
    status: 'failed',
    executionTime: 15
  },
  {
    id: "4",
    name: "Test Case 4",
    input: `nums = [1,2,3,4,5], target = 8`,
    expectedOutput: `[2,4]`,
    actualOutput: ``,
    userOutput: ``,
    status: 'pending',
    executionTime: undefined
  }
];

export const TestCaseArea = ({ 
  testCases = defaultTestCases, 
  className = "" 
}: TestCaseAreaProps) => {
  const [selectedTestCase, setSelectedTestCase] = useState(testCases[0]?.id || "1");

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

  const getStatusBadge = (status: TestCase['status']) => {
    const variants = {
      passed: 'bg-test-pass/20 text-test-pass border-test-pass/30',
      failed: 'bg-test-fail/20 text-test-fail border-test-fail/30', 
      pending: 'bg-test-pending/20 text-test-pending border-test-pending/30'
    };

    return (
      <Badge variant="outline" className={`${variants[status]} border`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const passedCount = testCases.filter(tc => tc.status === 'passed').length;
  const totalCount = testCases.length;

  return (
    <div className={`flex flex-col h-full bg-card border border-border rounded-lg overflow-hidden ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b border-border bg-secondary/50">
        <h3 className="text-sm font-medium text-foreground">Test Cases</h3>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs">
            {passedCount}/{totalCount} Passed
          </Badge>
        </div>
      </div>

      {/* Test Cases List & Details */}
      <div className="flex-1 flex overflow-hidden">
        {/* Test Cases Sidebar */}
        <ScrollArea className="w-48 border-r border-border bg-secondary/20">
          <div className="p-2 space-y-1">
            {testCases.map((testCase) => (
              <button
                key={testCase.id}
                onClick={() => setSelectedTestCase(testCase.id)}
                className={`w-full flex items-center justify-between p-2 text-left rounded-md text-sm transition-colors ${
                  selectedTestCase === testCase.id
                    ? 'bg-primary/20 text-primary border border-primary/30'
                    : 'hover:bg-muted text-muted-foreground hover:text-foreground'
                }`}
              >
                <div className="flex items-center gap-2">
                  {getStatusIcon(testCase.status)}
                  <span>{testCase.name}</span>
                </div>
                <ChevronRight className="w-4 h-4 opacity-50" />
              </button>
            ))}
          </div>
        </ScrollArea>

        {/* Test Case Details */}
        <ScrollArea className="flex-1">
          <div className="p-4">
            {(() => {
              const testCase = testCases.find(tc => tc.id === selectedTestCase);
              if (!testCase) return null;

              return (
                <div className="space-y-4">
                {/* Status & Execution Time */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(testCase.status)}
                    <span className="font-medium">{testCase.name}</span>
                    {getStatusBadge(testCase.status)}
                  </div>
                  {testCase.executionTime && (
                    <Badge variant="outline" className="text-xs bg-muted">
                      {testCase.executionTime}ms
                    </Badge>
                  )}
                </div>

                {/* Input/Output Tabs */}
                <Tabs defaultValue="input" className="w-full">
                  <TabsList className="grid w-full grid-cols-4 bg-muted">
                    <TabsTrigger value="input" className="text-xs">Input</TabsTrigger>
                    <TabsTrigger value="expected" className="text-xs">Expected</TabsTrigger>
                    <TabsTrigger value="actual" className="text-xs">Output</TabsTrigger>
                    <TabsTrigger value="console" className="text-xs">Console</TabsTrigger>
                  </TabsList>

                  <TabsContent value="input" className="mt-3">
                    <Card className="p-3 bg-editor border-border">
                      <pre className="text-sm text-foreground font-mono whitespace-pre-wrap">
                        {testCase.input}
                      </pre>
                    </Card>
                  </TabsContent>

                  <TabsContent value="expected" className="mt-3">
                    <Card className="p-3 bg-editor border-border">
                      <pre className="text-sm text-foreground font-mono whitespace-pre-wrap">
                        {testCase.expectedOutput}
                      </pre>
                    </Card>
                  </TabsContent>

                  <TabsContent value="actual" className="mt-3">
                    <Card className={`p-3 border ${
                      testCase.status === 'passed' 
                        ? 'bg-test-pass/10 border-test-pass/30' 
                        : testCase.status === 'failed'
                        ? 'bg-test-fail/10 border-test-fail/30'
                        : 'bg-editor border-border'
                    }`}>
                      <pre className="text-sm text-foreground font-mono whitespace-pre-wrap">
                        {testCase.actualOutput || (testCase.status === 'pending' ? 'Not executed yet' : 'No output')}
                      </pre>
                    </Card>
                  </TabsContent>

                  <TabsContent value="console" className="mt-3">
                    <Card className="p-3 bg-editor border-border">
                      <pre className="text-sm text-muted-foreground font-mono whitespace-pre-wrap">
                        {testCase.userOutput || 'No console output'}
                      </pre>
                    </Card>
                  </TabsContent>
                </Tabs>

                {/* Comparison for failed tests */}
                {testCase.status === 'failed' && testCase.actualOutput && (
                  <div className="pt-2 border-t border-border">
                    <h4 className="text-sm font-medium text-destructive mb-2">Differences Found</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Expected</p>
                        <Card className="p-2 bg-test-pass/10 border-test-pass/30">
                          <code className="text-xs font-mono text-test-pass">
                            {testCase.expectedOutput}
                          </code>
                        </Card>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Actual</p>
                        <Card className="p-2 bg-test-fail/10 border-test-fail/30">
                          <code className="text-xs font-mono text-test-fail">
                            {testCase.actualOutput}
                          </code>
                        </Card>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
        </ScrollArea>
      </div>
    </div>
  );
};
