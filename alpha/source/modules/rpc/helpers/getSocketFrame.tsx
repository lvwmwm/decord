// Module ID: 7783
// Function ID: 7784
// Name: getSocketFrame
// Dependencies: [5436, 7784, 2]
// Exports: default

// Module 7783 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7784 */;
import FramesStore from "FramesStore" /* 5436 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};
