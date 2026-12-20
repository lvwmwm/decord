// Module ID: 16484
// Function ID: 16485
// Name: toast
// Dependencies: [5920, 1071, 16412, 16404, 16430, 16485, 5954, 2]

// Module 16484 (toast)
import Constants from "Constants" /* 1071 */;
import Constants2 from "Constants" /* 5920 */;
import toastUtils from "toastUtils" /* 5954 */;
import validateEmbeddedAppFrameDefault from "validateEmbeddedAppFrame" /* 16404 */;
import socketFrameVisibility from "socketFrameVisibility" /* 16430 */;
import frameToast from "frameToast" /* 16485 */;
import CONTEXT_MENU_ICON_NAMES from "CONTEXT_MENU_ICON_NAMES" /* 16412 */;
import size from "module_2" /* 2 */;

const RPC_EMBEDDED_APP_SCOPE = Constants2.RPC_EMBEDDED_APP_SCOPE;
const RPCCommands = Constants.RPCCommands;
let obj = {};
const SHOW_TOAST = RPCCommands.SHOW_TOAST;
let obj2 = {
  scope: RPC_EMBEDDED_APP_SCOPE,
  handler(args) {
    let frame;
    let iframeId;
    let message;
    let type;
    ({ message, type } = args.args);
    ({ frame, iframeId } = validateEmbeddedAppFrameDefault(args.socket));
    validateEmbeddedAppFrameDefault(args.socket);
    const obj = socketFrameVisibility;
    if (obj.isEmbeddedAppFrameVisible(frame)) {
      const tmp3Result = frameToast;
      if (tmp3Result.canShowFrameToast(iframeId)) {
        const obj2 = { text: message, variant: frameToast.FRAME_TOAST_VARIANTS[type] };
        const showToast = toastUtils.showToast;
        toastUtils;
        showToast(obj2);
      }
      return { shown: false };
    }
  }
};
obj[SHOW_TOAST] = CONTEXT_MENU_ICON_NAMES.createRPCCommand(RPCCommands.SHOW_TOAST, obj2);
const result = size.fileFinishedImporting("modules/rpc/native/server/commands/toast.tsx");

export default obj;
