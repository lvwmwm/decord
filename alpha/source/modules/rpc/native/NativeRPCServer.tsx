// Module ID: 7746
// Function ID: 7747
// Name: NativeRPCServer
// Dependencies: [7747, 7748, 2]

// Module 7746 (NativeRPCServer)
import _mod7747 from "module_7747" /* 7747 */;
import RPCServerDefault from "RPCServer" /* 7748 */;
import size from "module_2" /* 2 */;

const tmp2 = new RPCServerDefault(() => Promise.resolve(_mod7747));
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default tmp2;
