import { apiRequest } from "@/lib/queryClient";
import type { Workflow, WorkflowExecution } from "@shared/schema";

export class WorkflowEngine {
  static async executeWorkflow(workflowId: string, input?: any): Promise<WorkflowExecution> {
    const response = await apiRequest('POST', `/api/workflows/${workflowId}/execute`, { input });
    return response.json();
  }

  static async getExecution(executionId: string): Promise<WorkflowExecution> {
    const response = await apiRequest('GET', `/api/executions/${executionId}`);
    return response.json();
  }

  static async getNodeExecutions(executionId: string) {
    const response = await apiRequest('GET', `/api/executions/${executionId}/nodes`);
    return response.json();
  }

  static async getWorkflowExecutions(workflowId: string): Promise<WorkflowExecution[]> {
    const response = await apiRequest('GET', `/api/workflows/${workflowId}/executions`);
    return response.json();
  }
}
