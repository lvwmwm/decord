// Module ID: 7871
// Function ID: 7872
// Name: NativeRPCServer
// Dependencies: [7872, 7873, 2]

// Module 7871 (NativeRPCServer)
import _mod7872 from "module_7872" /* 7872 */;
import RPCServerDefault from "RPCServer" /* 7873 */;
import size from "module_2" /* 2 */;

const tmp2 = new RPCServerDefault(() => Promise.resolve(_mod7872));
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default tmp2;
