import { CoreConnection } from "./interfaces/core-connection.js";
import { listControls } from "./tools/list-controls.js";

const coreConnection = {
    ip: "172.18.1.82",
};
const controls = await listControls(coreConnection, "testControlss");

console.error(controls ?? "No data");