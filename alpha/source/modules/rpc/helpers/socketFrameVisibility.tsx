// Module ID: 16682
// Function ID: 16683
// Name: socketFrameVisibility
// Dependencies: [5508, 1071, 7883, 7889, 2]
// Exports: isEmbeddedAppFrameVisible, isSocketFrameVisible, validateSocketFrameVisible

// Module 16682 (socketFrameVisibility)
import Constants from "Constants" /* 1071 */;
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7883 */;
import FramesStore from "FramesStore" /* 5508 */;
import size from "module_2" /* 2 */;

let tmp;
const RPCErrorDefault = tmp(7889);
const RPCErrors = Constants.RPCErrors;
const result = size.fileFinishedImporting("modules/rpc/helpers/socketFrameVisibility.tsx");

export function isEmbeddedAppFrameVisible(frame) {
  const isFrameVisibleResult = null == frame || FramesStore.isFrameVisible(frame.id);
  return isFrameVisibleResult;
}
export function isSocketFrameVisible(socket) {
  const tmp = isPostMessageSocketDefault(socket);
  let tmp2 = !tmp;
  if (tmp) {
    const frameByIframeId = FramesStore.getFrameByIframeId(socket.source.iframeId);
    tmp2 = null == frameByIframeId || FramesStore.isFrameVisible(frameByIframeId.id);
    null == frameByIframeId || FramesStore.isFrameVisible(frameByIframeId.id);
  }
  return tmp2;
}
export function validateSocketFrameVisible(socket) {
  const tmp3 = isPostMessageSocketDefault(socket);
  let tmp4 = !tmp3;
  if (tmp3) {
    const frameByIframeId = FramesStore.getFrameByIframeId(socket.source.iframeId);
    tmp4 = null == frameByIframeId || FramesStore.isFrameVisible(frameByIframeId.id);
    null == frameByIframeId || FramesStore.isFrameVisible(frameByIframeId.id);
  }
  if (!tmp4) {
    const self = this;
    const self2 = this;
    const obj2 = { errorCode: RPCErrors.INVALID_COMMAND };
    const tmp10 = new RPCErrorDefault(obj2, "Command not available while the app is not visible");
    throw tmp10;
  }
}
