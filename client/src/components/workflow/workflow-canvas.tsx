import { useCallback, useRef, useState } from "react";
import ReactFlow, { 
  Node, 
  Edge, 
  Controls, 
  Background, 
  useNodesState, 
  useEdgesState,
  addEdge,
  Connection,
  Panel,
  ReactFlowInstance
} from 'reactflow';
import { WorkflowNode } from "./workflow-node";
import { NODE_TYPES } from "@/types/workflow";
import type { WorkflowNode as WNode } from "@/types/workflow";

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

interface WorkflowCanvasProps {
  nodes: Node[];
  edges: Edge[];
  onNodesChange: (changes: any) => void;
  onEdgesChange: (changes: any) => void;
  onNodeClick: (event: React.MouseEvent, node: Node) => void;
  onConnect: (connection: Connection) => void;
  onNodeDrop: (nodeType: string, position: { x: number; y: number }) => void;
}

export function WorkflowCanvas({
  nodes,
  edges,
  onNodesChange,
  onEdgesChange,
  onNodeClick,
  onConnect,
  onNodeDrop
}: WorkflowCanvasProps) {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);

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

      onNodeDrop(type, position);
    },
    [reactFlowInstance, onNodeDrop]
  );

  return (
    <main className="flex-1 flex flex-col bg-gray-50 relative overflow-hidden">
      {/* Canvas Toolbar */}
      <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <button 
              data-testid="button-zoom-out"
              onClick={() => reactFlowInstance?.zoomOut()}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded"
            >
              <i className="fas fa-search-minus text-sm"></i>
            </button>
            <span className="text-sm text-gray-600 px-2">100%</span>
            <button 
              data-testid="button-zoom-in"
              onClick={() => reactFlowInstance?.zoomIn()}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded"
            >
              <i className="fas fa-search-plus text-sm"></i>
            </button>
          </div>
          <button 
            data-testid="button-fit-view"
            onClick={() => reactFlowInstance?.fitView()}
            className="px-3 py-1 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded"
          >
            Fit to screen
          </button>
        </div>

        <div className="flex items-center space-x-2">
          <button 
            data-testid="button-toggle-grid"
            className="px-3 py-1 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded"
          >
            <i className="fas fa-th text-xs mr-1"></i>Grid
          </button>
          <button 
            data-testid="button-toggle-minimap"
            className="px-3 py-1 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded"
          >
            <i className="fas fa-map text-xs mr-1"></i>Minimap
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div className="flex-1 relative" ref={reactFlowWrapper}>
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
          minZoom={0.1}
          maxZoom={2}
        >
          <Background 
            gap={20} 
            size={1}
            color="#d1d5db"
            style={{ opacity: 0.4 }}
          />
          <Controls 
            position="bottom-left"
            showInteractive={false}
            data-testid="canvas-controls"
          />
          
          {/* Minimap */}
          <Panel position="bottom-right" className="w-48 h-32 bg-white border border-gray-300 rounded-lg shadow-lg overflow-hidden">
            <div className="p-2 bg-gray-50 border-b border-gray-200">
              <h4 className="text-xs font-medium text-gray-700">Minimap</h4>
            </div>
            <div className="relative h-24 bg-gray-100">
              <div className="absolute inset-2">
                {/* Minimap representation of workflow nodes */}
                {nodes.slice(0, 10).map((node, index) => {
                  const nodeType = NODE_TYPES.find(nt => nt.id === node.type);
                  const baseColor = nodeType?.category === 'trigger' ? 'bg-blue-500' :
                                  nodeType?.category === 'action' ? 'bg-green-500' : 'bg-purple-500';
                  
                  return (
                    <div
                      key={node.id}
                      data-testid={`minimap-node-${node.id}`}
                      className={`w-3 h-3 rounded-sm absolute ${baseColor}`}
                      style={{
                        top: `${Math.min(20, 2 + (index * 2))}px`,
                        left: `${Math.min(160, 2 + (index * 16))}px`
                      }}
                    />
                  );
                })}
                {/* Viewport indicator */}
                <div 
                  data-testid="minimap-viewport"
                  className="absolute inset-0 border-2 border-primary-500 rounded opacity-50"
                />
              </div>
            </div>
          </Panel>
        </ReactFlow>
      </div>
    </main>
  );
}
