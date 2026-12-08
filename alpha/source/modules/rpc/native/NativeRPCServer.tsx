// Module ID: 7732
// Function ID: 7733
// Name: NativeRPCServer
// Dependencies: [7733, 7734, 2]

// Module 7732 (NativeRPCServer)
import _mod7733 from "module_7733" /* 7733 */;
import RPCServerDefault from "RPCServer" /* 7734 */;
import size from "module_2" /* 2 */;

const tmp2 = new RPCServerDefault(() => Promise.resolve(_mod7733));
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default tmp2;
