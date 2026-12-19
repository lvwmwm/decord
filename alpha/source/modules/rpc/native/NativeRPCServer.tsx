// Module ID: 7856
// Function ID: 7857
// Name: NativeRPCServer
// Dependencies: [7857, 7858, 2]

// Module 7856 (NativeRPCServer)
import _mod7857 from "module_7857" /* 7857 */;
import RPCServerDefault from "RPCServer" /* 7858 */;
import size from "module_2" /* 2 */;

const tmp2 = new RPCServerDefault(() => Promise.resolve(_mod7857));
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default tmp2;
