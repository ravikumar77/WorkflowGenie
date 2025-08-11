import { useState } from "react";
import { NODE_TYPES } from "@/types/workflow";

export function NodeLibrary() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTriggers = NODE_TYPES.filter(
    node => node.category === 'trigger' && 
    node.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredActions = NODE_TYPES.filter(
    node => node.category === 'action' && 
    node.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredLogic = NODE_TYPES.filter(
    node => node.category === 'logic' && 
    node.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const renderNodeItem = (nodeType: any) => (
    <div
      key={nodeType.id}
      data-testid={`node-${nodeType.id}`}
      draggable
      onDragStart={(event) => onDragStart(event, nodeType.id)}
      className={`p-3 border rounded-lg cursor-grab hover:shadow-md transition-shadow ${
        nodeType.category === 'trigger' ? 'bg-blue-50 border-blue-200' :
        nodeType.category === 'action' ? 'bg-green-50 border-green-200' :
        'bg-purple-50 border-purple-200'
      }`}
    >
      <div className="flex items-center space-x-3">
        <div className={`w-8 h-8 ${nodeType.color} rounded-lg flex items-center justify-center`}>
          <i className={`${nodeType.icon} text-white text-sm`}></i>
        </div>
        <div>
          <div className="text-sm font-medium text-gray-900">{nodeType.name}</div>
          <div className="text-xs text-gray-500">{nodeType.description}</div>
        </div>
      </div>
    </div>
  );

  return (
    <aside className="w-80 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Node Library</h2>
        <div className="relative">
          <input 
            data-testid="input-search-nodes"
            type="text" 
            placeholder="Search nodes..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          <i className="fas fa-search absolute left-3 top-2.5 text-gray-400 text-sm"></i>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Triggers Section */}
        {filteredTriggers.length > 0 && (
          <div className="p-4">
            <h3 className="text-sm font-medium text-gray-700 mb-3 uppercase tracking-wide">Triggers</h3>
            <div className="space-y-2">
              {filteredTriggers.map(renderNodeItem)}
            </div>
          </div>
        )}

        {/* Actions Section */}
        {filteredActions.length > 0 && (
          <div className="p-4">
            <h3 className="text-sm font-medium text-gray-700 mb-3 uppercase tracking-wide">Actions</h3>
            <div className="space-y-2">
              {filteredActions.map(renderNodeItem)}
            </div>
          </div>
        )}

        {/* Logic Section */}
        {filteredLogic.length > 0 && (
          <div className="p-4">
            <h3 className="text-sm font-medium text-gray-700 mb-3 uppercase tracking-wide">Logic</h3>
            <div className="space-y-2">
              {filteredLogic.map(renderNodeItem)}
            </div>
          </div>
        )}

        {/* No results */}
        {searchTerm && filteredTriggers.length === 0 && filteredActions.length === 0 && filteredLogic.length === 0 && (
          <div className="p-4 text-center text-gray-500">
            <i className="fas fa-search text-2xl mb-2"></i>
            <div>No nodes found for "{searchTerm}"</div>
          </div>
        )}
      </div>
    </aside>
  );
}
