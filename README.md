# Trillet Web Agent SDK Example

This project demonstrates how to implement a web agent using React and `@trillet-ai/web-sdk`.

> **Security note:** Never put your Trillet API key in frontend environment variables (`REACT_APP_`, `NEXT_PUBLIC_`, `VITE_`) or browser code. Frontend env vars are compiled into the public JavaScript bundle and exposed to every visitor.
>
> - For **public widgets** (no backend), use `startPublicCall()` with only your `WORKSPACE_ID` and `AGENT_ID` (enable Public Access and add your domain under **Settings > Domains** in the Trillet portal).
> - For **authenticated calls**, mint a short-lived (5-minute, single-use) session token on your backend via `POST /v1/api/calls/sdk/auth` and pass a `getToken` callback to `TrilletAgent`.

## Prerequisites

- Node.js 18+
- A Trillet account with a Workspace ID and Agent ID

## Setup

1. Clone this repository
2. Create a `.env` file in the project root:

```env
REACT_APP_TRILLET_AGENT_ID=your_agent_id
REACT_APP_TRILLET_WORKSPACE_ID=your_workspace_id
# Optional: your backend endpoint that mints short-lived session tokens
REACT_APP_TRILLET_TOKEN_ENDPOINT=/api/trillet-token
```

3. Install dependencies and start the dev server:

```bash
npm install
npm start
```

## Authenticated Calls (Server-Side Token Pattern)

If your agent is not public (or you want to gate calls behind your own login), keep `TRILLET_API_KEY` strictly on your server and expose a token endpoint:

### Backend (Node / Express)

```ts
import express from 'express';
import { createSessionToken } from '@trillet-ai/web-sdk/server';

const app = express();

app.post('/api/trillet-token', async (req, res) => {
  const session = await createSessionToken({
    apiKey: process.env.TRILLET_API_KEY!, // server-side only
    workspaceId: process.env.TRILLET_WORKSPACE_ID!,
    agentId: process.env.TRILLET_AGENT_ID!,
    ttlSeconds: 300, // 5 minutes, single-use by default
  });
  res.json({ token: session.token, expires_in: session.expires_in });
});
```

### Frontend (React)

```ts
import { TrilletAgent } from '@trillet-ai/web-sdk';
import { TRILLET_CONFIG } from './config';

const agent = new TrilletAgent({
  agentId: TRILLET_CONFIG.AGENT_ID,
  mode: 'voice',
  getToken: async () => {
    const res = await fetch(TRILLET_CONFIG.TOKEN_ENDPOINT, { method: 'POST' });
    const { token } = await res.json();
    return token;
  },
});

await agent.startCall();
```

## Learn More

- [Trillet SDK Documentation](https://docs.trillet.ai)
- [Web-Call Session Token API Reference](https://docs.trillet.ai/v1/api-reference/endpoints/calls/sdk/auth)

## License

MIT
