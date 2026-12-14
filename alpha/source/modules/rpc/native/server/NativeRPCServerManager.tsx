// Module ID: 16400
// Function ID: 16401
// Name: NativeRPCServerManager
// Dependencies: [16401, 16416, 2]

// Module 16400 (NativeRPCServerManager)
import NativeRPCImplementationDefault from "NativeRPCImplementation" /* 16416 */;
import RPCServerManager from "RPCServerManager" /* 16401 */;
import size from "module_2" /* 2 */;

const importDefaultResult1 = new RPCServerManager(NativeRPCImplementationDefault);
const result = size.fileFinishedImporting("modules/rpc/native/server/NativeRPCServerManager.tsx");

export default importDefaultResult1;
