// Only public identifiers belong here. Every REACT_APP_ variable is compiled into the
// JavaScript bundle that visitors download, so never put a Trillet API key in one.
export const TRILLET_CONFIG = {
  WORKSPACE_ID: process.env.REACT_APP_TRILLET_WORKSPACE_ID || '',
  AGENT_ID: process.env.REACT_APP_TRILLET_AGENT_ID || ''
};
