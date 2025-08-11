import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { NODE_TYPES } from '@/types/workflow';

function WorkflowNodeComponent({ data, type, selected }: NodeProps) {
  const nodeType = NODE_TYPES.find(nt => nt.id === type);
  
  if (!nodeType) {
    return (
      <div className="px-4 py-2 bg-gray-200 border border-gray-300 rounded">
        Unknown node type: {type}
      </div>
    );
  }

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'running': return 'bg-yellow-400 animate-pulse';
      case 'completed': return 'bg-green-400';
      case 'failed': return 'bg-red-400';
      default: return 'bg-gray-400';
    }
  };

  const getBorderColor = () => {
    if (selected) return 'border-primary-500';
    switch (nodeType.category) {
      case 'trigger': return 'border-blue-300';
      case 'action': return 'border-green-300';
      case 'logic': return 'border-purple-300';
      default: return 'border-gray-300';
    }
  };

  return (
    <div 
      data-testid={`workflow-node-${type}`}
      className={`w-64 bg-white border-2 ${getBorderColor()} rounded-lg shadow-lg ${selected ? 'ring-2 ring-primary-200' : ''}`}
    >
      {/* Input Handle for non-trigger nodes */}
      {nodeType.category !== 'trigger' && (
        <Handle
          type="target"
          position={Position.Left}
          className={`w-4 h-4 ${nodeType.color} border-2 border-white rounded-full`}
        />
      )}

      <div className="p-4">
        <div className="flex items-center space-x-3 mb-3">
          <div className={`w-10 h-10 ${nodeType.color} rounded-lg flex items-center justify-center`}>
            <i className={`${nodeType.icon} text-white`}></i>
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-gray-900">{data.label || nodeType.name}</h3>
            <p className="text-xs text-gray-500">
              {type === 'http-request' && data.url ? `${data.method || 'GET'} ${data.url}` : nodeType.description}
            </p>
          </div>
          <div className="flex items-center space-x-1">
            <div className={`w-2 h-2 rounded-full ${getStatusColor(data.status)}`}></div>
            <span className="text-xs text-gray-500">{data.status || 'Ready'}</span>
          </div>
        </div>
        
        {/* Node-specific info */}
        <div className="text-xs text-gray-600">
          {type === 'http-request' && (
            <div className="flex justify-between">
              <span>Method: {data.method || 'GET'}</span>
              <span>Timeout: {data.timeout || 30}s</span>
            </div>
          )}
          {type === 'if-else' && data.condition && (
            <div>Condition: {data.condition}</div>
          )}
          {type === 'send-email' && data.to && (
            <div>To: {data.to}</div>
          )}
        </div>
      </div>

      {/* Output Handle(s) */}
      {type === 'if-else' ? (
        <>
          <Handle
            type="source"
            position={Position.Right}
            id="true"
            style={{ top: 24 }}
            className="w-4 h-4 bg-green-500 border-2 border-white rounded-full"
          />
          <Handle
            type="source"
            position={Position.Right}
            id="false"
            style={{ bottom: 24 }}
            className="w-4 h-4 bg-red-500 border-2 border-white rounded-full"
          />
        </>
      ) : (
        <Handle
          type="source"
          position={Position.Right}
          className={`w-4 h-4 ${nodeType.color} border-2 border-white rounded-full`}
        />
      )}
    </div>
  );
}

export const WorkflowNode = memo(WorkflowNodeComponent);
