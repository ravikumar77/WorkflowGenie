import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWorkflowSchema, insertWorkflowExecutionSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Workflow routes
  app.get("/api/workflows", async (req, res) => {
    try {
      const workflows = await storage.getAllWorkflows();
      res.json(workflows);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch workflows" });
    }
  });

  app.get("/api/workflows/:id", async (req, res) => {
    try {
      const workflow = await storage.getWorkflow(req.params.id);
      if (!workflow) {
        return res.status(404).json({ message: "Workflow not found" });
      }
      res.json(workflow);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch workflow" });
    }
  });

  app.post("/api/workflows", async (req, res) => {
    try {
      const validatedData = insertWorkflowSchema.parse(req.body);
      const workflow = await storage.createWorkflow(validatedData);
      res.status(201).json(workflow);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid workflow data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create workflow" });
    }
  });

  app.put("/api/workflows/:id", async (req, res) => {
    try {
      const validatedData = insertWorkflowSchema.partial().parse(req.body);
      const workflow = await storage.updateWorkflow(req.params.id, validatedData);
      if (!workflow) {
        return res.status(404).json({ message: "Workflow not found" });
      }
      res.json(workflow);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid workflow data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update workflow" });
    }
  });

  app.delete("/api/workflows/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteWorkflow(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Workflow not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete workflow" });
    }
  });

  // Workflow execution routes
  app.get("/api/workflows/:workflowId/executions", async (req, res) => {
    try {
      const executions = await storage.getWorkflowExecutions(req.params.workflowId);
      res.json(executions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch executions" });
    }
  });

  app.post("/api/workflows/:workflowId/execute", async (req, res) => {
    try {
      const workflow = await storage.getWorkflow(req.params.workflowId);
      if (!workflow) {
        return res.status(404).json({ message: "Workflow not found" });
      }

      const execution = await storage.createWorkflowExecution({
        workflowId: req.params.workflowId,
        status: "running",
        logs: [],
        input: req.body.input || null,
        output: null,
        completedAt: null,
      });

      // Start workflow execution in background
      executeWorkflow(execution.id, workflow).catch(console.error);

      res.status(201).json(execution);
    } catch (error) {
      res.status(500).json({ message: "Failed to start workflow execution" });
    }
  });

  app.get("/api/executions/:executionId", async (req, res) => {
    try {
      const execution = await storage.getWorkflowExecution(req.params.executionId);
      if (!execution) {
        return res.status(404).json({ message: "Execution not found" });
      }
      res.json(execution);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch execution" });
    }
  });

  app.get("/api/executions/:executionId/nodes", async (req, res) => {
    try {
      const nodeExecutions = await storage.getNodeExecutions(req.params.executionId);
      res.json(nodeExecutions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch node executions" });
    }
  });

  // Webhook endpoint for triggering workflows
  app.post("/api/webhook/:workflowId", async (req, res) => {
    try {
      const workflow = await storage.getWorkflow(req.params.workflowId);
      if (!workflow || !workflow.isActive) {
        return res.status(404).json({ message: "Workflow not found or inactive" });
      }

      const execution = await storage.createWorkflowExecution({
        workflowId: req.params.workflowId,
        status: "running",
        logs: [],
        input: req.body,
        output: null,
        completedAt: null,
      });

      // Start workflow execution in background
      executeWorkflow(execution.id, workflow).catch(console.error);

      res.status(202).json({ executionId: execution.id, message: "Workflow execution started" });
    } catch (error) {
      res.status(500).json({ message: "Failed to trigger workflow" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

// Simple workflow execution engine
async function executeWorkflow(executionId: string, workflow: any) {
  try {
    const nodes = workflow.nodes || [];
    const edges = workflow.edges || [];
    
    // Find start node (trigger)
    const triggerNode = nodes.find((node: any) => node.type === 'manual-trigger' || node.type === 'webhook');
    if (!triggerNode) {
      await storage.updateWorkflowExecution(executionId, {
        status: "failed",
        completedAt: new Date(),
        logs: ["No trigger node found"]
      });
      return;
    }

    let currentNodes = [triggerNode];
    const executedNodes = new Set<string>();
    const logs: string[] = [];

    while (currentNodes.length > 0) {
      const nextNodes: any[] = [];

      for (const node of currentNodes) {
        if (executedNodes.has(node.id)) continue;

        const startTime = Date.now();
        
        // Create node execution record
        const nodeExecution = await storage.createNodeExecution({
          executionId,
          nodeId: node.id,
          status: "running",
          startedAt: new Date(),
          completedAt: null,
          input: null,
          output: null,
          error: null,
          duration: null,
        });

        try {
          // Execute node based on type
          let output: any = null;
          
          if (node.type === 'manual-trigger' || node.type === 'webhook') {
            output = { triggered: true, timestamp: new Date().toISOString() };
            logs.push(`${node.id}: Triggered successfully`);
          } else if (node.type === 'http-request') {
            const { url, method = 'GET', headers = {}, timeout = 30 } = node.data || {};
            if (url) {
              try {
                const response = await fetch(url, {
                  method,
                  headers,
                  signal: AbortSignal.timeout(timeout * 1000),
                });
                
                const data = await response.json();
                output = {
                  status: response.status,
                  statusText: response.statusText,
                  data,
                  headers: Object.fromEntries(response.headers.entries()),
                };
                logs.push(`${node.id}: HTTP ${method} ${url} - ${response.status} ${response.statusText}`);
              } catch (error) {
                throw new Error(`HTTP request failed: ${(error as Error).message}`);
              }
            } else {
              throw new Error("URL is required for HTTP request");
            }
          } else if (node.type === 'if-else') {
            // Simple condition evaluation (placeholder)
            output = { condition: true, branch: 'true' };
            logs.push(`${node.id}: Condition evaluated to true`);
          }

          const duration = Date.now() - startTime;
          
          // Update node execution as completed
          await storage.updateNodeExecution(nodeExecution.id, {
            status: "completed",
            completedAt: new Date(),
            output,
            duration,
          });

          executedNodes.add(node.id);

          // Find next nodes
          const outgoingEdges = edges.filter((edge: any) => edge.source === node.id);
          for (const edge of outgoingEdges) {
            const nextNode = nodes.find((n: any) => n.id === edge.target);
            if (nextNode && !executedNodes.has(nextNode.id)) {
              nextNodes.push(nextNode);
            }
          }

        } catch (error) {
          const duration = Date.now() - startTime;
          
          // Update node execution as failed
          await storage.updateNodeExecution(nodeExecution.id, {
            status: "failed",
            completedAt: new Date(),
            error: (error as Error).message,
            duration,
          });

          logs.push(`${node.id}: Failed - ${(error as Error).message}`);
          
          // Stop execution on error
          await storage.updateWorkflowExecution(executionId, {
            status: "failed",
            completedAt: new Date(),
            logs,
          });
          return;
        }
      }

      currentNodes = nextNodes;
    }

    // Mark execution as completed
    await storage.updateWorkflowExecution(executionId, {
      status: "completed",
      completedAt: new Date(),
      logs,
    });

  } catch (error) {
    await storage.updateWorkflowExecution(executionId, {
      status: "failed",
      completedAt: new Date(),
      logs: [`Execution failed: ${(error as Error).message}`],
    });
  }
}
