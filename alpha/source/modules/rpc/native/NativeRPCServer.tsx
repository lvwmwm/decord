// Module ID: 7958
// Function ID: 7959
// Name: NativeRPCServer
// Dependencies: [7959, 7960, 2]

// Module 7958 (NativeRPCServer)
import _mod7959 from "module_7959" /* 7959 */;
import RPCServerDefault from "RPCServer" /* 7960 */;
import size from "module_2" /* 2 */;

const tmp2 = new RPCServerDefault(() => Promise.resolve(_mod7959));
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default tmp2;
