// Module ID: 7756
// Function ID: 7757
// Name: NativeRPCServer
// Dependencies: [7757, 7758, 2]

// Module 7756 (NativeRPCServer)
import _mod7757 from "module_7757" /* 7757 */;
import RPCServerDefault from "RPCServer" /* 7758 */;
import size from "module_2" /* 2 */;

const tmp2 = new RPCServerDefault(() => Promise.resolve(_mod7757));
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default tmp2;
