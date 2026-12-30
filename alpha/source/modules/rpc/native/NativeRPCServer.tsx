// Module ID: 7960
// Function ID: 7961
// Name: NativeRPCServer
// Dependencies: [7961, 7962, 2]

// Module 7960 (NativeRPCServer)
import _mod7961 from "module_7961" /* 7961 */;
import RPCServerDefault from "RPCServer" /* 7962 */;
import size from "module_2" /* 2 */;

const tmp2 = new RPCServerDefault(() => Promise.resolve(_mod7961));
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default tmp2;
