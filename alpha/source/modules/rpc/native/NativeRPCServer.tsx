// Module ID: 7785
// Function ID: 7786
// Name: NativeRPCServer
// Dependencies: [7786, 7787, 2]

// Module 7785 (NativeRPCServer)
import _mod7786 from "module_7786" /* 7786 */;
import RPCServerDefault from "RPCServer" /* 7787 */;
import size from "module_2" /* 2 */;

const tmp2 = new RPCServerDefault(() => Promise.resolve(_mod7786));
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default tmp2;
