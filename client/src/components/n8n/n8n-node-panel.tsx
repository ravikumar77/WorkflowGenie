import { useState } from "react";
import { NODE_TYPES } from "@/types/workflow";

interface N8nNodePanelProps {
  isOpen?: boolean;
  onClose?: () => void;
  onAddNode?: (nodeTypeId: string) => void;
  onDragStart?: (event: React.DragEvent, nodeType: string) => void;
}

export function N8nNodePanel({ 
  isOpen = false, 
  onClose, 
  onAddNode,
  onDragStart 
}: N8nNodePanelProps) {
  const [searchTerm, setSearchTerm] = useState("");

  if (!isOpen) return null;

  const filteredNodes = NODE_TYPES.filter(node =>
    node.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    node.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const triggers = filteredNodes.filter(node => node.category === 'trigger');
  const actions = filteredNodes.filter(node => node.category === 'action');
  const logic = filteredNodes.filter(node => node.category === 'logic');

  // Group actions by subcategory
  const actionsBySubcategory = actions.reduce((acc, node) => {
    const subcategory = node.subcategory || 'Other';
    if (!acc[subcategory]) {
      acc[subcategory] = [];
    }
    acc[subcategory].push(node);
    return acc;
  }, {} as Record<string, typeof actions>);

  const subcategoryOrder = ['AI', 'Productivity', 'Communication', 'Project Management', 'E-commerce', 'CRM', 'Social Media', 'Development', 'Analytics', 'Other'];

  const handleDragStart = (event: React.DragEvent, nodeType: string) => {
    if (onDragStart) {
      onDragStart(event, nodeType);
    } else {
      event.dataTransfer.setData('application/reactflow', nodeType);
      event.dataTransfer.effectAllowed = 'move';
    }
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-gray-900">Add nodes</h2>
          <button
            onClick={onClose}
            className="p-1 text-gray-500 hover:text-gray-700"
            data-testid="button-close-node-panel"
          >
            <i className="fas fa-times text-sm"></i>
          </button>
        </div>
        <div className="relative">
          <input
            type="text"
            placeholder="Search for app or trigger..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            data-testid="input-search-nodes"
          />
          <i className="fas fa-search absolute left-3 top-2.5 text-gray-400 text-sm"></i>
        </div>
      </div>

      {/* Categories */}
      <div className="flex-1 overflow-y-auto">
        {/* Triggers */}
        {triggers.length > 0 && (
          <div className="p-4">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Triggers</h3>
            <div className="grid grid-cols-2 gap-2">
              {triggers.map(node => (
                <NodeCard 
                  key={node.id} 
                  node={node} 
                  onDragStart={handleDragStart}
                  onAddNode={onAddNode}
                />
              ))}
            </div>
          </div>
        )}

        {/* Actions by subcategory */}
        {Object.keys(actionsBySubcategory).length > 0 && (
          <div className="p-4">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Actions</h3>
            {subcategoryOrder.map(subcategoryName => {
              const subcategoryNodes = actionsBySubcategory[subcategoryName];
              if (!subcategoryNodes || subcategoryNodes.length === 0) return null;
              
              return (
                <div key={subcategoryName} className="mb-4">
                  <h4 className="text-xs font-medium text-gray-600 mb-2 uppercase tracking-wider">
                    {subcategoryName}
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {subcategoryNodes.map(node => (
                      <NodeCard 
                        key={node.id} 
                        node={node} 
                        onDragStart={handleDragStart}
                        onAddNode={onAddNode}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Logic */}
        {logic.length > 0 && (
          <div className="p-4">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Logic</h3>
            <div className="grid grid-cols-2 gap-2">
              {logic.map(node => (
                <NodeCard 
                  key={node.id} 
                  node={node} 
                  onDragStart={handleDragStart}
                  onAddNode={onAddNode}
                />
              ))}
            </div>
          </div>
        )}

        {/* No results */}
        {filteredNodes.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            <i className="fas fa-search text-3xl mb-4"></i>
            <div className="text-sm">No nodes found for "{searchTerm}"</div>
          </div>
        )}
      </div>
    </div>
  );
}

interface NodeCardProps {
  node: any;
  onDragStart?: (event: React.DragEvent, nodeType: string) => void;
  onAddNode?: (nodeTypeId: string) => void;
}

function NodeCard({ node, onDragStart, onAddNode }: NodeCardProps) {
  const handleClick = () => {
    if (onAddNode) {
      onAddNode(node.id);
    }
  };

  return (
    <div
      draggable
      onDragStart={(event) => onDragStart && onDragStart(event, node.id)}
      onClick={handleClick}
      className="p-3 border border-gray-200 rounded-lg cursor-pointer hover:shadow-md hover:border-gray-300 transition-all"
      data-testid={`node-card-${node.id}`}
    >
      <div className="flex flex-col items-center text-center space-y-2">
        <div className={`w-10 h-10 ${node.color} rounded-lg flex items-center justify-center`}>
          <i className={`${node.icon} text-white text-sm`}></i>
        </div>
        <div className="text-xs font-medium text-gray-900">{node.name}</div>
      </div>
    </div>
  );
}