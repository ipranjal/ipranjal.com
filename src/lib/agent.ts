import { createAgent, registerTools, type AgentAction } from '@ui-sdk/svelte/agent';

let agent: ReturnType<typeof createAgent> | undefined;
let unregisterWebMcp: (() => void) | undefined;

const allowAgentAction = ({ component, label, action, confirm }: AgentAction): boolean => {
  if (confirm) return false;

  return (
    (component === 'tabs' && label === 'Work category' && action === 'setValue') ||
    (component === 'carousel' && label === 'Project gallery' && action === 'setPage') ||
    (component === 'accordion' && label === 'Frequently asked questions' && action === 'setValue') ||
    (component === 'select' && label === 'What do you need?' && action === 'setValue') ||
    (component === 'toggle' && (label === 'Show Taskflo AI image' || label === 'Show Corpusvision image') && (action === 'setPressed' || action === 'toggle')) ||
    (component === 'button' && label === 'Book a free intro call' && action === 'press')
  );
};

function supportsWebMcp(): boolean {
  if (typeof document === 'undefined') return false;

  const modelContext = (document as Document & {
    modelContext?: { registerTool?: unknown };
  }).modelContext;

  return typeof modelContext?.registerTool === 'function';
}

function registerWebMcp(): void {
  if (agent && !unregisterWebMcp && supportsWebMcp()) {
    unregisterWebMcp = registerTools(agent, { allow: allowAgentAction });
  }
}

function unregisterWebMcpTools(): void {
  unregisterWebMcp?.();
  unregisterWebMcp = undefined;
}

export function ensureAgent() {
  if (typeof window === 'undefined') return undefined;
  if (agent) return agent;

  agent = createAgent({ allow: allowAgentAction });

  if (supportsWebMcp()) {
    registerWebMcp();
    window.addEventListener('pagehide', unregisterWebMcpTools);
    window.addEventListener('pageshow', registerWebMcp);
  }

  if (import.meta.env.DEV) Object.assign(window, { agent });

  return agent;
}
