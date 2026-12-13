// Module ID: 16496
// Function ID: 16497
// Name: userPopout
// Dependencies: [5920, 1071, 16408, 16460, 2]

// Module 16496 (userPopout)
import Constants from "Constants" /* 1071 */;
import Constants2 from "Constants" /* 5920 */;
import commands_userProfile from "commands/userProfile" /* 16460 */;
import CONTEXT_MENU_ICON_NAMES from "CONTEXT_MENU_ICON_NAMES" /* 16408 */;
import size from "module_2" /* 2 */;

const RPC_EMBEDDED_APP_SCOPE = Constants2.RPC_EMBEDDED_APP_SCOPE;
const RPCCommands = Constants.RPCCommands;
let obj = {};
const OPEN_USER_POPOUT = RPCCommands.OPEN_USER_POPOUT;
const obj2 = {
  scope: RPC_EMBEDDED_APP_SCOPE,
  handler(socket) {
    socket = socket.socket;
    const user_id = socket.args.user_id;
    const obj = commands_userProfile;
    return obj.openUserProfileForSocket(socket, user_id);
  }
};
obj[OPEN_USER_POPOUT] = CONTEXT_MENU_ICON_NAMES.createRPCCommand(RPCCommands.OPEN_USER_POPOUT, obj2);
const result = size.fileFinishedImporting("modules/rpc/native/server/commands/userPopout.tsx");

export default obj;
