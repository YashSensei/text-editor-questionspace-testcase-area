import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, BarChart3 } from "lucide-react";

interface ProblemStatementProps {
  className?: string;
}

export const ProblemStatement = ({ className = "" }: ProblemStatementProps) => {
  return (
    <div className={`flex flex-col h-full bg-card border border-border rounded-lg overflow-hidden ${className}`}>
      {/* Header */}
      <div className="p-4 border-b border-border bg-secondary/50">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-xl font-semibold text-foreground">1. Two Sum</h1>
          <Badge className="bg-primary/20 text-primary border-primary/30">Easy</Badge>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <BarChart3 className="w-4 h-4" />
            <span>Acceptance Rate: 51.3%</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>4.2M+ submissions</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>Time Limit: 5 mins</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">
        {/* Problem Description */}
        <div>
          <h2 className="text-lg font-medium text-foreground mb-3">Problem Description</h2>
          <div className="prose prose-sm text-muted-foreground max-w-none">
            <p className="mb-4">
              Given an array of integers <code className="bg-muted px-1 py-0.5 rounded text-foreground">nums</code> and an integer <code className="bg-muted px-1 py-0.5 rounded text-foreground">target</code>, 
              return <em>indices of the two numbers such that they add up to target</em>.
            </p>
            <p className="mb-4">
              You may assume that each input would have <strong>exactly one solution</strong>, and you may not use the same element twice.
            </p>
            <p>
              You can return the answer in any order.
            </p>
          </div>
        </div>

        {/* Examples */}
        <div>
          <h2 className="text-lg font-medium text-foreground mb-3">Examples</h2>
          
          <div className="space-y-4">
            <Card className="p-4 bg-editor border-border">
              <h3 className="font-medium text-foreground mb-2">Example 1:</h3>
              <div className="space-y-2 font-mono text-sm">
                <div>
                  <span className="text-muted-foreground">Input: </span>
                  <span className="text-foreground">nums = [2,7,11,15], target = 9</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Output: </span>
                  <span className="text-foreground">[0,1]</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Explanation: </span>
                  <span className="text-foreground">Because nums[0] + nums[1] == 9, we return [0, 1].</span>
                </div>
              </div>
            </Card>

            <Card className="p-4 bg-editor border-border">
              <h3 className="font-medium text-foreground mb-2">Example 2:</h3>
              <div className="space-y-2 font-mono text-sm">
                <div>
                  <span className="text-muted-foreground">Input: </span>
                  <span className="text-foreground">nums = [3,2,4], target = 6</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Output: </span>
                  <span className="text-foreground">[1,2]</span>
                </div>
              </div>
            </Card>

            <Card className="p-4 bg-editor border-border">
              <h3 className="font-medium text-foreground mb-2">Example 3:</h3>
              <div className="space-y-2 font-mono text-sm">
                <div>
                  <span className="text-muted-foreground">Input: </span>
                  <span className="text-foreground">nums = [3,3], target = 6</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Output: </span>
                  <span className="text-foreground">[0,1]</span>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Constraints */}
        <div>
          <h2 className="text-lg font-medium text-foreground mb-3">Constraints</h2>
          <Card className="p-4 bg-editor border-border">
            <ul className="space-y-1 font-mono text-sm text-muted-foreground">
              <li>• 2 ≤ nums.length ≤ 10⁴</li>
              <li>• -10⁹ ≤ nums[i] ≤ 10⁹</li>
              <li>• -10⁹ ≤ target ≤ 10⁹</li>
              <li>• <strong className="text-foreground">Only one valid answer exists.</strong></li>
            </ul>
          </Card>
        </div>

        {/* Follow-up */}
        <div>
          <h2 className="text-lg font-medium text-foreground mb-3">Follow-up</h2>
          <Card className="p-4 bg-muted/50 border-border">
            <p className="text-sm text-muted-foreground">
              Can you come up with an algorithm that is less than <code className="bg-muted px-1 py-0.5 rounded text-foreground">O(n²)</code> time complexity?
            </p>
          </Card>
        </div>

        {/* Tags */}
        <div>
          <h2 className="text-lg font-medium text-foreground mb-3">Related Topics</h2>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="bg-secondary/50">Array</Badge>
            <Badge variant="outline" className="bg-secondary/50">Hash Table</Badge>
            <Badge variant="outline" className="bg-secondary/50">Two Pointers</Badge>
          </div>
        </div>
      </div>
    </div>
  );
};
