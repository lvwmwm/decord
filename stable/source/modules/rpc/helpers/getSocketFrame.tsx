// Module ID: 7784
// Function ID: 7785
// Name: getSocketFrame
// Dependencies: [5434, 7785, 2]
// Exports: default

// Module 7784 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7785 */;
import FramesStore from "FramesStore" /* 5434 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};
