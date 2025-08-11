import { useState, useCallback, useRef, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useParams } from "wouter";
import ReactFlow, { 
  Node, 
  Edge, 
  Controls, 
  Background, 
  useNodesState, 
  useEdgesState,
  addEdge,
  Connection,
  ReactFlowProvider,
  Panel
} from 'reactflow';
import 'reactflow/dist/style.css';

import { N8nSidebar } from "@/components/n8n/n8n-sidebar";
import { N8nTopBar } from "@/components/n8n/n8n-top-bar";
import { N8nNodePanel } from "@/components/n8n/n8n-node-panel";
import { N8nPropertiesPanel } from "@/components/n8n/n8n-properties-panel";
import { WorkflowNode } from "@/components/workflow/workflow-node";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { WorkflowEngine } from "@/lib/workflow-engine";
import { useToast } from "@/hooks/use-toast";
import type { Workflow } from "@shared/schema";
import type { WorkflowNode as WNode } from "@/types/workflow";
import { NODE_TYPES } from "@/types/workflow";

const nodeTypes = {
  'manual-trigger': WorkflowNode,
  'webhook': WorkflowNode,
  'schedule': WorkflowNode,
  'http-request': WorkflowNode,
  'send-email': WorkflowNode,
  'database': WorkflowNode,
  'if-else': WorkflowNode,
  'loop': WorkflowNode,
  'filter': WorkflowNode,
};

const defaultWorkflow: Partial<Workflow> = {
  name: "New Workflow",
  description: "",
  nodes: [],
  edges: [],
  isActive: false
};

