// Module ID: 7954
// Function ID: 7955
// Name: NativeRPCServer
// Dependencies: [7955, 7956, 2]

// Module 7954 (NativeRPCServer)
import _mod7955 from "module_7955" /* 7955 */;
import RPCServerDefault from "RPCServer" /* 7956 */;
import size from "module_2" /* 2 */;

const tmp2 = new RPCServerDefault(() => Promise.resolve(_mod7955));
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default tmp2;
