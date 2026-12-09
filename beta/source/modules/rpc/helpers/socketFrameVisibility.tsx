// Module ID: 16296
// Function ID: 16297
// Name: socketFrameVisibility
// Dependencies: [5381, 1071, 7727, 7733, 2]
// Exports: isEmbeddedAppFrameVisible, isSocketFrameVisible, validateSocketFrameVisible

// Module 16296 (socketFrameVisibility)
import Constants from "Constants" /* 1071 */;
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7727 */;
import FramesStore from "FramesStore" /* 5381 */;
import size from "module_2" /* 2 */;

let tmp;
const RPCErrorDefault = tmp(7733);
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
