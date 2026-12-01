// Module ID: 7640
// Function ID: 7641
// Name: NativeRPCServer
// Dependencies: [7641, 7642, 2]

// Module 7640 (NativeRPCServer)
import _mod7641 from "module_7641" /* 7641 */;
import RPCServerDefault from "RPCServer" /* 7642 */;
import size from "module_2" /* 2 */;

const tmp2 = new RPCServerDefault(() => Promise.resolve(_mod7641));
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default tmp2;
