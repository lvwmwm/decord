// Module ID: 7728
// Function ID: 7729
// Name: NativeRPCServer
// Dependencies: [7729, 7730, 2]

// Module 7728 (NativeRPCServer)
import _mod7729 from "module_7729" /* 7729 */;
import RPCServerDefault from "RPCServer" /* 7730 */;
import size from "module_2" /* 2 */;

const tmp2 = new RPCServerDefault(() => Promise.resolve(_mod7729));
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default tmp2;
