import { getQrwcInstance } from "./qrwc-common.js";
export async function listComponents(coreConnection) {
    const qrwc = await getQrwcInstance(coreConnection);
    formatComponents(qrwc.components);
}
export function formatComponents(components) {
    let outString = "Here is a list of components that are currently available on the core:";
    for (const [name, component] of Object.entries(components)) {
        if (component) {
            outString += `\n - **${name}**`;
            outString += `\n   - Name: ${component.name}`;
            outString += `\n   - Control Count: ${component.controls.length}`;
        }
    }
    outString += "\n\n";
    return outString;
}
