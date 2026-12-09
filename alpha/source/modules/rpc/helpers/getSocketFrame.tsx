// Module ID: 7744
// Function ID: 7745
// Name: getSocketFrame
// Dependencies: [5398, 7745, 2]
// Exports: default

// Module 7744 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7745 */;
import FramesStore from "FramesStore" /* 5398 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};
