// Module ID: 17011
// Function ID: 17012
// Name: NativeRPCServerManager
// Dependencies: [17012, 17025, 2]

// Module 17011 (NativeRPCServerManager)
import NativeRPCImplementationDefault from "NativeRPCImplementation" /* 17025 */;
import RPCServerManager from "RPCServerManager" /* 17012 */;
import size from "module_2" /* 2 */;

const importDefaultResult1 = new RPCServerManager(NativeRPCImplementationDefault);
const result = size.fileFinishedImporting("modules/rpc/native/server/NativeRPCServerManager.tsx");

export default importDefaultResult1;
