// Module ID: 17092
// Function ID: 17093
// Name: toast
// Dependencies: [6084, 1071, 17020, 12303, 17038, 17093, 6118, 2]

// Module 17092 (toast)
import Constants from "Constants" /* 1071 */;
import Constants2 from "Constants" /* 6084 */;
import toastUtils from "toastUtils" /* 6118 */;
import validateEmbeddedAppFrame from "validateEmbeddedAppFrame" /* 12303 */;
import socketFrameVisibility from "socketFrameVisibility" /* 17038 */;
import frameToast from "frameToast" /* 17093 */;
import CONTEXT_MENU_ICON_NAMES from "CONTEXT_MENU_ICON_NAMES" /* 17020 */;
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
