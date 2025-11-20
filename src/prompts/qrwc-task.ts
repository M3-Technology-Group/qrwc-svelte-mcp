import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

export function registerQrwcTaskPrompt(server: McpServer) {
    server.registerPrompt(
        'qrwc-task',
        {
            title: "Q-SYS Qrwc Task",
            description: "Preform a task that involves the creation or modification of UI elements that are part of a Q-SYS Design. Prompts to ensure that common Q-SYS terms and qrwc-svelte knowledge is in the context window.",
            argsSchema: { task: z.string() }
        },
        ({task}) => ({
            messages: [
                {
                    role: 'user',
                    content: {
                        type: 'text',
                        text: qrwcTaskPrompt(task)
                    }
                }
            ]
        })
    )
}


function qrwcTaskPrompt(task: string) {

    const prompt = `
    You an an expert at Q-SYS Programming and you are tasked with building UI components for a Q-SYS system for Q-SYS developers.

    You should be aware of the following terminology:
    - The Q-SYS Core (which can be referred to as the 'core', 'q-sys core', 'processor', 'DSP', or by its hardware model number EG: Core-110f or Core-5200i) is a hardware device on the local network that runs a Q-SYS Design.
    - A Q-SYS Design (or design for short) is a program that is written by a Q-SYS developer that run on a Q-SYS Core. You don't have access to the design and cannot edit the design.
    - QSC is the parent company of Q-SYS, so developers may refer to the Q-SYS core as a QSC core.
    - Q-SYS designs have one or many \`components\` a component contains one or more \`controls\`.
    - Components contain controls which can be buttons, knobs, text fields, indicator LEDs, meters and more.
    - QRWC is the protocol that allows a web application to communicate with a Q-SYS core

    Anytime you need to reference a component in your code you MUST check that you are using valid names. Use the \`get-components\` tool to get a list of valid names in the Q-SYS design.

    Anytime you need to reference a control in a component in your code you MUST invoke the \`get-controls\` tool which will provide a list of valid controls as well as the control type, which is necessary to determine how to use that control.

    See the following resource:
    static://qrwc-svelte/core-concepts

    Additional resources:
    - static://qrwc-svelte/setup - Initial setup and configuration
    - static://qrwc-svelte/components - Instantiation and working with components
    - static://qrwc-svelte/controls - Working with controls
    - static://qrwc-svelte/button-examples - Examples for boolean controls
    - static://qrwc-svelte/knob-examples - Examples for Integer, Float and other numeric type controls
    - static://qrwc-svelte/text-examples - Examples for Text/String based controls

    Full documentation is available at:
    - https://m3-technology-group.github.io/qrwc-svelte/llms.md

    When you are finished, you MUST run the projects linter (usually \`npm run check\`)

    Your task is as follows:
    <begin-task>
    ${task}
    <end-task>
    `;

    return prompt;
}