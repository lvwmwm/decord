// Module ID: 7957
// Function ID: 7958
// Name: NativeRPCServer
// Dependencies: [7958, 7959, 2]

// Module 7957 (NativeRPCServer)
import _mod7958 from "module_7958" /* 7958 */;
import RPCServerDefault from "RPCServer" /* 7959 */;
import size from "module_2" /* 2 */;

const tmp2 = new RPCServerDefault(() => Promise.resolve(_mod7958));
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default tmp2;
