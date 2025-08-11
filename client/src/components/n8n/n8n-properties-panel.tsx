import { useState, useEffect } from "react";
import { Node } from "reactflow";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { NODE_TYPES } from "@/types/workflow";

interface N8nPropertiesPanelProps {
  selectedNode: Node | null;
  onUpdateNode: (nodeId: string, newData: any) => void;
}

export function N8nPropertiesPanel({ selectedNode, onUpdateNode }: N8nPropertiesPanelProps) {
  const [formData, setFormData] = useState<any>({});
  const [headers, setHeaders] = useState<Array<{ key: string; value: string }>>([]);

  const nodeType = selectedNode ? NODE_TYPES.find(nt => nt.id === selectedNode.type) : null;

  useEffect(() => {
    if (selectedNode) {
      setFormData(selectedNode.data || {});
      
      // Parse headers for HTTP request nodes
      if (selectedNode.type === 'http-request' && selectedNode.data.headers) {
        const headerArray = Object.entries(selectedNode.data.headers || {}).map(([key, value]) => ({
          key,
          value: value as string
        }));
        setHeaders(headerArray.length > 0 ? headerArray : [{ key: '', value: '' }]);
      }
    }
  }, [selectedNode]);

  const updateFormData = (key: string, value: any) => {
    const newData = { ...formData, [key]: value };
    setFormData(newData);
    if (selectedNode) {
      onUpdateNode(selectedNode.id, newData);
    }
  };

  if (!selectedNode || !nodeType) {
    return null;
  }

  return (
    <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 ${nodeType.color} rounded-lg flex items-center justify-center`}>
            <i className={`${nodeType.icon} text-white text-sm`}></i>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">{nodeType.name}</h2>
            <p className="text-sm text-gray-500">{nodeType.description}</p>
          </div>
        </div>
      </div>

      {/* Configuration Form */}
      <div className="flex-1 overflow-y-auto p-4">
        <form className="space-y-6">
          {/* Node Label */}
          <div className="space-y-2">
            <Label htmlFor="label">Node Name</Label>
            <Input
              id="label"
              type="text"
              value={formData.label || ''}
              onChange={(e) => updateFormData('label', e.target.value)}
              placeholder={nodeType.name}
              data-testid="input-node-label"
            />
          </div>

          {/* Node-specific fields */}
          {selectedNode.type === 'http-request' && (
            <>
              <div className="space-y-2">
                <Label htmlFor="method">HTTP Method</Label>
                <Select 
                  value={formData.method || 'GET'} 
                  onValueChange={(value) => updateFormData('method', value)}
                >
                  <SelectTrigger data-testid="select-http-method">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="GET">GET</SelectItem>
                    <SelectItem value="POST">POST</SelectItem>
                    <SelectItem value="PUT">PUT</SelectItem>
                    <SelectItem value="DELETE">DELETE</SelectItem>
                    <SelectItem value="PATCH">PATCH</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="url">URL</Label>
                <Input
                  id="url"
                  type="text"
                  value={formData.url || ''}
                  onChange={(e) => updateFormData('url', e.target.value)}
                  placeholder="https://api.example.com/endpoint"
                  data-testid="input-http-url"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="timeout">Timeout (seconds)</Label>
                <Input
                  id="timeout"
                  type="number"
                  value={formData.timeout || 30}
                  onChange={(e) => updateFormData('timeout', parseInt(e.target.value))}
                  min="1"
                  max="300"
                  data-testid="input-http-timeout"
                />
              </div>
            </>
          )}

          {selectedNode.type === 'send-email' && (
            <>
              <div className="space-y-2">
                <Label htmlFor="to">To Email</Label>
                <Input
                  id="to"
                  type="email"
                  value={formData.to || ''}
                  onChange={(e) => updateFormData('to', e.target.value)}
                  placeholder="recipient@example.com"
                  data-testid="input-email-to"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  type="text"
                  value={formData.subject || ''}
                  onChange={(e) => updateFormData('subject', e.target.value)}
                  placeholder="Email subject"
                  data-testid="input-email-subject"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="body">Message Body</Label>
                <Textarea
                  id="body"
                  value={formData.body || ''}
                  onChange={(e) => updateFormData('body', e.target.value)}
                  placeholder="Email message content"
                  rows={4}
                  data-testid="textarea-email-body"
                />
              </div>
            </>
          )}

          {selectedNode.type === 'webhook' && (
            <div className="space-y-2">
              <Label htmlFor="path">Webhook Path</Label>
              <Input
                id="path"
                type="text"
                value={formData.path || '/webhook'}
                onChange={(e) => updateFormData('path', e.target.value)}
                placeholder="/webhook"
                data-testid="input-webhook-path"
              />
            </div>
          )}
        </form>
      </div>

      {/* Action Buttons */}
      <div className="p-4 border-t border-gray-200 space-y-3">
        <Button 
          className="w-full bg-blue-600 hover:bg-blue-700"
          data-testid="button-test-node"
        >
          <i className="fas fa-play mr-2"></i>Test step
        </Button>
        <div className="flex space-x-2">
          <Button 
            variant="outline" 
            className="flex-1"
            data-testid="button-duplicate-node"
          >
            <i className="fas fa-copy mr-2"></i>Duplicate
          </Button>
          <Button 
            variant="outline" 
            className="flex-1 text-red-600 border-red-200 hover:bg-red-50"
            data-testid="button-delete-node"
          >
            <i className="fas fa-trash mr-2"></i>Delete
          </Button>
        </div>
      </div>
    </div>
  );
}