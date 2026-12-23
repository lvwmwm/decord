// Module ID: 16868
// Function ID: 16869
// Name: commands/config
// Dependencies: [6081, 1071, 16853, 7959, 11216, 572, 2]

// Module 16868 (commands/config)
import DispatcherDefault from "Dispatcher" /* 572 */;
import RPCErrorDefault from "RPCError" /* 7959 */;
import isConjureApplicationDefault from "isConjureApplication" /* 11216 */;
import Constants_mod from "Constants" /* 6081 */;
import Constants_mod2 from "Constants" /* 1071 */;
import CONTEXT_MENU_ICON_NAMES from "CONTEXT_MENU_ICON_NAMES" /* 16853 */;
import size from "module_2" /* 2 */;

let RPCCommands;
let RPC_AUTHENTICATED_SCOPE;
let c2;
let c3;
let Constants = Constants_mod2;
({ TransportTypes: c2, RPC_AUTHENTICATED_SCOPE } = Constants);
Constants = Constants_mod2;
({ RPCCommands, RPCErrors: c3 } = Constants);
let obj = {};
const SET_CONFIG = RPCCommands.SET_CONFIG;
let obj2 = {
  scope: RPC_AUTHENTICATED_SCOPE,
  handler(socket) {
    let obj5;
    socket = socket.socket;
    let use_interactive_pip = socket.args.use_interactive_pip;
    if (socket.transport !== constants.POST_MESSAGE) {
      const _HermesInternal = HermesInternal;
      const self3 = this;
      const self4 = this;
      const obj2 = { errorCode: constants2.INVALID_COMMAND };
      const tmp15 = RPCErrorDefault;
      const tmp152 = new tmp15(obj2, "command not available from \"" + socket.transport + " transport");
      throw tmp152;
    } else if (null == socket.application.id) {
      const self = this;
      const self2 = this;
      const obj3 = { errorCode: constants2.INVALID_COMMAND };
      const tmp11 = new RPCErrorDefault(obj3, "invalid application");
      throw tmp11;
    } else {
      if (use_interactive_pip) {
        use_interactive_pip = !isConjureApplicationDefault(socket.application.id);
      }
      const obj4 = { type: "EMBEDDED_ACTIVITY_SET_CONFIG", applicationId: socket.application.id, config: obj5 };
      obj5 = { useInteractivePIP: use_interactive_pip };
      const obj = DispatcherDefault;
      obj.dispatch(obj4);
      const obj6 = { use_interactive_pip };
      return Promise.resolve(obj6);
    }
  }
};
obj[SET_CONFIG] = CONTEXT_MENU_ICON_NAMES.createRPCCommand(RPCCommands.SET_CONFIG, obj2);
const result = size.fileFinishedImporting("modules/rpc/server/commands/config.tsx");

export default obj;
