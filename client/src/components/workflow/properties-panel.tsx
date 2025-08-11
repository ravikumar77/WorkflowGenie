import { useState, useEffect } from "react";
import { Node } from "reactflow";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { NODE_TYPES } from "@/types/workflow";

interface PropertiesPanelProps {
  selectedNode: Node | null;
  onUpdateNode: (nodeId: string, newData: any) => void;
}

export function PropertiesPanel({ selectedNode, onUpdateNode }: PropertiesPanelProps) {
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

  const addHeader = () => {
    setHeaders([...headers, { key: '', value: '' }]);
  };

  const updateHeader = (index: number, field: 'key' | 'value', value: string) => {
    const newHeaders = [...headers];
    newHeaders[index][field] = value;
    setHeaders(newHeaders);
    
    // Convert headers array back to object
    const headersObj = newHeaders.reduce((acc, header) => {
      if (header.key && header.value) {
        acc[header.key] = header.value;
      }
      return acc;
    }, {} as Record<string, string>);
    
    updateFormData('headers', headersObj);
  };

  const removeHeader = (index: number) => {
    const newHeaders = headers.filter((_, i) => i !== index);
    setHeaders(newHeaders);
    
    const headersObj = newHeaders.reduce((acc, header) => {
      if (header.key && header.value) {
        acc[header.key] = header.value;
      }
      return acc;
    }, {} as Record<string, string>);
    
    updateFormData('headers', headersObj);
  };

  if (!selectedNode || !nodeType) {
    return (
      <aside className="w-80 bg-white border-l border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Properties</h2>
          <p className="text-sm text-gray-500 mt-1">Select a node to configure</p>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center text-gray-500">
            <i className="fas fa-mouse-pointer text-4xl mb-4"></i>
            <p>Click on a node to view its properties</p>
          </div>
        </div>
      </aside>
    );
  }

  const renderNodeSpecificFields = () => {
    switch (selectedNode.type) {
      case 'http-request':
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="method">Request Method</Label>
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
                data-testid="input-http-url"
                id="url"
                type="text"
                value={formData.url || ''}
                onChange={(e) => updateFormData('url', e.target.value)}
                placeholder="https://api.example.com/endpoint"
              />
            </div>

            <div className="space-y-2">
              <Label>Headers</Label>
              <div className="space-y-2">
                {headers.map((header, index) => (
                  <div key={index} className="flex space-x-2">
                    <Input
                      data-testid={`input-header-key-${index}`}
                      placeholder="Header name"
                      value={header.key}
                      onChange={(e) => updateHeader(index, 'key', e.target.value)}
                    />
                    <Input
                      data-testid={`input-header-value-${index}`}
                      placeholder="Header value"
                      value={header.value}
                      onChange={(e) => updateHeader(index, 'value', e.target.value)}
                    />
                    <Button
                      data-testid={`button-remove-header-${index}`}
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeHeader(index)}
                    >
                      <i className="fas fa-trash text-sm"></i>
                    </Button>
                  </div>
                ))}
                <Button
                  data-testid="button-add-header"
                  type="button"
                  variant="outline"
                  onClick={addHeader}
                  className="w-full"
                >
                  <i className="fas fa-plus mr-2"></i>Add Header
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="timeout">Timeout (seconds)</Label>
              <Input
                data-testid="input-http-timeout"
                id="timeout"
                type="number"
                value={formData.timeout || 30}
                onChange={(e) => updateFormData('timeout', parseInt(e.target.value))}
                min="1"
                max="300"
              />
            </div>
          </>
        );

      case 'send-email':
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="to">To Email</Label>
              <Input
                data-testid="input-email-to"
                id="to"
                type="email"
                value={formData.to || ''}
                onChange={(e) => updateFormData('to', e.target.value)}
                placeholder="recipient@example.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input
                data-testid="input-email-subject"
                id="subject"
                type="text"
                value={formData.subject || ''}
                onChange={(e) => updateFormData('subject', e.target.value)}
                placeholder="Email subject"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="body">Message Body</Label>
              <Textarea
                data-testid="textarea-email-body"
                id="body"
                value={formData.body || ''}
                onChange={(e) => updateFormData('body', e.target.value)}
                placeholder="Email message content"
                rows={4}
              />
            </div>
          </>
        );

      case 'if-else':
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="condition">Condition</Label>
              <Input
                data-testid="input-condition"
                id="condition"
                type="text"
                value={formData.condition || ''}
                onChange={(e) => updateFormData('condition', e.target.value)}
                placeholder="response.status === 200"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="operator">Operator</Label>
              <Select 
                value={formData.operator || '=='} 
                onValueChange={(value) => updateFormData('operator', value)}
              >
                <SelectTrigger data-testid="select-operator">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="==">Equals (==)</SelectItem>
                  <SelectItem value="!=">Not equals (!=)</SelectItem>
                  <SelectItem value=">">Greater than {'>'}</SelectItem>
                  <SelectItem value="<">Less than {'<'}</SelectItem>
                  <SelectItem value=">=">Greater or equal {'>='}</SelectItem>
                  <SelectItem value="<=">Less or equal {'<='}</SelectItem>
                  <SelectItem value="contains">Contains</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="value">Value</Label>
              <Input
                data-testid="input-condition-value"
                id="value"
                type="text"
                value={formData.value || ''}
                onChange={(e) => updateFormData('value', e.target.value)}
                placeholder="Expected value"
              />
            </div>
          </>
        );

      case 'webhook':
        return (
          <div className="space-y-2">
            <Label htmlFor="path">Webhook Path</Label>
            <Input
              data-testid="input-webhook-path"
              id="path"
              type="text"
              value={formData.path || '/webhook'}
              onChange={(e) => updateFormData('path', e.target.value)}
              placeholder="/webhook"
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <aside className="w-80 bg-white border-l border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Properties</h2>
        <p className="text-sm text-gray-500 mt-1">Configure selected node</p>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
          {/* Node Info */}
          <div className="mb-6">
            <div className="flex items-center space-x-3 mb-3">
              <div className={`w-12 h-12 ${nodeType.color} rounded-lg flex items-center justify-center`}>
                <i className={`${nodeType.icon} text-white text-lg`}></i>
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-900">{nodeType.name}</h3>
                <p className="text-sm text-gray-500">{nodeType.description}</p>
              </div>
            </div>
            
            <div className="bg-gray-50 p-3 rounded-lg">
              <div className="text-xs font-medium text-gray-700 uppercase tracking-wide mb-2">Node ID</div>
              <div className="text-sm text-gray-900 font-mono" data-testid="text-node-id">{selectedNode.id}</div>
            </div>
          </div>

          {/* Configuration Form */}
          <form className="space-y-6">
            {/* Node Label */}
            <div className="space-y-2">
              <Label htmlFor="label">Node Label</Label>
              <Input
                data-testid="input-node-label"
                id="label"
                type="text"
                value={formData.label || ''}
                onChange={(e) => updateFormData('label', e.target.value)}
                placeholder={nodeType.name}
              />
            </div>

            {/* Node-specific fields */}
            {renderNodeSpecificFields()}
          </form>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-4 border-t border-gray-200 space-y-3">
        <Button 
          data-testid="button-test-node"
          className="w-full"
        >
          <i className="fas fa-play mr-2"></i>Test Node
        </Button>
        <div className="flex space-x-2">
          <Button 
            data-testid="button-duplicate-node"
            variant="outline" 
            className="flex-1"
          >
            <i className="fas fa-copy mr-2"></i>Duplicate
          </Button>
          <Button 
            data-testid="button-delete-node"
            variant="destructive" 
            className="flex-1"
          >
            <i className="fas fa-trash mr-2"></i>Delete
          </Button>
        </div>
      </div>
    </aside>
  );
}
