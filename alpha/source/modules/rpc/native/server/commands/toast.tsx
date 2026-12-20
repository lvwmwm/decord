// Module ID: 16797
// Function ID: 16798
// Name: toast
// Dependencies: [5985, 1071, 16725, 16716, 16743, 16798, 6019, 2]

// Module 16797 (toast)
import Constants from "Constants" /* 1071 */;
import Constants2 from "Constants" /* 5985 */;
import toastUtils from "toastUtils" /* 6019 */;
import validateEmbeddedAppFrame from "validateEmbeddedAppFrame" /* 16716 */;
import socketFrameVisibility from "socketFrameVisibility" /* 16743 */;
import frameToast from "frameToast" /* 16798 */;
import CONTEXT_MENU_ICON_NAMES from "CONTEXT_MENU_ICON_NAMES" /* 16725 */;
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
