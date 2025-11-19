import { Component, Qrwc } from "@q-sys/qrwc";
import { CoreConnection } from "../interfaces/core-connection.js";
import { RequestResponse } from "../interfaces/request-response.js";
import { makeRequest } from "./qrwc-common.js";

export async function listComponents(coreConnection: CoreConnection): Promise<RequestResponse<string>> {
    return await makeRequest((qrwc) => {
        return formatComponents(qrwc.components);
    }, coreConnection);
}

export function formatComponents(components: Record<string, Component<string> | undefined>): string {
    let outString = "Here is a list of components that are currently available on the core:";

    for (const [name, component] of Object.entries(components)) {
        if (component) {
            outString += `\n### **${name}**`;
            outString += `\n   - Name: ${component.name}`;
            outString += `\n   - Control Count: ${Object.keys(component.controls).length}`;
        }
    }

    outString += "\n";
    outString += "\nUse the **Name** as the argument for the `useComponent` function in qrwc-svelte.";
    outString += "\nUse the `listControls` tool to list the controls for a component with the component name as the argument.";
    outString += "\n**NEVER** use a component name that is not in the list.";

    return outString;
}