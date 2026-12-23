// Module ID: 16925
// Function ID: 16926
// Name: toast
// Dependencies: [6081, 1071, 16853, 16844, 16871, 16926, 6115, 2]

// Module 16925 (toast)
import Constants from "Constants" /* 1071 */;
import Constants2 from "Constants" /* 6081 */;
import toastUtils from "toastUtils" /* 6115 */;
import validateEmbeddedAppFrame from "validateEmbeddedAppFrame" /* 16844 */;
import socketFrameVisibility from "socketFrameVisibility" /* 16871 */;
import frameToast from "frameToast" /* 16926 */;
import CONTEXT_MENU_ICON_NAMES from "CONTEXT_MENU_ICON_NAMES" /* 16853 */;
import size from "module_2" /* 2 */;

const RPC_EMBEDDED_APP_SCOPE = Constants2.RPC_EMBEDDED_APP_SCOPE;
const RPCCommands = Constants.RPCCommands;
let obj = {};
const SHOW_TOAST = RPCCommands.SHOW_TOAST;
let obj2 = {
  scope: RPC_EMBEDDED_APP_SCOPE,
  handler(socket) {
    let frame;
    let iframeId;
    let message;
    let type;
    socket = socket.socket;
    ({ message, type } = socket.args);
    const obj = validateEmbeddedAppFrame;
    const result = obj.validateEmbeddedAppFeedbackFrame(socket);
    ({ frame, iframeId } = result);
    const obj2 = socketFrameVisibility;
    if (obj2.isEmbeddedAppFrameVisible(frame)) {
      const tmpResult = frameToast;
      if (tmpResult.canShowFrameToast(iframeId)) {
        const obj3 = { text: message, variant: frameToast.FRAME_TOAST_VARIANTS[type] };
        const showToast = toastUtils.showToast;
        toastUtils;
        showToast(obj3);
      }
      return { shown: false };
    }
  }
};
obj[SHOW_TOAST] = CONTEXT_MENU_ICON_NAMES.createRPCCommand(RPCCommands.SHOW_TOAST, obj2);
let result = size.fileFinishedImporting("modules/rpc/native/server/commands/toast.tsx");

export default obj;
