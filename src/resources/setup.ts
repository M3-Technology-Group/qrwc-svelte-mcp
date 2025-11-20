import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";



export function registerSetupDoc(server: McpServer) {
    server.registerResource(
        'setup-qrwc-svelte',
        'static://qrwc-svelte/setup',
        {
            title:"Setup Qrwc with Svelte",
            description:"How to configure a svelte project to use QRWC and use controls from a Q-SYS design",
            mimeType:"text/plain"
        },
        async uri => ({
            contents: [
                {
                    uri: uri.href,
                    type: "text",
                    text: setupDoc
                }
            ]
        })
        
    )
}

const setupDoc = `
## Prerequisites

Before using qrwc-svelte, ensure:

1. **Q-SYS Designer 10.0 or later** is installed
2. **Q-SYS Hardware or V-Core** is available (QRWC not supported in emulation mode)
3. **Script Access** is configured: All components must have \`Script Access\` property set to \`All\` or \`External\` in Q-SYS Designer
4. **QRWC Service** is enabled on the core: Core Manager > Network > Services > Management > Q-SYS Remote WebSocket Control

## Installation & Setup

### Project Creation

Create a new Svelte 5 project with Vite:

\`\`\`bash
npm create vite@latest my-qsys-ui -- --template svelte-ts
cd my-qsys-ui
npm install
\`\`\`

### Install qrwc-svelte

\`\`\`bash
npm install qrwc-svelte
\`\`\`

### Create QRWC Instance

Create a file in the \`src/lib\` directory to provide the QRWC-Svelte instance globally:

**src/lib/qrwc.ts:**
\`\`\`typescript
import { QrwcSvelte } from 'qrwc-svelte';

// Simple connection with IP address (Recommended)
export const qrwcSvelte = new QrwcSvelte("192.168.1.100");

// Or with connection options
export const qrwcSvelte = new QrwcSvelte({
  coreIp: "192.168.1.100",
  redundantCoreIp: "192.168.1.101", // Optional
  secure: false, // true for wss, false for ws
  poleInterval: 35, // Polling interval in milliseconds
  controlFilter: undefined // Optional filter
});
\`\`\`

`