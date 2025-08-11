import { type Workflow, type InsertWorkflow, type WorkflowExecution, type InsertWorkflowExecution, type NodeExecution, type InsertNodeExecution } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Workflows
  getWorkflow(id: string): Promise<Workflow | undefined>;
  getAllWorkflows(): Promise<Workflow[]>;
  createWorkflow(workflow: InsertWorkflow): Promise<Workflow>;
  updateWorkflow(id: string, workflow: Partial<InsertWorkflow>): Promise<Workflow | undefined>;
  deleteWorkflow(id: string): Promise<boolean>;
  
  // Workflow Executions
  getWorkflowExecution(id: string): Promise<WorkflowExecution | undefined>;
  getWorkflowExecutions(workflowId: string): Promise<WorkflowExecution[]>;
  createWorkflowExecution(execution: InsertWorkflowExecution): Promise<WorkflowExecution>;
  updateWorkflowExecution(id: string, execution: Partial<InsertWorkflowExecution>): Promise<WorkflowExecution | undefined>;
  
  // Node Executions
  getNodeExecutions(executionId: string): Promise<NodeExecution[]>;
  createNodeExecution(nodeExecution: InsertNodeExecution): Promise<NodeExecution>;
  updateNodeExecution(id: string, nodeExecution: Partial<InsertNodeExecution>): Promise<NodeExecution | undefined>;
}

export class MemStorage implements IStorage {
  private workflows: Map<string, Workflow> = new Map();
  private workflowExecutions: Map<string, WorkflowExecution> = new Map();
  private nodeExecutions: Map<string, NodeExecution> = new Map();

  constructor() {
    // Initialize with a sample workflow
    const sampleWorkflow: Workflow = {
      id: "sample-workflow-1",
      name: "Sample API Workflow",
      description: "A sample workflow that makes an HTTP request and processes the response",
      nodes: [
        {
          id: "trigger-1",
          type: "manual-trigger",
          position: { x: 100, y: 100 },
          data: { label: "Manual Trigger" }
        },
        {
          id: "http-1",
          type: "http-request",
          position: { x: 400, y: 100 },
          data: { 
            label: "HTTP Request",
            method: "GET",
            url: "https://jsonplaceholder.typicode.com/posts/1",
            headers: {},
            timeout: 30
          }
        }
      ],
      edges: [
        {
          id: "e1-2",
          source: "trigger-1",
          target: "http-1",
          type: "default"
        }
      ],
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    this.workflows.set(sampleWorkflow.id, sampleWorkflow);
  }

  async getWorkflow(id: string): Promise<Workflow | undefined> {
    return this.workflows.get(id);
  }

  async getAllWorkflows(): Promise<Workflow[]> {
    return Array.from(this.workflows.values());
  }

  async createWorkflow(insertWorkflow: InsertWorkflow): Promise<Workflow> {
    const id = randomUUID();
    const now = new Date();
    const workflow: Workflow = {
      ...insertWorkflow,
      id,
      createdAt: now,
      updatedAt: now,
    };
    this.workflows.set(id, workflow);
    return workflow;
  }

  async updateWorkflow(id: string, updates: Partial<InsertWorkflow>): Promise<Workflow | undefined> {
    const existing = this.workflows.get(id);
    if (!existing) return undefined;

    const updated: Workflow = {
      ...existing,
      ...updates,
      updatedAt: new Date(),
    };
    this.workflows.set(id, updated);
    return updated;
  }

  async deleteWorkflow(id: string): Promise<boolean> {
    return this.workflows.delete(id);
  }

  async getWorkflowExecution(id: string): Promise<WorkflowExecution | undefined> {
    return this.workflowExecutions.get(id);
  }

  async getWorkflowExecutions(workflowId: string): Promise<WorkflowExecution[]> {
    return Array.from(this.workflowExecutions.values()).filter(
      execution => execution.workflowId === workflowId
    );
  }

  async createWorkflowExecution(insertExecution: InsertWorkflowExecution): Promise<WorkflowExecution> {
    const id = randomUUID();
    const execution: WorkflowExecution = {
      ...insertExecution,
      id,
      startedAt: new Date(),
      completedAt: null,
    };
    this.workflowExecutions.set(id, execution);
    return execution;
  }

  async updateWorkflowExecution(id: string, updates: Partial<InsertWorkflowExecution>): Promise<WorkflowExecution | undefined> {
    const existing = this.workflowExecutions.get(id);
    if (!existing) return undefined;

    const updated: WorkflowExecution = {
      ...existing,
      ...updates,
    };
    this.workflowExecutions.set(id, updated);
    return updated;
  }

  async getNodeExecutions(executionId: string): Promise<NodeExecution[]> {
    return Array.from(this.nodeExecutions.values()).filter(
      nodeExecution => nodeExecution.executionId === executionId
    );
  }

  async createNodeExecution(insertNodeExecution: InsertNodeExecution): Promise<NodeExecution> {
    const id = randomUUID();
    const nodeExecution: NodeExecution = {
      ...insertNodeExecution,
      id,
    };
    this.nodeExecutions.set(id, nodeExecution);
    return nodeExecution;
  }

  async updateNodeExecution(id: string, updates: Partial<InsertNodeExecution>): Promise<NodeExecution | undefined> {
    const existing = this.nodeExecutions.get(id);
    if (!existing) return undefined;

    const updated: NodeExecution = {
      ...existing,
      ...updates,
    };
    this.nodeExecutions.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
