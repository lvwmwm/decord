// Module ID: 7727
// Function ID: 7728
// Name: NativeRPCServer
// Dependencies: [7728, 7729, 2]

// Module 7727 (NativeRPCServer)
import _mod7728 from "module_7728" /* 7728 */;
import RPCServerDefault from "RPCServer" /* 7729 */;
import size from "module_2" /* 2 */;

const tmp2 = new RPCServerDefault(() => Promise.resolve(_mod7728));
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default tmp2;
