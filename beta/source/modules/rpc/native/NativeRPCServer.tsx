// Module ID: 7697
// Function ID: 7698
// Name: NativeRPCServer
// Dependencies: [7698, 7699, 2]

// Module 7697 (NativeRPCServer)
import _mod7698 from "module_7698" /* 7698 */;
import RPCServerDefault from "RPCServer" /* 7699 */;
import size from "module_2" /* 2 */;

const tmp2 = new RPCServerDefault(() => Promise.resolve(_mod7698));
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default tmp2;
