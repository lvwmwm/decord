// Module ID: 7884
// Function ID: 7885
// Name: NativeRPCServer
// Dependencies: [7885, 7886, 2]

// Module 7884 (NativeRPCServer)
import _mod7885 from "module_7885" /* 7885 */;
import RPCServerDefault from "RPCServer" /* 7886 */;
import size from "module_2" /* 2 */;

const tmp2 = new RPCServerDefault(() => Promise.resolve(_mod7885));
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default tmp2;
