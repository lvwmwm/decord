// Module ID: 7728
// Function ID: 7729
// Name: getSocketFrame
// Dependencies: [5383, 7729, 2]
// Exports: default

// Module 7728 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7729 */;
import FramesStore from "FramesStore" /* 5383 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};
