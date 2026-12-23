// Module ID: 7956
// Function ID: 7957
// Name: NativeRPCServer
// Dependencies: [7957, 7958, 2]

// Module 7956 (NativeRPCServer)
import _mod7957 from "module_7957" /* 7957 */;
import RPCServerDefault from "RPCServer" /* 7958 */;
import size from "module_2" /* 2 */;

const tmp2 = new RPCServerDefault(() => Promise.resolve(_mod7957));
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default tmp2;