function WorkflowBuilderContent() {
  const { id } = useParams<{ id?: string }>();
  const { toast } = useToast();
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] = useState<any>(null);
  
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [currentExecution, setCurrentExecution] = useState<string | null>(null);
  const [isNodePanelOpen, setIsNodePanelOpen] = useState(false);

  // Fetch workflow data
  const { data: workflow, isLoading } = useQuery({
    queryKey: ['/api/workflows', id],
    enabled: !!id,
  });

  const { data: workflows } = useQuery({
    queryKey: ['/api/workflows'],
    enabled: !id,
  });

  // Save workflow mutation
  const saveWorkflowMutation = useMutation({
    mutationFn: async (workflowData: Partial<Workflow>) => {
      const method = id ? 'PUT' : 'POST';
      const url = id ? `/api/workflows/${id}` : '/api/workflows';
      const response = await apiRequest(method, url, {
        ...workflowData,
        nodes: nodes.map(node => ({
          id: node.id,
          type: node.type,
          position: node.position,
          data: node.data
        })),
        edges: edges.map(edge => ({
          id: edge.id,
          source: edge.source,
          target: edge.target,
          type: edge.type
        }))
      });
      return response.json();
    },
    onSuccess: () => {
      toast({ title: "Workflow saved successfully" });
      queryClient.invalidateQueries({ queryKey: ['/api/workflows'] });
    },
    onError: () => {
      toast({ title: "Failed to save workflow", variant: "destructive" });
    }
  });

  // Execute workflow mutation
  const executeWorkflowMutation = useMutation({
    mutationFn: async (workflowId: string) => {
      return WorkflowEngine.executeWorkflow(workflowId);
    },
    onSuccess: (execution) => {
      setIsExecuting(true);
      setCurrentExecution(execution.id);
      toast({ title: "Workflow execution started" });
    },
    onError: () => {
      toast({ title: "Failed to start workflow execution", variant: "destructive" });
    }
  });

  // Load workflow data when component mounts or ID changes
  useEffect(() => {
    if (workflow) {
      const workflowNodes = (workflow.nodes as WNode[] || []).map(node => ({
        id: node.id,
        type: node.type,
        position: node.position,
        data: node.data,
      }));
      
      const workflowEdges = (workflow.edges || []).map((edge: any) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        type: edge.type || 'default',
      }));

      setNodes(workflowNodes);
      setEdges(workflowEdges);
    }
  }, [workflow, setNodes, setEdges]);

  // Handle node connection
  const onConnect = useCallback(
    (connection: Connection) => {
      setEdges((eds) => addEdge({ ...connection, type: 'default' }, eds));
    },
    [setEdges]
  );

  // Handle node selection
  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    setSelectedNode(node);
  }, []);

  // Handle drag over for drop functionality
  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  // Handle drop to add new nodes
  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');
      if (!type || !reactFlowInstance) return;

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const nodeType = NODE_TYPES.find(nt => nt.id === type);
      if (!nodeType) return;

      const newNode: Node = {
        id: `${type}-${Date.now()}`,
        type,
        position,
        data: { ...nodeType.defaultData },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes]
  );

  // Handle node data updates
  const updateNodeData = useCallback((nodeId: string, newData: any) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === nodeId ? { ...node, data: { ...node.data, ...newData } } : node
      )
    );
  }, [setNodes]);

  // Add node directly without dragging
  const addNode = useCallback((nodeTypeId: string, position?: { x: number; y: number }) => {
    const nodeType = NODE_TYPES.find(nt => nt.id === nodeTypeId);
    if (!nodeType) return;

    const defaultPosition = position || { 
      x: Math.random() * 400 + 100, 
      y: Math.random() * 300 + 100 
    };

    const newNode: Node = {
      id: `${nodeTypeId}-${Date.now()}`,
      type: nodeTypeId,
      position: defaultPosition,
      data: {
        label: nodeType.name,
        type: nodeType.id,
        ...nodeType.defaultData
      },
    };

    setNodes((nds) => nds.concat(newNode));
    setIsNodePanelOpen(false);
  }, [setNodes]);

  // Handle workflow actions
  const handleSave = useCallback(() => {
    const workflowData = {
      ...defaultWorkflow,
      ...(workflow || {}),
      name: workflow?.name || "New Workflow",
      description: workflow?.description || "",
    };
    saveWorkflowMutation.mutate(workflowData);
  }, [workflow, saveWorkflowMutation]);

  const handleExecute = useCallback(() => {
    if (!id) {
      toast({ title: "Please save the workflow before executing", variant: "destructive" });
      return;
    }
    executeWorkflowMutation.mutate(id);
  }, [id, executeWorkflowMutation, toast]);

  const handleStop = useCallback(() => {
    setIsExecuting(false);
    setCurrentExecution(null);
    toast({ title: "Workflow execution stopped" });
  }, [toast]);

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-lg">Loading workflow...</div>
      </div>
    );
  }

  return (
    <div className="h-screen flex bg-gray-100">
      {/* Left Sidebar */}
      <N8nSidebar />
      
      {/* Main Editor */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <N8nTopBar
          workflowName={workflow?.name || "My workflow"}
          isActive={workflow?.isActive || false}
          isExecuting={isExecuting}
          onSave={handleSave}
          onExecute={handleExecute}
          onStop={handleStop}
          isSaving={saveWorkflowMutation.isPending}
        />
        
        {/* Canvas Area */}
        <div className="flex-1 relative bg-gray-100">
          <div className="absolute inset-0" ref={reactFlowWrapper}>
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onNodeClick={onNodeClick}
              onInit={setReactFlowInstance}
              onDrop={onDrop}
              onDragOver={onDragOver}
              nodeTypes={nodeTypes}
              fitView
              data-testid="workflow-canvas"
              defaultViewport={{ x: 0, y: 0, zoom: 1 }}
              style={{ background: '#f7f7f7' }}
            >
              <Background 
                color="#d1d5db" 
                gap={[20, 20]} 
                size={1}
                variant="dots"
                style={{ opacity: 0.4 }}
              />
              
              {/* Canvas Controls */}
              <Panel position="bottom-left" className="flex items-center space-x-2 bg-white rounded-lg border shadow-sm p-2">
                <button 
                  data-testid="button-zoom-out"
                  onClick={() => reactFlowInstance?.zoomOut()}
                  className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded"
                  title="Zoom out"
                >
                  <i className="fas fa-search-minus text-xs"></i>
                </button>
                <button 
                  data-testid="button-fit-view"
                  onClick={() => reactFlowInstance?.fitView()}
                  className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded"
                  title="Fit to view"
                >
                  <i className="fas fa-expand-arrows-alt text-xs"></i>
                </button>
                <button 
                  data-testid="button-zoom-in"
                  onClick={() => reactFlowInstance?.zoomIn()}
                  className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded"
                  title="Zoom in"
                >
                  <i className="fas fa-search-plus text-xs"></i>
                </button>
              </Panel>

              {/* Floating Action Buttons */}
              <Panel position="top-right" className="flex flex-col space-y-2">
                <button
                  onClick={() => setIsNodePanelOpen(true)}
                  data-testid="button-add-node"
                  className="w-10 h-10 bg-white border shadow-lg rounded-lg flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  title="Add node"
                >
                  <i className="fas fa-plus text-sm"></i>
                </button>
                <button
                  data-testid="button-add-note"
                  className="w-10 h-10 bg-white border shadow-lg rounded-lg flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  title="Add sticky note"
                >
                  <i className="fas fa-sticky-note text-sm"></i>
                </button>
              </Panel>

              {/* Execute Button (when no nodes) */}
              {nodes.length === 0 && (
                <Panel position="top-center" className="mt-20">
                  <div className="text-center">
                    <div className="w-48 h-24 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-white/80 backdrop-blur-sm">
                      <div>
                        <div className="text-gray-500 text-sm mb-2">Add first step</div>
                        <button
                          onClick={() => setIsNodePanelOpen(true)}
                          className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                        >
                          Click to add a trigger
                        </button>
                      </div>
                    </div>
                  </div>
                </Panel>
              )}
            </ReactFlow>
          </div>
        </div>
      </div>
      
      {/* Node Library Panel (conditionally shown) */}
      <N8nNodePanel 
        isOpen={isNodePanelOpen}
        onClose={() => setIsNodePanelOpen(false)}
        onAddNode={addNode}
        onDragStart={onDrop}
      />
      
      {/* Properties Panel (conditionally shown) */}
      {selectedNode && (
        <N8nPropertiesPanel
          selectedNode={selectedNode}
          onUpdateNode={updateNodeData}
        />
      )}
    </div>
  );
}

export default function WorkflowBuilder() {
  return (
    <ReactFlowProvider>
      <WorkflowBuilderContent />
    </ReactFlowProvider>
  );
}
