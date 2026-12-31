export const TRILLET_CONFIG = {
  // Never place your Trillet API key in REACT_APP_* environment variables —
  // anything prefixed with REACT_APP_ is bundled into browser JavaScript.
  // For authenticated calls, mint a short-lived session token on your backend
  // (POST /v1/api/calls/sdk/auth) and fetch it from TOKEN_ENDPOINT.
  TOKEN_ENDPOINT: process.env.REACT_APP_TRILLET_TOKEN_ENDPOINT || '/api/trillet-token',
  WORKSPACE_ID: process.env.REACT_APP_TRILLET_WORKSPACE_ID || '',
  AGENT_ID: process.env.REACT_APP_TRILLET_AGENT_ID || '',
};
