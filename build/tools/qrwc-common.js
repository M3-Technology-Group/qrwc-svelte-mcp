import { Qrwc } from "@q-sys/qrwc";
import { WebSocket } from "ws";
export async function getQrwcInstance(coreConnection) {
    const socket = new WebSocket(`ws://${coreConnection.ip}/qrc-public-api/v0`);
    return { qrwc: await Qrwc.createQrwc({ socket }), socket: socket };
}
export async function makeRequest(handler, coreConnection) {
    let qrwc;
    let socket;
    let response = { success: false };
    try {
        const result = await getQrwcInstance(coreConnection);
        qrwc = result.qrwc;
        socket = result.socket;
        const handlerResult = handler(qrwc);
        response = {
            success: true,
            textData: handlerResult.textData,
            data: handlerResult.data
        };
    }
    catch (error) {
        if (error instanceof Error) {
            let errorMessage = "";
            if (error.message.includes("timeout")) {
                errorMessage = "This tool was not able to connect to the core. The user should verify the following:";
                errorMessage += "\n - There is a design running on the core.";
                errorMessage += "\n - The Core IP configured in this MCP tool is correct.";
                errorMessage += "\n - The Core has QRWC Enabled.";
                errorMessage += "\n - Note: This tool does not support Q-SYS Designer running in emulation mode. Only hardware cores or VCore is supported.";
            }
            else {
                errorMessage = `Error: ${error.message}`;
            }
            response = { success: false, error: errorMessage };
        }
        else {
            response = { success: false, error: "An unknown error occurred." };
        }
    }
    finally {
        qrwc?.close();
        socket?.close();
    }
    return response;
}
