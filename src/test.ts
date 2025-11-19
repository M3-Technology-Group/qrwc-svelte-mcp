import { CoreConnection } from "./interfaces/core-connection.js";
import { listComponents } from "./tools/list-components.js";

const coreConnection: CoreConnection = {
    ip: "172.18.1.82",
};

const components = await listComponents(coreConnection);

console.log(components.data ?? "No data");