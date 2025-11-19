/**
 * This module provides functionality to list and retrieve components
 * from a Q-SYS core system. It includes MCP tool registration and
 * formatting utilities for both human-readable and structured output.
 */

import { Component, Qrwc } from "@q-sys/qrwc";
import { CoreConnection } from "../interfaces/core-connection.js";
import { RequestResponse } from "../interfaces/request-response.js";
import { makeRequest } from "./qrwc-common.js";
import { coreConnection } from "../index.js";
import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

/**
 * Registers the "get_components" MCP tool with the server.
 * This tool allows clients to retrieve a list of all available components
 * on the connected Q-SYS core.
 *
 * @param server - The MCP server instance to register the tool with
 */
export function registerListComponentsTool(server: McpServer) {
    server.registerTool(
        "get_components",
        {
            title: "Get Components",
            description:
                "Get a list of components that are currently available on a q-sys core.",
            inputSchema: {},
            outputSchema: z.object({
                success: z.boolean(),
                error: z.string().optional(),
                data: z.array(
                    z.object({
                        name: z.string(),
                        controlCount: z.number(),
                    })
                ),
            }),
        },
        // Tool handler: fetches components and returns both text and structured formats
        async () => {
            const res = await listComponents(coreConnection);

            // Return both human-readable text content and structured JSON data
            return {
                content: [
                    {
                        type: "text",
                        text: res.textData ?? "No data",
                    },
                ],
                structuredContent: {
                    success: res.success,
                    error: res.error,
                    data: res.data,
                },
            };
        }
    );
}

/**
 * Type definition for the structured response containing component information.
 * Each entry includes the component name and the number of controls it contains.
 */
type ListComponentsResponse = {
    name: string;
    controlCount: number;
}[];

/**
 * Retrieves a list of all components from the Q-SYS core.
 * Returns both human-readable text and structured data formats.
 *
 * @param coreConnection - The connection to the Q-SYS core
 * @returns A promise resolving to a RequestResponse containing component data
 */
export async function listComponents(
    coreConnection: CoreConnection
): Promise<RequestResponse<ListComponentsResponse>> {
    return await makeRequest((qrwc) => {
        return {
            textData: formatComponents(qrwc.components),
            data: formatStructuredComponents(qrwc.components),
        };
    }, coreConnection);
}

/**
 * Formats component data into a human-readable markdown string.
 * Creates a formatted list with component names and control counts.
 *
 * @param components - A record of component names to Component objects
 * @returns A formatted markdown string describing all components
 */
function formatComponents(
    components: Record<string, Component<string> | undefined>
): string {
    let outString =
        "Here is a list of components that are currently available on the core:";

    // Iterate through all components and format each one - we are using markdown formatting for the text output.
    for (const [name, component] of Object.entries(components)) {
        if (component) {
            outString += `\n### **${name}**`;
            outString += `\n   - Name: ${component.name}`;
            outString += `\n   - Control Count: ${
                Object.keys(component.controls).length
            }`;
        }
    }
    return outString;
}

/**
 * Formats component data into a structured array format.
 * This is used for programmatic access to component information.
 *
 * @param components - A record of component names to Component objects
 * @returns An array of component information objects with name and control count
 */
function formatStructuredComponents(
    components: Record<string, Component<string> | undefined>
): ListComponentsResponse {
    const response: ListComponentsResponse = [];
    // Build structured response array, filtering out undefined components
    for (const [name, component] of Object.entries(components)) {
        if (component) {
            response.push({
                name,
                controlCount: Object.keys(component.controls).length,
            });
        }
    }
    return response;
}
