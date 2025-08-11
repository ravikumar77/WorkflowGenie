import { useState } from "react";

interface N8nTopBarProps {
  workflowName: string;
  isActive: boolean;
  isExecuting: boolean;
  onSave: () => void;
  onExecute: () => void;
  onStop: () => void;
  isSaving: boolean;
}

export function N8nTopBar({
  workflowName,
  isActive,
  isExecuting,
  onSave,
  onExecute,
  onStop,
  isSaving
}: N8nTopBarProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(workflowName);

  const handleNameSubmit = () => {
    setIsEditing(false);
    // You would update the workflow name here
  };

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      {/* Left Section */}
      <div className="flex items-center space-x-4">
        {/* Workflow Name */}
        <div className="flex items-center space-x-2">
          {isEditing ? (
            <input
              type="text"
              value={editedName}
              onChange={(e) => setEditedName(e.target.value)}
              onBlur={handleNameSubmit}
              onKeyDown={(e) => e.key === 'Enter' && handleNameSubmit()}
              className="text-lg font-medium bg-transparent border-b border-gray-300 focus:border-blue-500 focus:outline-none"
              autoFocus
              data-testid="input-workflow-name"
            />
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="text-lg font-medium text-gray-900 hover:text-blue-600 transition-colors"
              data-testid="button-edit-workflow-name"
            >
              {workflowName}
            </button>
          )}
        </div>

        {/* Add Tag Button */}
        <button className="flex items-center space-x-1 px-3 py-1 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">
          <i className="fas fa-plus text-xs"></i>
          <span>Add tag</span>
        </button>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-4">
        {/* Active/Inactive Toggle */}
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">
            {isActive ? 'Active' : 'Inactive'}
          </span>
          <button
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              isActive ? 'bg-blue-600' : 'bg-gray-300'
            }`}
            data-testid="toggle-workflow-active"
          >
            <span
              className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${
                isActive ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Execute Button */}
        <button
          onClick={isExecuting ? onStop : onExecute}
          disabled={false}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            isExecuting
              ? 'bg-red-600 hover:bg-red-700 text-white'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
          data-testid="button-execute-workflow"
        >
          <i className={`fas fa-${isExecuting ? 'stop' : 'play'} text-xs mr-2`}></i>
          {isExecuting ? 'Stop' : 'Execute workflow'}
        </button>

        {/* Share Button */}
        <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors">
          <i className="fas fa-share text-xs mr-2"></i>
          Share
        </button>

        {/* Save Button */}
        <button
          onClick={onSave}
          disabled={isSaving}
          className="px-4 py-2 bg-gray-900 hover:bg-gray-800 disabled:opacity-50 text-white rounded-lg text-sm font-medium transition-colors"
          data-testid="button-save-workflow"
        >
          <i className="fas fa-save text-xs mr-2"></i>
          {isSaving ? 'Saving...' : 'Save'}
        </button>

        {/* History Button */}
        <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
          <i className="fas fa-history text-sm"></i>
        </button>

        {/* More Options */}
        <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
          <i className="fas fa-ellipsis-h text-sm"></i>
        </button>
      </div>
    </header>
  );
}