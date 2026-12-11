// Module ID: 7780
// Function ID: 7781
// Name: NativeRPCServer
// Dependencies: [7781, 7782, 2]

// Module 7780 (NativeRPCServer)
import _mod7781 from "module_7781" /* 7781 */;
import RPCServerDefault from "RPCServer" /* 7782 */;
import size from "module_2" /* 2 */;

const tmp2 = new RPCServerDefault(() => Promise.resolve(_mod7781));
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default tmp2;
