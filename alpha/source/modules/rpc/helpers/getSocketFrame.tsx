// Module ID: 7854
// Function ID: 7855
// Name: getSocketFrame
// Dependencies: [5500, 7855, 2]
// Exports: default

// Module 7854 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7855 */;
import FramesStore from "FramesStore" /* 5500 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};
