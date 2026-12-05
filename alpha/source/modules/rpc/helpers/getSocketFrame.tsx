// Module ID: 7725
// Function ID: 7726
// Name: getSocketFrame
// Dependencies: [5381, 7726, 2]
// Exports: default

// Module 7725 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7726 */;
import FramesStore from "FramesStore" /* 5381 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};
