// Module ID: 7730
// Function ID: 7731
// Name: NativeRPCServer
// Dependencies: [7731, 7732, 2]

// Module 7730 (NativeRPCServer)
import _mod7731 from "module_7731" /* 7731 */;
import RPCServerDefault from "RPCServer" /* 7732 */;
import size from "module_2" /* 2 */;

const tmp2 = new RPCServerDefault(() => Promise.resolve(_mod7731));
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default tmp2;
