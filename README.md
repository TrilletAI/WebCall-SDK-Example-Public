# Trillet Web Agent SDK Example

This project demonstrates how to implement a web agent using React and the Trillet SDK. It serves as a sample implementation that you can use as a reference for integrating a web agent into your own website.

## Prerequisites

Before running this project, make sure you have:
- Node.js installed (version 14 or higher recommended)
- A Trillet account, an agent with a published call flow, and its Agent ID and Workspace ID
- Basic knowledge of React

## Setup

1. Clone this repository
2. Copy `.env.sample` to `.env`
3. Fill in your Agent ID and Workspace ID in the `.env` file
4. Turn on public access for the call flow: open it, click **Website widget**, then **Add to website**, click **Turn on public access**, then **Publish changes**. Add your site's domain to the allowed domains.
5. Install dependencies:
```bash
npm install
```

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### `npm run build`

Builds the app for production to the `build` folder.\
The build is optimized and ready for deployment.

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
REACT_APP_TRILLET_AGENT_ID=your_agent_id
REACT_APP_TRILLET_WORKSPACE_ID=your_workspace_id
```

This example starts calls with `startPublicCall()`, which needs only these two public IDs. It does not use an API key.

## Keep your API key off the frontend

Never put a Trillet API key in a `REACT_APP_`, `NEXT_PUBLIC_` or `VITE_` variable, or anywhere else in browser code. Those values are compiled into the JavaScript your visitors download, and a key committed in a `.env` file to a public repository can be found and used by anyone. If you have ever done either, delete that key in the Trillet dashboard and create a new one.

If you don't want public access on, start the call on your own server with `createCall` from `@trillet-ai/web-sdk/server` (SDK 1.10 or later) and join it in the browser with `joinRoom()`. The key stays on your server.

```typescript
// Your server (Node.js). TRILLET_API_KEY is a server-only environment variable.
import { createCall } from '@trillet-ai/web-sdk/server';

app.post('/api/trillet-call', async (req, res) => {
  // Add your own checks here (signed-in user, rate limit) before starting a call.
  const roomDetails = await createCall({
    apiKey: process.env.TRILLET_API_KEY,
    agentId: process.env.TRILLET_AGENT_ID,
    mode: 'voice',
  });
  res.json(roomDetails);
});
```

```typescript
// The browser: no key, only the short-lived room token your server returned.
const roomDetails = await fetch('/api/trillet-call', { method: 'POST' }).then((r) => r.json());
const agent = new TrilletAgent({ agentId: TRILLET_CONFIG.AGENT_ID, mode: 'voice' });
await agent.joinRoom(roomDetails);
```

## Features

This sample implementation includes:
- Basic web agent setup
- Real-time communication
- Chat interface
- Agent status handling

## Learn More

- [Trillet SDK Documentation](https://docs.trillet.ai)
- [React Documentation](https://reactjs.org/)

## Support

For questions about:
- This sample implementation: Open an issue in this repository
- Trillet SDK: Contact Trillet support
- React: Check the [React documentation](https://reactjs.org/)

## License

This project is licensed under the MIT License - see the LICENSE file for details.
