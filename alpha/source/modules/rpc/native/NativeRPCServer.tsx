// Module ID: 7754
// Function ID: 7755
// Name: NativeRPCServer
// Dependencies: [7755, 7756, 2]

// Module 7754 (NativeRPCServer)
import _mod7755 from "module_7755" /* 7755 */;
import RPCServerDefault from "RPCServer" /* 7756 */;
import size from "module_2" /* 2 */;

const tmp2 = new RPCServerDefault(() => Promise.resolve(_mod7755));
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default tmp2;
