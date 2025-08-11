import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { WorkflowEngine } from "@/lib/workflow-engine";

interface DebugPanelProps {
  workflowId?: string;
  executionId: string | null;
  isExecuting: boolean;
}

interface LogEntry {
  id: string;
  nodeId: string;
  nodeName: string;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'skipped';
  timestamp: string;
  message: string;
  duration?: number;
  output?: any;
  error?: string;
}

export function DebugPanel({ workflowId, executionId, isExecuting }: DebugPanelProps) {
  const [logs, setLogs] = useState<LogEntry[]>([]);

  // Fetch execution data
  const { data: execution, refetch: refetchExecution } = useQuery({
    queryKey: ['/api/executions', executionId],
    enabled: !!executionId,
    refetchInterval: isExecuting ? 1000 : false,
  });

  // Fetch node executions
  const { data: nodeExecutions, refetch: refetchNodeExecutions } = useQuery({
    queryKey: ['/api/executions', executionId, 'nodes'],
    enabled: !!executionId,
    refetchInterval: isExecuting ? 1000 : false,
  });

  // Transform execution data into log entries
  useEffect(() => {
    if (execution && nodeExecutions) {
      const logEntries: LogEntry[] = [];
      
      // Add execution start log
      logEntries.push({
        id: `exec-${execution.id}`,
        nodeId: 'execution',
        nodeName: 'Workflow Execution',
        status: execution.status as 'pending' | 'running' | 'completed' | 'failed' | 'skipped',
        timestamp: execution.startedAt,
        message: `Workflow execution ${execution.status}`,
      });

      // Add node execution logs
      (nodeExecutions as any[]).forEach((nodeExec: any) => {
        logEntries.push({
          id: nodeExec.id,
          nodeId: nodeExec.nodeId,
          nodeName: nodeExec.nodeId.replace(/\d+$/, '').replace(/-/g, ' ').replace(/\b\w/g, (l: string) => l.toUpperCase()),
          status: nodeExec.status,
          timestamp: nodeExec.startedAt || nodeExec.completedAt,
          message: nodeExec.error || getNodeMessage(nodeExec),
          duration: nodeExec.duration,
          output: nodeExec.output,
          error: nodeExec.error,
        });
      });

      // Sort by timestamp
      logEntries.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
      setLogs(logEntries);
    }
  }, [execution, nodeExecutions]);

  const getNodeMessage = (nodeExec: any) => {
    if (nodeExec.status === 'completed') {
      if (nodeExec.nodeId.includes('http-request')) {
        const output = nodeExec.output;
        return `HTTP request completed - ${output?.status || 'Unknown'} ${output?.statusText || ''} (${nodeExec.duration}ms)`;
      }
      return `Node completed successfully${nodeExec.duration ? ` (${nodeExec.duration}ms)` : ''}`;
    }
    if (nodeExec.status === 'running') {
      return 'Node is executing...';
    }
    if (nodeExec.status === 'failed') {
      return nodeExec.error || 'Node execution failed';
    }
    return 'Waiting to execute';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running': return 'fas fa-spinner fa-spin text-yellow-500';
      case 'completed': return 'fas fa-check-circle text-green-500';
      case 'failed': return 'fas fa-times-circle text-red-500';
      case 'pending': return 'fas fa-clock text-gray-400';
      default: return 'fas fa-circle text-gray-400';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'bg-yellow-400 animate-pulse';
      case 'completed': return 'bg-green-400';
      case 'failed': return 'bg-red-400';
      case 'pending': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const clearLogs = () => {
    setLogs([]);
  };

  const exportLogs = () => {
    const logData = JSON.stringify(logs, null, 2);
    const blob = new Blob([logData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `workflow-logs-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="h-64 bg-white border-t border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="text-lg font-semibold text-gray-900">Execution Log</h2>
          <div className="flex space-x-2">
            <Button
              data-testid="button-clear-logs"
              variant="outline"
              size="sm"
              onClick={clearLogs}
            >
              <i className="fas fa-trash mr-1"></i>Clear
            </Button>
            <Button
              data-testid="button-export-logs"
              variant="outline"
              size="sm"
              onClick={exportLogs}
              disabled={logs.length === 0}
            >
              <i className="fas fa-download mr-1"></i>Export
            </Button>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">Status:</span>
          <span className="text-sm text-gray-900 font-medium" data-testid="text-execution-status">
            {execution?.status || 'No execution'}
          </span>
          {execution && (
            <div className={`w-2 h-2 rounded-full ${getStatusColor((execution as any).status)}`}></div>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-4 space-y-3">
            {logs.length === 0 ? (
              <div className="flex items-center justify-center h-32 text-gray-500">
                <div className="text-center">
                  <i className="fas fa-list-alt text-2xl mb-2"></i>
                  <div>No execution logs available</div>
                  <div className="text-sm">Start a workflow to see execution details</div>
                </div>
              </div>
            ) : (
              logs.map((log) => (
                <div 
                  key={log.id} 
                  data-testid={`log-entry-${log.id}`}
                  className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg"
                >
                  <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                    <i className={getStatusIcon(log.status)}></i>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-medium text-gray-900">{log.nodeName}</span>
                      <span className="text-xs text-gray-500">{log.status}</span>
                      <span className="text-xs text-gray-400">{formatTimestamp(log.timestamp)}</span>
                    </div>
                    <div className="text-xs text-gray-600">{log.message}</div>
                    {log.output && (
                      <div className="mt-2">
                        <Button
                          data-testid={`button-view-output-${log.id}`}
                          variant="link"
                          size="sm"
                          className="p-0 h-auto text-xs text-primary-600 hover:text-primary-700"
                          onClick={() => {
                            console.log('Node output:', log.output);
                            alert(`Output: ${JSON.stringify(log.output, null, 2)}`);
                          }}
                        >
                          View Output Data →
                        </Button>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className={`w-2 h-2 rounded-full ${getStatusColor(log.status)}`}></div>
                    <span className={`text-xs font-medium ${
                      log.status === 'completed' ? 'text-green-600' :
                      log.status === 'failed' ? 'text-red-600' :
                      log.status === 'running' ? 'text-yellow-600' : 'text-gray-600'
                    }`}>
                      {log.status === 'completed' ? 'Success' :
                       log.status === 'failed' ? 'Failed' :
                       log.status === 'running' ? 'Running' : 'Pending'}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
