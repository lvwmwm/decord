// Module ID: 7786
// Function ID: 7787
// Name: NativeRPCServer
// Dependencies: [7787, 7788, 2]

// Module 7786 (NativeRPCServer)
import _mod7787 from "module_7787" /* 7787 */;
import RPCServerDefault from "RPCServer" /* 7788 */;
import size from "module_2" /* 2 */;

const tmp2 = new RPCServerDefault(() => Promise.resolve(_mod7787));
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default tmp2;
