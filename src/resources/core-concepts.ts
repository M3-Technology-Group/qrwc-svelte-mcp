import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";



export function registerConceptsDoc(server: McpServer) {
    server.registerResource(
        'qrwc-core-concepts',
        'static://qrwc-svelte/core-concepts',
        {
            title:"Core QRWC-Svelte Concepts",
            description:"Core concepts for using QRWC Controls in a svelte project",
            mimeType:"text/plain"
        },
        async uri => ({
            contents: [
                {
                    uri: uri.href,
                    type: "text",
                    text: doc
                }
            ]
        })
        
    )
}

const doc = `
# QRWC (Q-SYS Remote Web Connection) Guide

## Overview

QRWC (Q-SYS Remote Web Connection) is a protocol that enables web applications to communicate with Q-SYS Core processors. The \`qrwc-svelte\` library provides a reactive Svelte 5 interface for connecting to Q-SYS cores and managing their components and controls.

## Key Concepts

### Q-SYS Core
A Q-SYS Core is a network device running Q-SYS software that manages audio, video, and control systems. Each core has:
- **Components**: Named functional units (e.g., "Sonos", "Cam", "GainMic1")
- **Controls**: Properties and actions within each component that can be read and/or written

### Control Types
Controls come in various types based on their data and behavior:

- **Text**: String values (read/write)
- **Boolean**: True/false state (read/write)
- **Button**: Boolean control optimized for toggle operations (read/write)
- **Trigger**: Action controls that fire events (write only)
- **Knob/Float**: Numeric values with optional position (0-1 range) (read/write)
- **Array**: Array values (read/write)
- **Status**: Status values (read/write)
- **Integer**: Integer values (read/write)

### Control Direction
Each control has a direction that determines access:
- **Read/Write**: Full access to read and modify
- **Read Only**: Can only read values
- **Write Only**: Can only write values

## Installation

\`\`\`bash
npm install qrwc-svelte
\`\`\`

## Basic Setup

### 1. Create a QRWC Connection

Create a QRWC instance by providing the IP address or hostname of your Q-SYS Core:

\`\`\`typescript
import { QrwcSvelte } from 'qrwc-svelte';

// Create a connection to a Q-SYS Core
export const qrwcSvelte = new QrwcSvelte("172.18.1.82");
\`\`\`

### 2. Check Connection Status

The connection status is available as a reactive property:

\`\`\`svelte
<script lang="ts">
  import { qrwcSvelte } from './lib/qrwc';
  
  const connected = $derived(qrwcSvelte.isConnected);
</script>

{#if connected}
  <p>Connected to Q-SYS Core</p>
{:else}
  <p>Connecting...</p>
{/if}
\`\`\`

**CRITICAL** useComponent MUST be gated behind the connection check.

## Working with Components

### Getting a Component

Use \`useComponent()\` to access a component by name:

\`\`\`svelte
<script lang="ts">
  import { qrwcSvelte } from './lib/qrwc';
  
  // Get a component from the Q-SYS Core
  const sonosComponent = qrwcSvelte.useComponent("Sonos");
</script>
\`\`\`

### Listing Available Components

Using the qrwc-svelte-mcp server, you can discover available components:

**MCP Server Tool**: \`get_components\`

Returns a list of all components currently available on the connected core, including:
- Component name
- Control count

Example output:
\`\`\`
### **Sonos**
   - Name: Sonos
   - Control Count: 53
\`\`\`

## Working with Controls

### Text Controls

Text controls store string values:

\`\`\`svelte
<script lang="ts">
  import type { TextControl } from 'qrwc-svelte';
  
  const track = sonosComponent.useText("Track");
  const artist = sonosComponent.useText("Artist");
  const album = sonosComponent.useText("Album");
</script>

<!-- Access string value -->
<h2>{track.string || "No Track"}</h2>
<p>{artist.string || "Unknown Artist"}</p>
\`\`\`

**Properties:**
- \`.string\`: The string value of the control (reactive)

### Button Controls

Button controls are Boolean controls optimized for toggle operations:

\`\`\`svelte
<script lang="ts">
  import type { ButtonControl } from 'qrwc-svelte';
  
  const play = sonosComponent.useButton("Play");
</script>

<!-- Access state -->
<button onclick={() => play.toggle()}>
  {play.state ? "Pause" : "Play"}
</button>
\`\`\`

**Properties:**
- \`.state\`: Boolean state of the button (reactive)

**Methods:**
- \`.toggle()\`: Toggle the button state

### Trigger Controls

Trigger controls fire actions or events:

\`\`\`svelte
<script lang="ts">
  import type { TriggerControl } from 'qrwc-svelte';
  
  const next = sonosComponent.useTrigger("Next");
  const previous = sonosComponent.useTrigger("Previous");
</script>

<button onclick={() => next.trigger()}>Next</button>
<button onclick={() => previous.trigger()}>Previous</button>
\`\`\`

**Methods:**
- \`.trigger()\`: Fire the trigger action

### Knob/Float Controls

Knob controls store numeric values and may include a position (0-1 normalized value):

\`\`\`svelte
<script lang="ts">
  import type { KnobControl } from 'qrwc-svelte';
  
  const time = sonosComponent.useKnob("Time");
</script>

<!-- Access numeric value -->
<p>Current time: {time.value} seconds</p>

<!-- Access normalized position (if available) -->
<div style="width: {time.position * 100}%"></div>

<!-- Access string representation -->
<p>{time.string}</p>
\`\`\`

**Properties:**
- \`.value\`: Numeric value (reactive)
- \`.position\`: Normalized position (0-1 range) if available (reactive)
- \`.string\`: String representation (reactive)

### Boolean Controls

Boolean controls store true/false state:

\`\`\`svelte
<script lang="ts">
  const mute = sonosComponent.useBoolean("Mute");
</script>

<input type="checkbox" bind:checked={mute.state} />
\`\`\`

**Properties:**
- \`.state\`: Boolean state (reactive)

## Discovering Controls

Using the qrwc-svelte-mcp server, you can discover available controls on a component:

**MCP Server Tool**: \`get_controls\`

Provide the component name and receive a list of all controls with:
- Control name
- Control type (Text, Boolean, Trigger, Float, Array, Status, Integer)
- Direction (Read/Write, Read Only, Write Only)

Example output:
\`\`\`
### **Play**
   - Type: Boolean
   - Direction: Read/Write

### **Next**
   - Type: Trigger
   - Direction: Read/Write

### **Time**
   - Type: Float
   - Direction: Read/Write
\`\`\`

## Advanced Usage

### Reactive Computations

Use Svelte 5's \`$derived\` to create reactive computations based on control values:

\`\`\`svelte
<script lang="ts">
  const time = sonosComponent.useKnob("Time");
  const duration = sonosComponent.useText("Duration");
  
  // Calculate progress percentage
  const progress = $derived.by(() => {
    // Try using position first (if available)
    const position = time.position;
    if (position !== undefined && position !== null && !isNaN(position)) {
      return Math.min(100, Math.max(0, position * 100));
    }
    
    // Fallback: calculate from time value and duration string
    const currentTime = time.value;
    const durationStr = duration.string;
    
    if (!durationStr || currentTime === undefined) {
      return 0;
    }
    
    // Parse and calculate percentage...
    return calculatedProgress;
  });
</script>

<progress value={progress} max="100"></progress>
\`\`\`

### TypeScript Types

Import type definitions for better type safety:

\`\`\`typescript
import type { 
  TextControl, 
  ButtonControl, 
  TriggerControl, 
  KnobControl, 
  Component 
} from 'qrwc-svelte';
\`\`\`

## MCP Server Tools (qrwc-svelte-mcp)

The qrwc-svelte-mcp server provides two MCP tools for discovering Q-SYS components and controls:

### 1. \`get_components\`

Lists all components available on the connected Q-SYS Core.

**Returns:**
- Component name
- Control count

**Usage:** Call this to discover what components are available before accessing them in your code.

### 2. \`get_controls\`

Lists all controls for a specific component.

**Parameters:**
- \`componentName\`: The name of the component to query

**Returns:**
- Control name
- Control type
- Direction (Read/Write, Read Only, Write Only)

**Usage:** Call this to discover what controls are available on a component and their types before using them.

## Complete Example

Here's a complete example of a Sonos player component:

\`\`\`svelte
<script lang="ts">
  import { qrwcSvelte } from './qrwc';
  import type { TextControl, ButtonControl, TriggerControl, KnobControl } from 'qrwc-svelte';

  // Get the Sonos component
  const sonosComponent = qrwcSvelte.useComponent("Sonos");

  // Bind to controls
  const albumArtUri = sonosComponent.useText("AlbumArtUri");
  const track = sonosComponent.useText("Track");
  const artist = sonosComponent.useText("Artist");
  const album = sonosComponent.useText("Album");
  const play = sonosComponent.useButton("Play");
  const next = sonosComponent.useTrigger("Next");
  const previous = sonosComponent.useTrigger("Previous");
  const time = sonosComponent.useKnob("Time");
  const duration = sonosComponent.useText("Duration");
  const elapsedTime = sonosComponent.useText("Elapsed.Time");

  // Calculate progress
  const progress = $derived.by(() => {
    const position = time.position;
    if (position !== undefined && position !== null && !isNaN(position)) {
      return Math.min(100, Math.max(0, position * 100));
    }
    // Fallback calculation...
    return 0;
  });

  const handlePlayPause = () => play.toggle();
  const handleNext = () => next.trigger();
  const handlePrevious = () => previous.trigger();
</script>

<div class="player">
  <img src={albumArtUri.string} alt="Album Art" />
  
  <h2>{track.string || "No Track"}</h2>
  <p>{artist.string || "Unknown Artist"}</p>
  <p>{album.string || "Unknown Album"}</p>
  
  <progress value={progress} max="100"></progress>
  <span>{elapsedTime.string || "0:00"}</span>
  <span>{duration.string || "0:00"}</span>
  
  <button onclick={handlePrevious}>Previous</button>
  <button onclick={handlePlayPause}>
    {play.state ? "Pause" : "Play"}
  </button>
  <button onclick={handleNext}>Next</button>
</div>
\`\`\`

## Best Practices

1. **Check Connection Status**: Always verify the connection is established before rendering components that use QRWC controls. This is best done in the toot App.svelte component.

2. **Use TypeScript Types**: Import and use TypeScript types for better type safety and IDE support.

3. **Discover Controls First**: Use the MCP server tools (\`get_components\`, \`get_controls\`) to discover available components and controls before writing code.

4. **Handle Missing Values**: Always provide fallbacks for control values that might be empty or undefined:
   \`\`\`svelte
   {track.string || "No Track"}
   \`\`\`

5. **Reactive Dependencies**: When using \`$derived\`, make sure to access all reactive properties you depend on to ensure proper tracking:
   \`\`\`typescript
   const progress = $derived.by(() => {
     const currentTime = time.value; // Access to establish dependency
     const durationStr = duration.string; // Access to establish dependency
     // ... calculation
   });
   \`\`\`

6. **Error Handling**: Consider error handling for image loading and other operations that might fail:
   \`\`\`svelte
   <img 
     src={albumArtUri.string} 
     onerror={(e) => {
       // Handle image load error
       e.currentTarget.src = 'fallback-image.png';
     }}
   />
   \`\`\`

## Resources

- **qrwc-svelte Library**: npm package providing Svelte 5 reactive bindings for QRWC
- **qrwc-svelte-mcp Server**: MCP server providing tools for discovering Q-SYS components and controls
- **Q-SYS Documentation**: Refer to official Q-SYS documentation for details about the QRWC protocol and Q-SYS Core architecture

## Notes

- The QRWC connection is established automatically when you create a \`QrwcSvelte\` instance
- Controls are reactive and will automatically update the UI when values change on the Q-SYS Core
- Component and control names are case-sensitive
- Control names may include dots (e.g., "Elapsed.Time") - use them exactly as provided by the MCP server
`