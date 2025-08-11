interface MainToolbarProps {
  workflowName: string;
  isExecuting: boolean;
  onSave: () => void;
  onExecute: () => void;
  onStop: () => void;
  isSaving: boolean;
}

export function MainToolbar({
  workflowName,
  isExecuting,
  onSave,
  onExecute,
  onStop,
  isSaving
}: MainToolbarProps) {
  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary-700 rounded-lg flex items-center justify-center">
            <i className="fas fa-project-diagram text-white text-sm"></i>
          </div>
          <h1 className="text-xl font-semibold text-gray-900">WorkflowBuilder</h1>
        </div>
        
        <div className="h-6 w-px bg-gray-300"></div>
        
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600" data-testid="text-workflow-name">{workflowName}</span>
          <i className="fas fa-chevron-down text-gray-400 text-xs"></i>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2">
          <button 
            data-testid="button-execute"
            onClick={onExecute}
            disabled={isExecuting}
            className="px-3 py-2 bg-success-700 text-white rounded-lg text-sm font-medium hover:bg-success-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            <i className="fas fa-play text-xs"></i>
            <span>{isExecuting ? 'Executing...' : 'Execute'}</span>
          </button>
          <button 
            data-testid="button-stop"
            onClick={onStop}
            disabled={!isExecuting}
            className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            <i className="fas fa-stop text-xs"></i>
            <span>Stop</span>
          </button>
        </div>

        <div className="h-6 w-px bg-gray-300"></div>

        <div className="flex items-center space-x-2">
          <button 
            data-testid="button-save"
            onClick={onSave}
            disabled={isSaving}
            className="px-3 py-2 bg-primary-700 text-white rounded-lg text-sm font-medium hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <i className="fas fa-save text-xs mr-2"></i>
            {isSaving ? 'Saving...' : 'Save'}
          </button>
          <button 
            data-testid="button-share"
            className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300"
          >
            <i className="fas fa-share text-xs mr-2"></i>Share
          </button>
        </div>

        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${isExecuting ? 'bg-yellow-400 animate-pulse' : 'bg-gray-400'}`}></div>
          <span className="text-sm text-gray-600" data-testid="status-indicator">
            {isExecuting ? 'Running' : 'Ready'}
          </span>
        </div>
      </div>
    </header>
  );
}
