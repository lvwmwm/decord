// Module ID: 7689
// Function ID: 7690
// Name: NativeRPCServer
// Dependencies: [7690, 7691, 2]

// Module 7689 (NativeRPCServer)
import _mod7690 from "module_7690" /* 7690 */;
import RPCServerDefault from "RPCServer" /* 7691 */;
import size from "module_2" /* 2 */;

const tmp2 = new RPCServerDefault(() => Promise.resolve(_mod7690));
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default tmp2;
