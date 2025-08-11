export interface NodeData {
  label: string;
  type?: string;
  [key: string]: any;
}

export interface WorkflowNode {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: NodeData;
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  type?: string;
}

export interface NodeType {
  id: string;
  name: string;
  description: string;
  category: 'trigger' | 'action' | 'logic';
  subcategory?: string;
  icon: string;
  color: string;
  defaultData: NodeData;
}

export interface ExecutionLog {
  id: string;
  nodeId: string;
  nodeName: string;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'skipped';
  timestamp: string;
  message: string;
  duration?: number;
  output?: any;
  error?: string;
}

export const NODE_TYPES: NodeType[] = [
  // TRIGGERS
  {
    id: 'manual-trigger',
    name: 'Manual Trigger',
    description: 'Start workflow manually',
    category: 'trigger',
    icon: 'fas fa-bolt',
    color: 'bg-blue-500',
    defaultData: { label: 'Manual Trigger' }
  },
  {
    id: 'webhook',
    name: 'Webhook',
    description: 'HTTP endpoint trigger',
    category: 'trigger',
    icon: 'fas fa-link',
    color: 'bg-blue-500',
    defaultData: { label: 'Webhook', path: '/webhook' }
  },
  {
    id: 'schedule',
    name: 'Schedule',
    description: 'Time-based trigger',
    category: 'trigger',
    icon: 'fas fa-clock',
    color: 'bg-blue-500',
    defaultData: { label: 'Schedule', cron: '0 0 * * *' }
  },
  {
    id: 'form-trigger',
    name: 'Form Trigger',
    description: 'Trigger from form submissions',
    category: 'trigger',
    icon: 'fas fa-wpforms',
    color: 'bg-blue-500',
    defaultData: { label: 'Form Trigger' }
  },

  // AI & MACHINE LEARNING
  {
    id: 'openai',
    name: 'OpenAI',
    description: 'GPT models, DALL-E, Whisper',
    category: 'action',
    subcategory: 'AI',
    icon: 'fas fa-brain',
    color: 'bg-green-500',
    defaultData: { label: 'OpenAI', model: 'gpt-4' }
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    description: 'Claude AI assistant',
    category: 'action',
    subcategory: 'AI',
    icon: 'fas fa-robot',
    color: 'bg-orange-500',
    defaultData: { label: 'Anthropic' }
  },
  {
    id: 'google-gemini',
    name: 'Google Gemini',
    description: 'Google AI models',
    category: 'action',
    subcategory: 'AI',
    icon: 'fab fa-google',
    color: 'bg-red-500',
    defaultData: { label: 'Google Gemini' }
  },

  // PRODUCTIVITY & OFFICE
  {
    id: 'gmail',
    name: 'Gmail',
    description: 'Send and manage emails',
    category: 'action',
    subcategory: 'Productivity',
    icon: 'fab fa-google',
    color: 'bg-red-500',
    defaultData: { label: 'Gmail' }
  },
  {
    id: 'google-sheets',
    name: 'Google Sheets',
    description: 'Spreadsheet automation',
    category: 'action',
    subcategory: 'Productivity',
    icon: 'fas fa-table',
    color: 'bg-green-600',
    defaultData: { label: 'Google Sheets' }
  },
  {
    id: 'google-calendar',
    name: 'Google Calendar',
    description: 'Calendar management',
    category: 'action',
    subcategory: 'Productivity',
    icon: 'fas fa-calendar',
    color: 'bg-blue-600',
    defaultData: { label: 'Google Calendar' }
  },
  {
    id: 'google-drive',
    name: 'Google Drive',
    description: 'File storage and sharing',
    category: 'action',
    subcategory: 'Productivity',
    icon: 'fab fa-google-drive',
    color: 'bg-yellow-500',
    defaultData: { label: 'Google Drive' }
  },
  {
    id: 'microsoft-outlook',
    name: 'Microsoft Outlook',
    description: 'Email and calendar',
    category: 'action',
    subcategory: 'Productivity',
    icon: 'fab fa-microsoft',
    color: 'bg-blue-700',
    defaultData: { label: 'Outlook' }
  },
  {
    id: 'onedrive',
    name: 'OneDrive',
    description: 'Microsoft cloud storage',
    category: 'action',
    subcategory: 'Productivity',
    icon: 'fab fa-microsoft',
    color: 'bg-blue-600',
    defaultData: { label: 'OneDrive' }
  },
  {
    id: 'notion',
    name: 'Notion',
    description: 'All-in-one workspace',
    category: 'action',
    subcategory: 'Productivity',
    icon: 'fas fa-sticky-note',
    color: 'bg-gray-800',
    defaultData: { label: 'Notion' }
  },
  {
    id: 'airtable',
    name: 'Airtable',
    description: 'Database and spreadsheet hybrid',
    category: 'action',
    subcategory: 'Productivity',
    icon: 'fas fa-database',
    color: 'bg-yellow-600',
    defaultData: { label: 'Airtable' }
  },

  // PROJECT MANAGEMENT
  {
    id: 'trello',
    name: 'Trello',
    description: 'Kanban board management',
    category: 'action',
    subcategory: 'Project Management',
    icon: 'fab fa-trello',
    color: 'bg-blue-500',
    defaultData: { label: 'Trello' }
  },
  {
    id: 'asana',
    name: 'Asana',
    description: 'Task and project tracking',
    category: 'action',
    subcategory: 'Project Management',
    icon: 'fas fa-tasks',
    color: 'bg-pink-500',
    defaultData: { label: 'Asana' }
  },
  {
    id: 'jira',
    name: 'Jira',
    description: 'Issue and project tracking',
    category: 'action',
    subcategory: 'Project Management',
    icon: 'fab fa-atlassian',
    color: 'bg-blue-600',
    defaultData: { label: 'Jira' }
  },
  {
    id: 'monday',
    name: 'Monday.com',
    description: 'Work management platform',
    category: 'action',
    subcategory: 'Project Management',
    icon: 'fas fa-calendar-check',
    color: 'bg-purple-500',
    defaultData: { label: 'Monday.com' }
  },
  {
    id: 'clickup',
    name: 'ClickUp',
    description: 'All-in-one productivity',
    category: 'action',
    subcategory: 'Project Management',
    icon: 'fas fa-mouse-pointer',
    color: 'bg-purple-600',
    defaultData: { label: 'ClickUp' }
  },

  // COMMUNICATION
  {
    id: 'slack',
    name: 'Slack',
    description: 'Team communication',
    category: 'action',
    subcategory: 'Communication',
    icon: 'fab fa-slack',
    color: 'bg-purple-600',
    defaultData: { label: 'Slack' }
  },
  {
    id: 'discord',
    name: 'Discord',
    description: 'Community communication',
    category: 'action',
    subcategory: 'Communication',
    icon: 'fab fa-discord',
    color: 'bg-indigo-500',
    defaultData: { label: 'Discord' }
  },
  {
    id: 'telegram',
    name: 'Telegram',
    description: 'Secure messaging',
    category: 'action',
    subcategory: 'Communication',
    icon: 'fab fa-telegram',
    color: 'bg-blue-400',
    defaultData: { label: 'Telegram' }
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    description: 'Business messaging',
    category: 'action',
    subcategory: 'Communication',
    icon: 'fab fa-whatsapp',
    color: 'bg-green-500',
    defaultData: { label: 'WhatsApp' }
  },
  {
    id: 'twilio',
    name: 'Twilio',
    description: 'SMS and voice calls',
    category: 'action',
    subcategory: 'Communication',
    icon: 'fas fa-sms',
    color: 'bg-red-600',
    defaultData: { label: 'Twilio' }
  },

  // E-COMMERCE & SALES
  {
    id: 'shopify',
    name: 'Shopify',
    description: 'E-commerce platform',
    category: 'action',
    subcategory: 'E-commerce',
    icon: 'fab fa-shopify',
    color: 'bg-green-600',
    defaultData: { label: 'Shopify' }
  },
  {
    id: 'woocommerce',
    name: 'WooCommerce',
    description: 'WordPress e-commerce',
    category: 'action',
    subcategory: 'E-commerce',
    icon: 'fab fa-wordpress',
    color: 'bg-purple-600',
    defaultData: { label: 'WooCommerce' }
  },
  {
    id: 'stripe',
    name: 'Stripe',
    description: 'Payment processing',
    category: 'action',
    subcategory: 'E-commerce',
    icon: 'fab fa-stripe',
    color: 'bg-indigo-600',
    defaultData: { label: 'Stripe' }
  },
  {
    id: 'paypal',
    name: 'PayPal',
    description: 'Payment processing',
    category: 'action',
    subcategory: 'E-commerce',
    icon: 'fab fa-paypal',
    color: 'bg-blue-600',
    defaultData: { label: 'PayPal' }
  },
  {
    id: 'salesforce',
    name: 'Salesforce',
    description: 'CRM and sales automation',
    category: 'action',
    subcategory: 'CRM',
    icon: 'fab fa-salesforce',
    color: 'bg-blue-500',
    defaultData: { label: 'Salesforce' }
  },
  {
    id: 'pipedrive',
    name: 'Pipedrive',
    description: 'Sales CRM',
    category: 'action',
    subcategory: 'CRM',
    icon: 'fas fa-chart-line',
    color: 'bg-green-500',
    defaultData: { label: 'Pipedrive' }
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    description: 'Marketing and sales',
    category: 'action',
    subcategory: 'CRM',
    icon: 'fas fa-bullhorn',
    color: 'bg-orange-500',
    defaultData: { label: 'HubSpot' }
  },

  // SOCIAL MEDIA & MARKETING
  {
    id: 'facebook',
    name: 'Facebook',
    description: 'Social media automation',
    category: 'action',
    subcategory: 'Social Media',
    icon: 'fab fa-facebook',
    color: 'bg-blue-600',
    defaultData: { label: 'Facebook' }
  },
  {
    id: 'twitter',
    name: 'Twitter/X',
    description: 'Social media posting',
    category: 'action',
    subcategory: 'Social Media',
    icon: 'fab fa-twitter',
    color: 'bg-blue-400',
    defaultData: { label: 'Twitter' }
  },
  {
    id: 'instagram',
    name: 'Instagram',
    description: 'Photo and video sharing',
    category: 'action',
    subcategory: 'Social Media',
    icon: 'fab fa-instagram',
    color: 'bg-pink-500',
    defaultData: { label: 'Instagram' }
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    description: 'Professional networking',
    category: 'action',
    subcategory: 'Social Media',
    icon: 'fab fa-linkedin',
    color: 'bg-blue-700',
    defaultData: { label: 'LinkedIn' }
  },
  {
    id: 'youtube',
    name: 'YouTube',
    description: 'Video platform automation',
    category: 'action',
    subcategory: 'Social Media',
    icon: 'fab fa-youtube',
    color: 'bg-red-600',
    defaultData: { label: 'YouTube' }
  },
  {
    id: 'mailchimp',
    name: 'Mailchimp',
    description: 'Email marketing',
    category: 'action',
    subcategory: 'Marketing',
    icon: 'fab fa-mailchimp',
    color: 'bg-yellow-500',
    defaultData: { label: 'Mailchimp' }
  },

  // DEVELOPMENT & TECHNICAL
  {
    id: 'github',
    name: 'GitHub',
    description: 'Code repository management',
    category: 'action',
    subcategory: 'Development',
    icon: 'fab fa-github',
    color: 'bg-gray-800',
    defaultData: { label: 'GitHub' }
  },
  {
    id: 'gitlab',
    name: 'GitLab',
    description: 'DevOps platform',
    category: 'action',
    subcategory: 'Development',
    icon: 'fab fa-gitlab',
    color: 'bg-orange-600',
    defaultData: { label: 'GitLab' }
  },
  {
    id: 'http-request',
    name: 'HTTP Request',
    description: 'Custom API calls',
    category: 'action',
    icon: 'fas fa-globe',
    color: 'bg-gray-500',
    defaultData: { label: 'HTTP Request', method: 'GET', url: '' }
  },
  {
    id: 'mysql',
    name: 'MySQL',
    description: 'Database operations',
    category: 'action',
    icon: 'fas fa-database',
    color: 'bg-blue-600',
    defaultData: { label: 'MySQL' }
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    description: 'Database operations',
    category: 'action',
    icon: 'fas fa-database',
    color: 'bg-blue-700',
    defaultData: { label: 'PostgreSQL' }
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    description: 'NoSQL database',
    category: 'action',
    icon: 'fas fa-leaf',
    color: 'bg-green-600',
    defaultData: { label: 'MongoDB' }
  },
  {
    id: 'redis',
    name: 'Redis',
    description: 'In-memory data store',
    category: 'action',
    icon: 'fas fa-memory',
    color: 'bg-red-600',
    defaultData: { label: 'Redis' }
  },
  {
    id: 'ssh',
    name: 'SSH',
    description: 'Remote server commands',
    category: 'action',
    icon: 'fas fa-terminal',
    color: 'bg-gray-700',
    defaultData: { label: 'SSH' }
  },
  {
    id: 'ftp',
    name: 'FTP',
    description: 'File transfer protocol',
    category: 'action',
    icon: 'fas fa-folder-open',
    color: 'bg-orange-600',
    defaultData: { label: 'FTP' }
  },

  // CLOUD & INFRASTRUCTURE
  {
    id: 'aws-s3',
    name: 'AWS S3',
    description: 'Amazon cloud storage',
    category: 'action',
    icon: 'fab fa-aws',
    color: 'bg-orange-500',
    defaultData: { label: 'AWS S3' }
  },
  {
    id: 'aws-lambda',
    name: 'AWS Lambda',
    description: 'Serverless functions',
    category: 'action',
    icon: 'fab fa-aws',
    color: 'bg-orange-600',
    defaultData: { label: 'AWS Lambda' }
  },
  {
    id: 'google-cloud',
    name: 'Google Cloud',
    description: 'Google cloud services',
    category: 'action',
    icon: 'fab fa-google',
    color: 'bg-blue-500',
    defaultData: { label: 'Google Cloud' }
  },
  {
    id: 'azure',
    name: 'Microsoft Azure',
    description: 'Microsoft cloud platform',
    category: 'action',
    icon: 'fab fa-microsoft',
    color: 'bg-blue-600',
    defaultData: { label: 'Azure' }
  },
  {
    id: 'docker',
    name: 'Docker',
    description: 'Container management',
    category: 'action',
    icon: 'fab fa-docker',
    color: 'bg-blue-500',
    defaultData: { label: 'Docker' }
  },
  {
    id: 'kubernetes',
    name: 'Kubernetes',
    description: 'Container orchestration',
    category: 'action',
    icon: 'fas fa-dharmachakra',
    color: 'bg-blue-600',
    defaultData: { label: 'Kubernetes' }
  },

  // ANALYTICS & MONITORING
  {
    id: 'google-analytics',
    name: 'Google Analytics',
    description: 'Web analytics and reporting',
    category: 'action',
    icon: 'fas fa-chart-bar',
    color: 'bg-orange-500',
    defaultData: { label: 'Google Analytics' }
  },
  {
    id: 'mixpanel',
    name: 'Mixpanel',
    description: 'Product analytics',
    category: 'action',
    icon: 'fas fa-chart-pie',
    color: 'bg-purple-600',
    defaultData: { label: 'Mixpanel' }
  },
  {
    id: 'segment',
    name: 'Segment',
    description: 'Customer data platform',
    category: 'action',
    icon: 'fas fa-users',
    color: 'bg-green-600',
    defaultData: { label: 'Segment' }
  },
  {
    id: 'datadog',
    name: 'Datadog',
    description: 'Infrastructure monitoring',
    category: 'action',
    icon: 'fas fa-dog',
    color: 'bg-purple-600',
    defaultData: { label: 'Datadog' }
  },

  // FILE & DOCUMENT PROCESSING
  {
    id: 'pdf',
    name: 'PDF',
    description: 'PDF generation and processing',
    category: 'action',
    icon: 'fas fa-file-pdf',
    color: 'bg-red-600',
    defaultData: { label: 'PDF' }
  },
  {
    id: 'excel',
    name: 'Microsoft Excel',
    description: 'Spreadsheet operations',
    category: 'action',
    icon: 'fas fa-file-excel',
    color: 'bg-green-600',
    defaultData: { label: 'Excel' }
  },
  {
    id: 'csv',
    name: 'CSV',
    description: 'CSV file processing',
    category: 'action',
    icon: 'fas fa-file-csv',
    color: 'bg-blue-600',
    defaultData: { label: 'CSV' }
  },
  {
    id: 'xml',
    name: 'XML',
    description: 'XML processing',
    category: 'action',
    icon: 'fas fa-code',
    color: 'bg-yellow-600',
    defaultData: { label: 'XML' }
  },
  {
    id: 'json',
    name: 'JSON',
    description: 'JSON data processing',
    category: 'action',
    icon: 'fas fa-brackets-curly',
    color: 'bg-green-500',
    defaultData: { label: 'JSON' }
  },

  // LOGIC & UTILITY NODES
  {
    id: 'if-else',
    name: 'IF Condition',
    description: 'Conditional logic branching',
    category: 'logic',
    icon: 'fas fa-code-branch',
    color: 'bg-purple-500',
    defaultData: { label: 'IF Condition' }
  },
  {
    id: 'switch',
    name: 'Switch',
    description: 'Multiple condition routing',
    category: 'logic',
    icon: 'fas fa-random',
    color: 'bg-purple-500',
    defaultData: { label: 'Switch' }
  },
  {
    id: 'merge',
    name: 'Merge',
    description: 'Merge multiple data streams',
    category: 'logic',
    icon: 'fas fa-compress-arrows-alt',
    color: 'bg-purple-500',
    defaultData: { label: 'Merge' }
  },
  {
    id: 'split',
    name: 'Split',
    description: 'Split data into batches',
    category: 'logic',
    icon: 'fas fa-expand-arrows-alt',
    color: 'bg-purple-500',
    defaultData: { label: 'Split' }
  },
  {
    id: 'loop',
    name: 'Loop',
    description: 'Iterate over data',
    category: 'logic',
    icon: 'fas fa-redo',
    color: 'bg-purple-500',
    defaultData: { label: 'Loop' }
  },
  {
    id: 'filter',
    name: 'Filter',
    description: 'Filter data based on conditions',
    category: 'logic',
    icon: 'fas fa-filter',
    color: 'bg-purple-500',
    defaultData: { label: 'Filter' }
  },
  {
    id: 'set',
    name: 'Set',
    description: 'Set variable values',
    category: 'logic',
    icon: 'fas fa-equals',
    color: 'bg-purple-500',
    defaultData: { label: 'Set' }
  },
  {
    id: 'function',
    name: 'Function',
    description: 'Custom JavaScript code',
    category: 'logic',
    icon: 'fas fa-code',
    color: 'bg-gray-600',
    defaultData: { label: 'Function' }
  },
  {
    id: 'delay',
    name: 'Delay',
    description: 'Wait for specified time',
    category: 'logic',
    icon: 'fas fa-pause',
    color: 'bg-gray-500',
    defaultData: { label: 'Delay', duration: 1000 }
  },
  {
    id: 'error-trigger',
    name: 'Error Trigger',
    description: 'Handle workflow errors',
    category: 'logic',
    icon: 'fas fa-exclamation-triangle',
    color: 'bg-red-500',
    defaultData: { label: 'Error Trigger' }
  },

  // ADDITIONAL POPULAR SERVICES
  {
    id: 'zapier',
    name: 'Zapier',
    description: 'Connect to Zapier webhooks',
    category: 'action',
    icon: 'fas fa-link',
    color: 'bg-orange-500',
    defaultData: { label: 'Zapier' }
  },
  {
    id: 'ifttt',
    name: 'IFTTT',
    description: 'If This Then That integration',
    category: 'action',
    icon: 'fas fa-link',
    color: 'bg-blue-500',
    defaultData: { label: 'IFTTT' }
  },
  {
    id: 'zendesk',
    name: 'Zendesk',
    description: 'Customer support platform',
    category: 'action',
    icon: 'fas fa-headset',
    color: 'bg-green-600',
    defaultData: { label: 'Zendesk' }
  },
  {
    id: 'intercom',
    name: 'Intercom',
    description: 'Customer messaging platform',
    category: 'action',
    icon: 'fas fa-comments',
    color: 'bg-blue-500',
    defaultData: { label: 'Intercom' }
  },
  {
    id: 'calendly',
    name: 'Calendly',
    description: 'Scheduling automation',
    category: 'action',
    icon: 'fas fa-calendar-plus',
    color: 'bg-blue-600',
    defaultData: { label: 'Calendly' }
  },
  {
    id: 'typeform',
    name: 'Typeform',
    description: 'Online form builder',
    category: 'action',
    icon: 'fas fa-wpforms',
    color: 'bg-gray-700',
    defaultData: { label: 'Typeform' }
  },
  {
    id: 'survey-monkey',
    name: 'SurveyMonkey',
    description: 'Survey and feedback platform',
    category: 'action',
    icon: 'fas fa-poll',
    color: 'bg-yellow-500',
    defaultData: { label: 'SurveyMonkey' }
  }
];
