import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";



export function registerComponentsDoc(server: McpServer) {
    server.registerResource(
        'qrwc-controls',
        'static://qrwc-svelte/controls',
        {
            title:"QRWC Controls",
            description:"Working with Q-SYS Controls in a svelte project",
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
# Controls

Controls are instantiated by calling the appropriate use function on a component instance. See static://qrwc-svelte/components for component docs.

## Names

Control names are namespaced to an individual component instance.

**CRITICAL** Using a control name that does not exist on the component instance will THROW an error.

ALWAYS verify that control names match the design running on the q-sys core. the \`get-controls\` tool will provide a list of valid controls on a component. Use the \`get-controls\` tool whenever a control name is needed.

## Types

Controls may be one of the following types: 'Boolean', 'Integer', 'Float', 'Text', 'Trigger', 'Time', 'Array'

The \`get-controls\` tool will provide the control type for each control.


### Control Types

#### ButtonControl

For Boolean controls (toggle buttons, momentary buttons).

**Properties:**
- \`state: boolean\` - Current button state (read/write)
- \`toggle(): void\` - Toggles the button state
- \`ControlName: string\` - Control name
- \`Direction: ControlDirection\` - "Read/Write", "Read Only", or "Write Only"
- \`Type: ControlType\` - Control type
- \`rawControl: Control | undefined\` - Raw QRWC control object (not reactive)

**Example:**
\`\`\`svelte
<script lang="ts">
  import { qrwcSvelte } from "./lib/qrwc";
  const component = qrwcSvelte.useComponent("TestControls");
  const button = component.useButton("toggleButton");
</script>

<button 
  style="background-color: {button.state ? 'green' : '#777'};"
  onclick={() => button.toggle()}
>
  Toggle!
</button>
\`\`\`

#### TriggerControl

For write-only trigger controls (no feedback).

**Properties:**
- \`trigger(): void\` - Triggers the control
- \`ControlName: string\` - Control name
- \`Direction: ControlDirection\` - Usually "Write Only"
- \`Type: ControlType\` - "Trigger"
- \`rawControl: Control | undefined\` - Raw QRWC control object

**Example:**
\`\`\`svelte
<script lang="ts">
  import { qrwcSvelte } from "./lib/qrwc";
  const component = qrwcSvelte.useComponent("TestControls");
  const trigger = component.useTrigger("triggerButton");
</script>

<button onclick={() => trigger.trigger()}>Trigger!</button>
\`\`\`

#### KnobControl

For numeric controls (Integer, Float, Time, Array etc.).

**Properties:**
- \`value: number\` - Numeric value (read/write)
- \`valueMin: number | undefined\` - Minimum value from core
- \`valueMax: number | undefined\` - Maximum value from core
- \`position: number\` - Position value 0-1 (read/write)
- \`string: string\` - String representation with units (read/write)
- \`stringMin: string | undefined\` - Minimum string value
- \`stringMax: string | undefined\` - Maximum string value
- \`ControlName: string\` - Control name
- \`Direction: ControlDirection\` - Control direction
- \`Type: ControlType\` - "Float", "Integer", "Time", or "Array"
- \`rawControl: Control | undefined\` - Raw QRWC control object

**Example:**
\`\`\`svelte
<script lang="ts">
  import { qrwcSvelte } from "./lib/qrwc";
  const component = qrwcSvelte.useComponent("TestControls");
  const fader = component.useKnob("fader");
</script>

<input 
  type="range" 
  bind:value={fader.position} 
  min="0" 
  max="1" 
  step="0.01"
/>
<p>{fader.string}</p>
\`\`\`

#### TextControl

For text input/output controls.

**Properties:**
- \`string: string\` - Text value (read/write)
- \`ControlName: string\` - Control name
- \`Direction: ControlDirection\` - Control direction
- \`Type: ControlType\` - "Text"
- \`rawControl: Control | undefined\` - Raw QRWC control object

**Example:**
\`\`\`svelte
<script lang="ts">
  import { qrwcSvelte } from "./lib/qrwc";
  const component = qrwcSvelte.useComponent("TestControls");
  const textBox = component.useText("textBox");
</script>

<input type="text" bind:value={textBox.string} />
\`\`\`

#### TextComboBoxControl

For combo box controls with predefined choices.

**Properties:**
- \`string: string\` - Selected string value (read/write)
- \`option: number\` - Selected index in choices array (read/write, 0-based)
- \`choices: string[]\` - Array of available choices (read-only, reactive)
- \`ControlName: string\` - Control name
- \`Direction: ControlDirection\` - Control direction
- \`Type: ControlType\` - "Text"
- \`rawControl: Control | undefined\` - Raw QRWC control object

**Example:**
\`\`\`svelte
<script lang="ts">
  import { qrwcSvelte } from "./lib/qrwc";
  const component = qrwcSvelte.useComponent("TestControls");
  const comboBox = component.useComboBox("textComboBox");
</script>

<select bind:value={comboBox.string}>
  {#each comboBox.choices as choice}
    <option value={choice}>{choice}</option>
  {/each}
</select>
\`\`\`

#### GenericControl

For controls without specific type support.

**Properties:**
- \`value: string | number | boolean | undefined\` - Value (may be undefined)
- \`position: number | undefined\` - Position 0-1 (may be undefined)
- \`string: string | undefined\` - String value (may be undefined)
- \`ControlName: string\` - Control name
- \`Direction: ControlDirection\` - Control direction
- \`Type: ControlType\` - Control type
- \`rawControl: Control | undefined\` - Raw QRWC control object
`