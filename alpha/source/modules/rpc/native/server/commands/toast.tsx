// Module ID: 16574
// Function ID: 16575
// Name: toast
// Dependencies: [5989, 1071, 16502, 16494, 16520, 16575, 6023, 2]

// Module 16574 (toast)
import Constants from "Constants" /* 1071 */;
import Constants2 from "Constants" /* 5989 */;
import toastUtils from "toastUtils" /* 6023 */;
import validateEmbeddedAppFrameDefault from "validateEmbeddedAppFrame" /* 16494 */;
import socketFrameVisibility from "socketFrameVisibility" /* 16520 */;
import frameToast from "frameToast" /* 16575 */;
import CONTEXT_MENU_ICON_NAMES from "CONTEXT_MENU_ICON_NAMES" /* 16502 */;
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
